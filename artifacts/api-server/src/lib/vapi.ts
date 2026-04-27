const VAPI_API_KEY = process.env["VAPI_API_KEY"];
const VAPI_PHONE_NUMBER_ID = process.env["VAPI_PHONE_NUMBER_ID"];

// Map of language pairs to their Vapi assistant IDs
const ASSISTANT_MAP: Record<string, string | undefined> = {
  "English-Hindi": process.env["VAPI_ASSISTANT_ENGLISH_HINDI"],
  "English-Tamil": process.env["VAPI_ASSISTANT_ENGLISH_TAMIL"],
  "Hindi-English": process.env["VAPI_ASSISTANT_HINDI_ENGLISH"],
  "English-Marathi": process.env["VAPI_ASSISTANT_ENGLISH_MARATHI"],
};

export function getAssistantIdForLanguagePair(fromLanguage: string, toLanguage: string): string {
  const key = `${fromLanguage}-${toLanguage}`;
  const id = ASSISTANT_MAP[key];
  if (!id) {
    throw new Error(`No Vapi assistant configured for language pair: ${key}. Set VAPI_ASSISTANT_${fromLanguage.toUpperCase()}_${toLanguage.toUpperCase()} in your .env`);
  }
  return id;
}

export interface VapiCallResult {
  id: string;
  status: string;
}

export interface VapiCallOptions {
  phoneNumber: string;
  assistantId: string;
  /** System prompt to inject (Persona Lock + Knowledge Layer) */
  systemPrompt?: string;
  /** Additional variable values for template substitution */
  variableValues?: Record<string, string>;
  /** Raw assistant overrides (legacy support) */
  assistantOverrides?: Record<string, unknown>;
}

export async function startVapiCall(opts: VapiCallOptions): Promise<VapiCallResult> {
  if (!VAPI_API_KEY || !VAPI_PHONE_NUMBER_ID) {
    throw new Error("Vapi credentials not configured");
  }

  // Build the assistant overrides payload
  const overrides: Record<string, unknown> = {
    ...opts.assistantOverrides,
    silenceTimeoutSeconds: 300, // Wait up to 5 minutes of silence before cutting call
    maxDurationSeconds: 3600,   // Prevent 5-minute random cut-offs
    backchannelingEnabled: false, // Turn off \"mm-hmm\" which can interrupt language learners
    // Dynamically override the First Message so it doesn't read the dashboard's hardcoded text!
    firstMessage: `Hey! Welcome to Echo. Today we are going to do the ${opts.variableValues?.missionTitle || 'mission'}. Are you ready? Let's get started!`,
  };

  // Inject the system prompt SAFELY via variableValues instead of overriding the entire model!
  if (opts.systemPrompt) {
    overrides.variableValues = {
      ...(overrides.variableValues as Record<string, string> || {}),
      dynamicPromptText: opts.systemPrompt,
      ...opts.variableValues,
    };
  } else if (opts.variableValues) {
    overrides.variableValues = {
      ...(overrides.variableValues as Record<string, string> || {}),
      ...opts.variableValues,
    };
  }

  const response = await fetch("https://api.vapi.ai/call", {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${VAPI_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      phoneNumberId: VAPI_PHONE_NUMBER_ID,
      customer: {
        number: opts.phoneNumber,
      },
      assistantId: opts.assistantId,
      assistantOverrides: overrides,
    }),
  });

  if (!response.ok) {
    const err = await response.text();
    throw new Error(`Vapi call failed: ${err}`);
  }

  return response.json() as Promise<VapiCallResult>;
}

export async function getVapiCall(callId: string): Promise<VapiCallResult & { transcript?: Array<{ role: string; content: string }> }> {
  if (!VAPI_API_KEY) throw new Error("Vapi not configured");

  const response = await fetch(`https://api.vapi.ai/call/${callId}`, {
    headers: { "Authorization": `Bearer ${VAPI_API_KEY}` },
  });

  if (!response.ok) throw new Error("Failed to fetch Vapi call");
  return response.json() as Promise<VapiCallResult & { transcript?: Array<{ role: string; content: string }> }>;
}
