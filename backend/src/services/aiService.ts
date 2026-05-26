import { env } from "../config/env.js";
import { getCache, setCache } from "./cacheService.js";
import { buildFullArticlePrompt, buildShortSummaryPrompt } from "./promptTemplates.js";
import type { EventType, IngestedEventPayload } from "../types/domain.js";

interface AIArticleResponse {
  title: string;
  excerpt: string;
  highlights: string[];
  paragraphs: string[];
  seoTitle?: string;
  seoDescription?: string;
  tags?: string[];
}

type AITaskType = "short" | "long" | "headline" | "nlp";

const GROQ_API_URL = "https://api.groq.com/openai/v1/chat/completions";
const HF_API_URL = "https://api-inference.huggingface.co/models";
const GROQ_TIMEOUT_MS = 2500;
const HF_TIMEOUT_MS = 3000;
const MAX_RETRIES = 2;

function cleanKannadaText(text: string) {
  return text
    .replace(/\s+/g, " ")
    .replace(/ವಿಜಯಪಥ|ಸಮರ|ರಣರಂಗ|ಪರಾಕ್ರಮ|ವೈಭವ|ಅದ್ಭುತಮಯ/gi, (match) => {
      const replacements: Record<string, string> = {
        ವಿಜಯಪಥ: "ಗೆಲುವಿನ ದಾರಿ",
        ಸಮರ: "ಪಂದ್ಯ",
        ರಣರಂಗ: "ಮೈದಾನ",
        ಪರಾಕ್ರಮ: "ಜೋರಾದ ಆಟ",
        ವೈಭವ: "ಜೋರು",
        ಅದ್ಭುತಮಯ: "ತುಂಬಾ ಚೆನ್ನಾದ"
      };

      return replacements[match] ?? match;
    })
    .trim();
}

function normalizeArticleResponse(response: AIArticleResponse): AIArticleResponse {
  return {
    title: cleanKannadaText(response.title),
    excerpt: cleanKannadaText(response.excerpt),
    highlights: response.highlights.map((item) => cleanKannadaText(item)).filter(Boolean).slice(0, 4),
    paragraphs: response.paragraphs.map((item) => cleanKannadaText(item)).filter(Boolean).slice(0, 7),
    seoTitle: cleanKannadaText(response.seoTitle?.trim() || response.title.trim()),
    seoDescription: cleanKannadaText(response.seoDescription?.trim() || response.excerpt.trim()),
    tags: response.tags?.map((item) => cleanKannadaText(item)).filter(Boolean).slice(0, 5) ?? []
  };
}

function buildSystemPrompt() {
  return `
ನೀವು ಐಪಿಎಲ್ ಕನ್ನಡ sports writer.

ಮುಖ್ಯ ನಿಯಮಗಳು:
- ಸರಳ ಮಾತಿನ ಕನ್ನಡ ಮಾತ್ರ
- ಚಿಕ್ಕ ವಾಕ್ಯಗಳು
- fan-friendly tone
- ಕಠಿಣ ಸಂಸ್ಕೃತ ಪದಗಳು ಬೇಡ
- ಜಾಸ್ತಿ ಸಾಹಿತ್ಯ ಶೈಲಿ ಬೇಡ
- article ಓದಲು ಹಗುರವಾಗಿರಲಿ
- cricket ಪದಗಳನ್ನು ಸಹಜವಾಗಿ ಬಳಸು: ಸಿಕ್ಸರ್, ವಿಕೆಟ್, ಓವರ್, ಪವರ್‌ಪ್ಲೇ, ಟಾಸ್
- ಡೇಟಾ ಹೊರತುಪಡಿಸಿ ಏನೂ ಸೇರಿಸಬೇಡ
- JSON ಮಾತ್ರ ಕೊಡು

ಕೆಟ್ಟ ಶೈಲಿ ಬೇಡ:
- ವಿಜಯಪಥ
- ಸಮರ
- ರಣರಂಗ
- ಪರಾಕ್ರಮ

ಒಳ್ಳೆಯ ಶೈಲಿ:
- ಗೆಲುವು
- ದೊಡ್ಡ ಕ್ಷಣ
- ಪಂದ್ಯ ತಿರುಗಿತು
- ಒತ್ತಡ ಹೆಚ್ಚಾಯಿತು
`.trim();
}

function createCacheKey(task: AITaskType, prompt: string) {
  return `ai:${task}:${Buffer.from(prompt).toString("base64").slice(0, 120)}`;
}

function withTimeout(timeoutMs: number) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), timeoutMs);
  return {
    signal: controller.signal,
    clear: () => clearTimeout(timeout)
  };
}

async function fetchWithRetry(url: string, init: RequestInit, timeoutMs: number) {
  let lastError: unknown;

  for (let attempt = 1; attempt <= MAX_RETRIES; attempt += 1) {
    const timeout = withTimeout(timeoutMs);

    try {
      const response = await fetch(url, {
        ...init,
        signal: timeout.signal
      });
      timeout.clear();

      if (!response.ok) {
        throw new Error(`Upstream request failed with ${response.status}`);
      }

      return response;
    } catch (error) {
      timeout.clear();
      lastError = error;

      if (attempt < MAX_RETRIES) {
        await new Promise((resolve) => setTimeout(resolve, attempt * 200));
      }
    }
  }

  throw lastError;
}

function pickGroqModel(task: AITaskType) {
  if (task === "headline" || task === "short") {
    return env.GROQ_FAST_MODEL;
  }

  return env.GROQ_MODEL;
}

function pickHfModel(task: AITaskType) {
  if (task === "nlp") {
    return env.HF_NLP_MODEL;
  }

  return env.HF_TEXT_MODEL;
}

