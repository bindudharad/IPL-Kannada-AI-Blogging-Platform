import { Router } from "express";
import { getExampleNotificationPayloads, registerDeviceToken } from "../services/notificationService.js";

export const notificationRouter = Router();

notificationRouter.post("/subscribe", async (req, res) => {
  const { deviceToken, favoriteTeams, notificationEnabled } = req.body as {
    deviceToken: string;
    favoriteTeams: string[];
    notificationEnabled?: boolean;
  };

  const subscription = await registerDeviceToken(
    deviceToken,
    favoriteTeams.map((team) => team.toUpperCase()),
    notificationEnabled ?? true
  );

  return res.status(201).json(subscription);
});

notificationRouter.get("/examples", (_req, res) => {
  return res.json(getExampleNotificationPayloads());
});
