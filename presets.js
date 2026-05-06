const PRESETS = [
  {
    name: "Zhipu",
    baseUrl: "https://open.bigmodel.cn/api/paas/v4",
    models: ["glm-5.1", "glm-5-turbo", "glm-4.7", "glm-4.5-air"]
  },
  {
    name: "Zhipu Coding",
    baseUrl: "https://open.bigmodel.cn/api/coding/paas/v4",
    models: ["glm-5.1", "glm-5-turbo", "glm-4.7", "glm-4.5-air"]
  },
  {
    name: "Xiaomi MiMo",
    baseUrl: "https://token-plan-sgp.xiaomimimo.com/v1",
    models: [
      "mimo-v2.5-pro",
      "mimo-v2.5",
      "mimo-v2.5-tts-voiceclone",
      "mimo-v2.5-tts-voicedesign",
      "mimo-v2.5-tts",
      "mimo-v2-pro",
      "mimo-v2-omni",
      "mimo-v2-tts"
    ]
  },
  {
    name: "OpenRouter",
    baseUrl: "https://openrouter.ai/api/v1",
    models: [
      "tencent/hy3-preview:free",
      "openai/gpt-oss-120b:free",
      "z-ai/glm-4.5-air:free",
      "minimax/minimax-m2.5:free",
      "google/gemma-4-31b-it:free"
    ]
  }
];