function pickProvider(task: AITaskType) {
  return task === "nlp" ? "huggingface" : "groq";
}

async function callGroq(prompt: string, task: AITaskType) {
  if (!env.GROQ_API_KEY) {
    throw new Error("GROQ_API_KEY is not configured.");
  }

  const response = await fetchWithRetry(
    GROQ_API_URL,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${env.GROQ_API_KEY}`
      },
      body: JSON.stringify({
        model: pickGroqModel(task),
        temperature: task === "headline" ? 0.5 : 0.7,
        max_tokens: task === "headline" ? 250 : 1200,
        response_format: { type: "json_object" },
        messages: [
          {
            role: "system",
            content: buildSystemPrompt()
          },
          {
            role: "user",
            content: prompt
          }
        ]
      })
    },
    GROQ_TIMEOUT_MS
  );

  const payload = (await response.json()) as {
    choices?: Array<{ message?: { content?: string } }>;
  };
  const content = payload.choices?.[0]?.message?.content;

  if (!content) {
    throw new Error("Groq returned an empty response.");
  }

  return JSON.parse(content) as AIArticleResponse;
}

async function callHuggingFace(prompt: string, task: AITaskType) {
  if (!env.HF_API_KEY) {
    throw new Error("HF_API_KEY is not configured.");
  }

  const response = await fetchWithRetry(
    `${HF_API_URL}/${pickHfModel(task)}`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${env.HF_API_KEY}`
      },
      body: JSON.stringify({
        inputs: `${buildSystemPrompt()}\n\n${prompt}`,
        parameters: {
          return_full_text: false,
          max_new_tokens: task === "headline" ? 220 : 1200,
          temperature: 0.7
        }
      })
    },
    HF_TIMEOUT_MS
  );

  const payload = (await response.json()) as Array<{ generated_text?: string }> | { generated_text?: string };
  const generatedText = Array.isArray(payload) ? payload[0]?.generated_text : payload.generated_text;

  if (!generatedText) {
    throw new Error("Hugging Face returned an empty response.");
  }

  const jsonStart = generatedText.indexOf("{");
  const jsonEnd = generatedText.lastIndexOf("}");

  if (jsonStart === -1 || jsonEnd === -1) {
    throw new Error("Hugging Face response did not contain valid JSON.");
  }

  return JSON.parse(generatedText.slice(jsonStart, jsonEnd + 1)) as AIArticleResponse;
}

async function runSmartRoutedGeneration(prompt: string, task: AITaskType) {
  const cacheKey = createCacheKey(task, prompt);
  const cached = await getCache<AIArticleResponse>(cacheKey);

  if (cached) {
    return cached;
  }

  const preferredProvider = pickProvider(task);
  let output: AIArticleResponse;

  try {
    output = preferredProvider === "groq" ? await callGroq(prompt, task) : await callHuggingFace(prompt, task);
  } catch (primaryError) {
    try {
      output = preferredProvider === "groq" ? await callHuggingFace(prompt, task) : await callGroq(prompt, task);
    } catch (fallbackError) {
      throw new Error(`Primary and fallback generation failed. Primary: ${String(primaryError)}. Fallback: ${String(fallbackError)}`);
    }
  }

  const normalized = normalizeArticleResponse(output);
  await setCache(cacheKey, normalized, 1800);
  return normalized;
}

function buildHeadlinePrompt(data: IngestedEventPayload) {
  return `
ಈ ಡೇಟಾಕ್ಕೆ ಒಂದು ಬಲವಾದ ಕನ್ನಡ headline JSON ರೂಪದಲ್ಲಿ ಕೊಡು.

ರೂಪ:
{
  "title": "string",
  "excerpt": "string",
  "highlights": ["string", "string", "string"],
  "paragraphs": ["string", "string", "string", "string", "string"],
  "seoTitle": "string",
  "seoDescription": "string",
  "tags": ["string", "string", "string"]
}

ಡೇಟಾ:
ಶೀರ್ಷಿಕೆ: ${data.title}
ವಿವರ: ${data.description}
ತಂಡಗಳು: ${data.teams.join(", ")}
ಅಂಕಿಅಂಶ: ${JSON.stringify(data.stats ?? {})}

headline ತುಂಬ ಚುರುಕು ಆಗಿರಲಿ.
excerpt ಚಿಕ್ಕದಾಗಿರಲಿ.
paragraphs ನಲ್ಲಿ 5 ಚಿಕ್ಕ ವಾಕ್ಯಗಳಿರಲಿ.
`.trim();
}

export async function generateKannadaArticle(prompt: string, task: AITaskType = "long") {
  return runSmartRoutedGeneration(prompt, task);
}

export async function generateShortSummary(eventType: EventType, event: IngestedEventPayload) {
  return generateKannadaArticle(buildShortSummaryPrompt(eventType, event), "short");
}

export async function generateFullArticle(eventType: EventType, event: IngestedEventPayload, shortSummary: string) {
  return generateKannadaArticle(buildFullArticlePrompt(eventType, event, shortSummary), "long");
}

export async function generateMatchSummary(data: IngestedEventPayload) {
  return generateKannadaArticle(buildFullArticlePrompt("match_finished", data, data.description), "long");
}

export async function generateLiveUpdate(data: IngestedEventPayload) {
  return generateKannadaArticle(buildFullArticlePrompt("wicket", data, data.description), "short");
}

export async function generateHeadline(data: IngestedEventPayload) {
  return generateKannadaArticle(buildHeadlinePrompt(data), "headline");
}

export async function generateBreakingNews(data: IngestedEventPayload) {
  return generateKannadaArticle(buildFullArticlePrompt("general_news", data, data.description), "nlp");
}
