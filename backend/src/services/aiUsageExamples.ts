import {
  generateHeadline,
  generateKannadaArticle,
  generateLiveUpdate,
  generateMatchSummary
} from "./aiService.js";

const sampleEvent = {
  matchId: "IPL-2026-55",
  title: "RCB beat MI by 5 wickets",
  description: "RCB chased 176 in 19 overs after a late six from DK.",
  teams: ["RCB", "MI"],
  score: [
    { team: "MI", score: "175/8", overs: "20" },
    { team: "RCB", score: "176/5", overs: "19.0" }
  ],
  stats: {
    topScorer: "Virat 68",
    finisher: "DK 22*",
    keyMoment: "19th over six"
  }
};

export async function exampleUsage() {
  const summary = await generateMatchSummary(sampleEvent);
  const liveUpdate = await generateLiveUpdate(sampleEvent);
  const headline = await generateHeadline(sampleEvent);
  const rawPromptResult = await generateKannadaArticle(
    `
ಈ IPL ಡೇಟಾವನ್ನು ಆಧರಿಸಿ 5 ಚಿಕ್ಕ ಪ್ಯಾರಾಗ್ರಾಫ್‌ಗಳಲ್ಲಿ ಕನ್ನಡ ಲೇಖನ ಬರೆಯು.
JSON ಮಾತ್ರ ಕೊಡು.
ಡೇಟಾ: ${JSON.stringify(sampleEvent)}
`.trim(),
    "short"
  );

  return {
    summary,
    liveUpdate,
    headline,
    rawPromptResult
  };
}
