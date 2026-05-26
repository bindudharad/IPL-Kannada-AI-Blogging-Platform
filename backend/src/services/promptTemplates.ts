import type { EventType, IngestedEventPayload } from "../types/domain.js";

type PromptTemplateName = "match_summary" | "live_update" | "breaking_news";

function formatEventFacts(event: IngestedEventPayload) {
  return [
    `ಮ್ಯಾಚ್ ಐಡಿ: ${event.matchId}`,
    `ತಂಡಗಳು: ${event.teams.join(" vs ")}`,
    `ಶೀರ್ಷಿಕೆ: ${event.title}`,
    `ವಿವರ: ${event.description}`,
    `ಸ್ಕೋರ್: ${JSON.stringify(event.score ?? [])}`,
    `ಅಂಕಿಅಂಶ: ${JSON.stringify(event.stats ?? {})}`,
    `ಹೆಚ್ಚುವರಿ ಮಾಹಿತಿ: ${JSON.stringify(event.metadata ?? {})}`
  ].join("\n");
}

function commonStyleRules() {
  return `
ನೀವು ಐಪಿಎಲ್ fan-blogಗಾಗಿ ಕನ್ನಡದಲ್ಲಿ ಬರೆಯುವ sports writer.

ಭಾಷಾ ನಿಯಮಗಳು:
- ಸರಳ ಮಾತಿನ ಕನ್ನಡ ಮಾತ್ರ ಬಳಸು
- ಕಠಿಣ ಸಂಸ್ಕೃತ ಪದಗಳು ಬೇಡ
- ಚಿಕ್ಕ ವಾಕ್ಯಗಳು ಬಳಸು
- ಕೇಳಿದ ಹಾಗೆ flow ಇರಲಿ
- article ಓದಲು ಹಗುರವಾಗಿರಲಿ
- ಜಾಸ್ತಿ ಸಾಹಿತ್ಯ ಶೈಲಿ ಬೇಡ

tone ನಿಯಮಗಳು:
- ಭಾವನೆ ಇರಲಿ
- fan-friendly ಆಗಿರಲಿ
- ಜಾಸ್ತಿ drama ಬೇಡ
- facts ತಪ್ಪಬಾರದು

cricket ಪದಗಳು ಸಹಜವಾಗಿ ಬಳಸು:
- ಸಿಕ್ಸರ್
- ಫೋರ್
- ವಿಕೆಟ್
- ಓವರ್
- ಪವರ್‌ಪ್ಲೇ
- ಟಾಸ್
- ಚೇಸ್
- ಸ್ಪೆಲ್

ಈ ಪದಗಳನ್ನು ತಪ್ಪಿಸು:
- ವಿಜಯಪಥ
- ಸಮರ
- ರಣರಂಗ
- ಪರಾಕ್ರಮ
- ವೈಭವ

ಇವುಗಳ ಬದಲು:
- ಗೆಲುವು
- ಪಂದ್ಯ
- ಆಟ
- ದೊಡ್ಡ ಕ್ಷಣ
- ಜೋರಾದ ಆಟ

ರಚನೆ:
- 300 ರಿಂದ 500 ಪದಗಳು
- 5 ರಿಂದ 7 ಚಿಕ್ಕ ಪ್ಯಾರಾಗ್ರಾಫ್‌ಗಳು
- ಪ್ರತಿ ಪ್ಯಾರಾಗ್ರಾಫ್ 2 ರಿಂದ 4 ವಾಕ್ಯಗಳು
- ಮೊದಲ paragraph ನಲ್ಲೇ ಮುಖ್ಯ update ಹೇಳು
- ಕೊನೆಯಲ್ಲಿ fan-style finish line ಇರಲಿ

ಔಟ್‌ಪುಟ್ ನಿಯಮಗಳು:
- JSON ಮಾತ್ರ ಕೊಡು
- title ಚುರುಕು ಆಗಿರಲಿ
- excerpt 2 ಚಿಕ್ಕ ವಾಕ್ಯಗಳಲ್ಲಿ ಇರಲಿ
- highlights 3 ಅಥವಾ 4
- paragraphs 5 ರಿಂದ 7
`.trim();
}

function styleExampleBlock() {
  return `
ಒಳ್ಳೆಯ ಶೈಲಿ ಉದಾಹರಣೆ:
"18ನೇ ಓವರ್‌ನಲ್ಲಿ ಬಂದ ಎರಡು ಸಿಕ್ಸರ್ ಪಂದ್ಯವನ್ನೇ ತಿರುಗಿಸಿತು."
"ಈ ವಿಕೆಟ್ ಬಿದ್ದ ಕ್ಷಣದಿಂದ pressure ಸಂಪೂರ್ಣ ಬದಲಾಗಿದೆ."

ಕೆಟ್ಟ ಶೈಲಿ ಉದಾಹರಣೆ:
"ತಂಡ ತನ್ನ ಪರಾಕ್ರಮದಿಂದ ವಿಜಯಪಥದಲ್ಲಿ ಮುನ್ನಡೆದಿತು."
`.trim();
}

