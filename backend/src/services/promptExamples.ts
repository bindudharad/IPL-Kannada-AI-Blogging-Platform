export const promptExamples = {
  matchSummary: {
    input: {
      matchId: "IPL-2026-45",
      title: "RCB beat CSK by 6 wickets",
      description: "RCB chased 182 with 7 balls left. Kohli scored 74 and DK finished strongly.",
      teams: ["RCB", "CSK"],
      score: [
        { team: "CSK", score: "181/7", overs: "20" },
        { team: "RCB", score: "182/4", overs: "18.5" }
      ],
      stats: {
        topScorer: "Kohli 74",
        finisher: "DK 28*",
        keyMoment: "18th over six"
      }
    },
    output: {
      title: "ಕೊನೆಯ ಹೊತ್ತಿನಲ್ಲಿ ಜೋರಾದ finish, RCBಗೆ ಚೆನ್ನಾದ ಗೆಲುವು",
      excerpt: "182 ರನ್ ಗುರಿ ಕಷ್ಟದಂತೆ ಕಂಡರೂ RCB cool ಆಗಿ chase ಮಾಡಿತು. ಕೊನೆಯಲ್ಲಿ DK ಸಿಕ್ಸರ್ ಪಂದ್ಯ ಮುಗಿಸಿತು.",
      highlights: [
        "ಕೋಹ್ಲಿ 74 ರನ್ ಮಾಡಿ chaseಗೆ base ಹಾಕಿದರು",
        "18ನೇ ಓವರ್ ಪಂದ್ಯವನ್ನು RCB ಕಡೆ ತಿರುಗಿಸಿತು",
        "DK finish ನೋಡಿ fans full ಖುಷಿ"
      ],
      paragraphs: [
        "RCBಗೆ ಇದು solid ಗೆಲುವು. 182 ರನ್ ಗುರಿಯನ್ನು ತಂಡ 18.5 ಓವರ್‌ಗಳಲ್ಲಿ ತಲುಪಿತು.",
        "ಆರಂಭದಲ್ಲಿ ಪಂದ್ಯ balanced ಆಗಿತ್ತು. ಆದರೆ ಕೋಹ್ಲಿ set ಆದ ಮೇಲೆ chase steady ಆಯಿತು.",
        "CSK ಕೆಲ ಹೊತ್ತಿಗೆ pressure ತಂದಿತು. ಆದರೂ boundaries ಬಂದ ಕ್ಷಣದಿಂದ RCB ಕೈಚೆಲ್ಲಲಿಲ್ಲ.",
        "ಮುಖ್ಯ turning point 18ನೇ ಓವರ್. ಅಲ್ಲಿ ಬಂದ ಸಿಕ್ಸರ್ ಮತ್ತು ಫೋರ್ match mood ಬದಲಿಸಿತು.",
        "ಕೊನೆಯಲ್ಲಿ DK ಬಂದ ಮೇಲೆ ಕೆಲಸ ಬೇಗ ಮುಗಿಯಿತು. ಈ finish ನೋಡಿ RCB fans ಖಂಡಿತಾ ಖುಷಿಪಟ್ಟಿರುತ್ತಾರೆ."
      ]
    }
  },
  liveUpdate: {
    input: {
      matchId: "IPL-2026-46",
      title: "Big wicket for MI",
      description: "SKY takes a sharp catch and MI removes the set batter in the 14th over.",
      teams: ["MI", "GT"],
      score: [
        { team: "GT", score: "122/4", overs: "14.2" }
      ],
      stats: {
        batterOut: "Gill 61",
        bowler: "Bumrah",
        over: "14.2"
      }
    },
    output: {
      title: "ಇದೇ ಬೇಕಿತ್ತು MIಗೆ, 14ನೇ ಓವರ್‌ನಲ್ಲಿ ದೊಡ್ಡ ವಿಕೆಟ್",
      excerpt: "ಸೆಟ್ ಆಗಿದ್ದ ಬ್ಯಾಟರ್ ಔಟ್ ಆದ ಕ್ಷಣದಿಂದ ಪಂದ್ಯ ಮತ್ತೆ open ಆಯಿತು. MI ಈಗ full pressure ಹಾಕಬಹುದು.",
      highlights: [
        "14.2 ಓವರ್‌ನಲ್ಲಿ ದೊಡ್ಡ ವಿಕೆಟ್ ಬಿತ್ತು",
        "ಬುಮ್ರಾ spell ಮತ್ತೆ ಕೆಲಸ ಮಾಡಿತು",
        "SKY ಕ್ಯಾಚ್ crowdಗೆ ಜೋಶ್ ಕೊಟ್ಟಿತು"
      ],
      paragraphs: [
        "MIಗೆ ಬೇಕಿದ್ದ ಕ್ಷಣ ಇದೇ. 14ನೇ ಓವರ್‌ನಲ್ಲಿ ಸೆಟ್ ಬ್ಯಾಟರ್ ಔಟ್ ಆಗುತ್ತಿದ್ದಂತೆ match colour ಬದಲಾಗಿದೆ.",
        "ಬುಮ್ರಾ line ಮತ್ತು length ಚೆನ್ನಾಗಿ ಹಿಡಿದರು. ಅದರ reward ಆಗಿ ಈ ವಿಕೆಟ್ ಸಿಕ್ಕಿತು.",
        "SKY ಹಿಡಿದ ಕ್ಯಾಚ್ easy ಇರಲಿಲ್ಲ. ಅದೇ crowdಗೆ extra energy ಕೊಟ್ಟಿತು.",
        "GT ಈಗ ಹೊಸ batter ಜೊತೆ ಮತ್ತೆ rhythm ಹಿಡಿಯಬೇಕು. ಇಲ್ಲವಾದರೆ ಮುಂದಿನ ಓವರ್‌ಗಳು ಕಠಿಣವಾಗುತ್ತವೆ.",
        "ಈ ವಿಕೆಟ್ ನಂತರ MI campಗೆ momentum ಸಿಕ್ಕಿದೆ. fans ಕೂಡ ಈಗ ಪಂದ್ಯ ತಮ್ಮ ಕಡೆ ಬರುತ್ತಿದೆ ಅಂತ feel ಮಾಡ್ತಿದ್ದಾರೆ."
      ]
    }
  },
  breakingNews: {
    input: {
      matchId: "IPL-NEWS-11",
      title: "CSK announce playing XI",
      description: "CSK include an extra spinner for tonight's game.",
      teams: ["CSK"],
      stats: {
        update: "Extra spinner included",
        reason: "Slow pitch expected"
      }
    },
    output: {
      title: "CSK Playing XIನಲ್ಲಿ twist, ಹೆಚ್ಚುವರಿ spinnerಗೆ ಜಾಗ",
      excerpt: "ಇಂದಿನ ಪಂದ್ಯಕ್ಕೆ CSK ಹೊಸ ಲೆಕ್ಕ ಹಾಕಿದೆ. pitch ನಿಧಾನ ಇರಬಹುದು ಅನ್ನೋ ಕಾರಣಕ್ಕೆ extra spinner ಸೇರಿಸಿದೆ.",
      highlights: [
        "Playing XIನಲ್ಲಿ ಒಂದು ಮುಖ್ಯ ಬದಲಾವಣೆ",
        "pitch ನೋಡಿ selection ಮಾಡಲಾಗಿದೆ",
        "middle oversನಲ್ಲಿ ಇದರ effect ಕಾಣಬಹುದು"
      ],
      paragraphs: [
        "ಇಂದಿನ ಪಂದ್ಯಕ್ಕೆ CSK ಒಂದು interesting move ಮಾಡಿದೆ. ಹೆಚ್ಚುವರಿ spinnerಗೆ ತಂಡದಲ್ಲಿ ಜಾಗ ಸಿಕ್ಕಿದೆ.",
        "ಈ decision ಹಿಂದೆ pitch reading ಇದೆ. ನಿಧಾನ surface ಬಂದರೆ ಈ ಆಯ್ಕೆ ದೊಡ್ಡ help ಆಗಬಹುದು.",
        "middle oversನಲ್ಲಿ run flow ಕಡಿಮೆ ಮಾಡಲು spin useful ಆಗಬಹುದು. ಅದನ್ನೇ team ಮೊದಲೇ ಲೆಕ್ಕ ಹಾಕಿದೆ.",
        "fansಗೆ ಇದು ಒಳ್ಳೆಯ talking point. ಈ change match result ಮೇಲೆ ಎಷ್ಟು effect ಕೊಡುತ್ತದೆ ಅನ್ನೋದನ್ನ ನೋಡಬೇಕು.",
        "ಟಾಸ್ ನಂತರ ಈ move ಇನ್ನೂ clear ಆಗಬಹುದು. ಈಗಕ್ಕೆ CSK plan simple ಆಗಿ ಕಾಣುತ್ತಿದೆ."
      ]
    }
  }
};
