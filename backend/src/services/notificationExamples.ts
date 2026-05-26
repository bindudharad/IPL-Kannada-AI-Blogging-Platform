export const notificationExamples = {
  subscribeRequest: {
    deviceToken: "fcm_device_token_here",
    favoriteTeams: ["RCB"],
    notificationEnabled: true
  },
  triggerEvents: [
    {
      eventType: "match_start",
      title: "RCB vs CSK ಪಂದ್ಯ ಆರಂಭ",
      description: "ಟಾಸ್ ಮುಗಿದಿದೆ. ಪಂದ್ಯ ಈಗ ಆರಂಭವಾಗಿದೆ."
    },
    {
      eventType: "wicket",
      title: "MIಗೆ ದೊಡ್ಡ ವಿಕೆಟ್",
      description: "14ನೇ ಓವರ್‌ನಲ್ಲಿ ಸೆಟ್ ಬ್ಯಾಟರ್ ಔಟ್."
    },
    {
      eventType: "match_finished",
      title: "RCB ಗೆಲುವು",
      description: "RCB 6 ವಿಕೆಟ್ ಅಂತರದಿಂದ ಗೆದ್ದಿದೆ."
    }
  ]
};
