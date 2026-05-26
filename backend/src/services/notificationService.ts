import admin from "firebase-admin";
import { env } from "../config/env.js";
import { UserPreference } from "../models/UserPreference.js";
import type { MatchEventDocument } from "../models/MatchEvent.js";
import type { EventType } from "../types/domain.js";

let isFirebaseReady = false;
const MAX_NOTIFICATIONS_PER_MATCH = 5;
const NOTIFIABLE_EVENTS: EventType[] = ["match_start", "wicket", "match_finished"];

if (
  env.FIREBASE_PROJECT_ID &&
  env.FIREBASE_CLIENT_EMAIL &&
  env.FIREBASE_PRIVATE_KEY &&
  admin.apps.length === 0
) {
  admin.initializeApp({
    credential: admin.credential.cert({
      projectId: env.FIREBASE_PROJECT_ID,
      clientEmail: env.FIREBASE_CLIENT_EMAIL,
      privateKey: env.FIREBASE_PRIVATE_KEY.replace(/\\n/g, "\n")
    })
  });
  isFirebaseReady = true;
}

function isNotifiableEvent(eventType: EventType) {
  return NOTIFIABLE_EVENTS.includes(eventType);
}

function buildNotificationBody(event: MatchEventDocument) {
  if (event.eventType === "match_start") {
    return `${event.teams.join(" vs ")} ಪಂದ್ಯ ಆರಂಭವಾಗಿದೆ. ಲೈವ್ ಅಪ್ಡೇಟ್ ಈಗ ಶುರು.`;
  }

  if (event.eventType === "wicket") {
    return `${event.description.slice(0, 100)} ವಿಕೆಟ್‌ನಿಂದ ಪಂದ್ಯ ರಂಗೇರುತ್ತಿದೆ.`;
  }

  if (event.eventType === "match_finished") {
    return `${event.description.slice(0, 110)} ಫಲಿತಾಂಶ ಬಂದಿದೆ.`;
  }

  return event.description.slice(0, 120);
}

function buildNotificationPayload(event: MatchEventDocument) {
  return {
    notification: {
      title: event.title,
      body: buildNotificationBody(event)
    },
    data: {
      matchId: event.matchId,
      eventId: event.id,
      eventType: event.eventType,
      teams: JSON.stringify(event.teams),
      clickAction: `/article/${event.id}`
    }
  };
}

export async function registerDeviceToken(
  deviceToken: string,
  favoriteTeams: string[],
  notificationEnabled = true
) {
  return UserPreference.findOneAndUpdate(
    { deviceToken },
    { deviceToken, favoriteTeams, notificationEnabled },
    { upsert: true, new: true }
  );
}

export async function notifyUsersForEvent(event: MatchEventDocument) {
  if (!isFirebaseReady || !isNotifiableEvent(event.eventType)) {
    return {
      sent: 0,
      skipped: "firebase_not_ready_or_event_not_allowed"
    };
  }

  const matchedUsers = await UserPreference.find({
    favoriteTeams: { $in: event.teams },
    notificationEnabled: true
  });

  const eligibleUsers = matchedUsers.filter((user) => {
    const existingCount = Number(user.notificationCountByMatch.get(event.matchId) ?? 0);
    return existingCount < MAX_NOTIFICATIONS_PER_MATCH;
  });

  if (!eligibleUsers.length) {
    return {
      sent: 0,
      skipped: "no_eligible_users"
    };
  }

  const payload = buildNotificationPayload(event);

  await Promise.all(
    eligibleUsers.map(async (user) => {
      const existingCount = Number(user.notificationCountByMatch.get(event.matchId) ?? 0);

      await admin.messaging().send({
        token: user.deviceToken,
        ...payload
      });

      user.notificationCountByMatch.set(event.matchId, existingCount + 1);
      await user.save();
    })
  );

  return {
    sent: eligibleUsers.length,
    skipped: null
  };
}

export function getExampleNotificationPayloads() {
  return {
    matchStart: {
      notification: {
        title: "RCB vs CSK ಪಂದ್ಯ ಆರಂಭ",
        body: "RCB vs CSK ಪಂದ್ಯ ಆರಂಭವಾಗಿದೆ. ಲೈವ್ ಅಪ್ಡೇಟ್ ಈಗ ಶುರು."
      },
      data: {
        matchId: "IPL-2026-44",
        eventId: "event_1",
        eventType: "match_start",
        teams: "[\"RCB\",\"CSK\"]",
        clickAction: "/article/event_1"
      }
    },
    wicket: {
      notification: {
        title: "MIಗೆ ದೊಡ್ಡ ವಿಕೆಟ್",
        body: "14ನೇ ಓವರ್‌ನಲ್ಲಿ ಸೆಟ್ ಬ್ಯಾಟರ್ ಔಟ್. ವಿಕೆಟ್‌ನಿಂದ ಪಂದ್ಯ ರಂಗೇರುತ್ತಿದೆ."
      },
      data: {
        matchId: "IPL-2026-45",
        eventId: "event_2",
        eventType: "wicket",
        teams: "[\"MI\",\"GT\"]",
        clickAction: "/article/event_2"
      }
    },
    result: {
      notification: {
        title: "RCB ಗೆಲುವು",
        body: "ಕೊನೆಯಲ್ಲಿ 6 ವಿಕೆಟ್ ಗೆಲುವು. ಫಲಿತಾಂಶ ಬಂದಿದೆ."
      },
      data: {
        matchId: "IPL-2026-46",
        eventId: "event_3",
        eventType: "match_finished",
        teams: "[\"RCB\",\"CSK\"]",
        clickAction: "/article/event_3"
      }
    }
  };
}