function outputContract() {
  return `
ಈ JSON format ಮಾತ್ರ:
{
  "title": "string",
  "excerpt": "string",
  "highlights": ["string", "string", "string"],
  "paragraphs": ["string", "string", "string", "string", "string"],
  "seoTitle": "string",
  "seoDescription": "string",
  "tags": ["string", "string", "string"]
}
`.trim();
}

function templateSpecificRules(template: PromptTemplateName) {
  if (template === "match_summary") {
    return `
Template: Match Summary

ಈ templateನಲ್ಲಿ:
- ಮೊದಲ paragraphನಲ್ಲಿ ಫಲಿತಾಂಶ ಅಥವಾ ಪಂದ್ಯ ಯಾವ ಕಡೆ ತಿರುಗಿತು ಅನ್ನೋದು ಹೇಳು
- ಮುಖ್ಯ ವಿಕೆಟ್, ಸಿಕ್ಸರ್, partnership, turning over ಇವು mention ಮಾಡು
- score pressure ಹೇಗೆ ಬದಲಾಗಿದೆ ಅನ್ನೋದು simple ಆಗಿ ಹೇಳು
- ಕೊನೆಯಲ್ಲಿ fans reaction feel ಬರಲಿ
`.trim();
  }

  if (template === "live_update") {
    return `
Template: Live Update

ಈ templateನಲ್ಲಿ:
- ಈಗ ನಡೆದ ಕ್ಷಣವೇ ಮುಖ್ಯ
- ವಿಕೆಟ್, ಕ್ಯಾಚ್, ಸಿಕ್ಸರ್, big over, pressure shift clear ಆಗಿರಲಿ
- tempo ವೇಗವಾಗಿರಲಿ
- "ಈಗ ಏನಾಯ್ತು?" ಅನ್ನೋದಕ್ಕೆ ತಕ್ಷಣ ಉತ್ತರ ಸಿಗಲಿ
- ಮುಂದಿನ ಕೆಲವು ಓವರ್ ಮೇಲೆ ಇದರ ಪರಿಣಾಮ ಏನು ಅನ್ನೋದು ಹೇಳು
`.trim();
  }

  return `
Template: Breaking News

ಈ templateನಲ್ಲಿ:
- ಸುದ್ದಿ ಏನು ಅನ್ನೋದು ಮೊದಲ ಸಾಲಿನಲ್ಲಿ clear ಆಗಿರಲಿ
- ಯಾಕೆ fansಗೆ ಇದು important ಅನ್ನೋದು simple ಆಗಿ ಹೇಳು
- selection, announcement, team update, safe player newsಗಳಿಗೆ ತಕ್ಕ balance ಇರಲಿ
- ಕೊನೆಯಲ್ಲಿ ಮುಂದೇನು ನೋಡಬೇಕು ಅನ್ನೋ ಸಾಲು ಕೊಡು
`.trim();
}

function buildPrompt(template: PromptTemplateName, event: IngestedEventPayload, shortSummary?: string) {
  const summaryBlock = shortSummary
    ? `
ಮೊದಲ ಹಂತದ ಸಣ್ಣ ಸಾರಾಂಶ:
${shortSummary}

ಅದೇ tone ಮುಂದುವರಿಸು. full article ಇನ್ನೂ smooth ಆಗಿರಲಿ.
`.trim()
    : "";

  return `
${commonStyleRules()}

${styleExampleBlock()}

${templateSpecificRules(template)}

ಇನ್‌ಪುಟ್ ಮಾಹಿತಿ:
${formatEventFacts(event)}

${summaryBlock}

${outputContract()}
`.trim();
}

export function getMatchSummaryTemplate(event: IngestedEventPayload) {
  return buildPrompt("match_summary", event);
}

export function getLiveUpdateTemplate(event: IngestedEventPayload) {
  return buildPrompt("live_update", event);
}

export function getBreakingNewsTemplate(event: IngestedEventPayload) {
  return buildPrompt("breaking_news", event);
}

export function buildShortSummaryPrompt(eventType: EventType, event: IngestedEventPayload) {
  if (eventType === "wicket" || eventType === "big_score" || eventType === "match_start") {
    return getLiveUpdateTemplate(event);
  }

  if (eventType === "team_announcement" || eventType === "general_news") {
    return getBreakingNewsTemplate(event);
  }

  return getMatchSummaryTemplate(event);
}

export function buildFullArticlePrompt(eventType: EventType, event: IngestedEventPayload, shortSummary: string) {
  if (eventType === "match_finished") {
    return buildPrompt("match_summary", event, shortSummary);
  }

  if (eventType === "wicket" || eventType === "big_score" || eventType === "match_start") {
    return buildPrompt("live_update", event, shortSummary);
  }

  return buildPrompt("breaking_news", event, shortSummary);
}
