const VAPI_API_KEY = process.env["VAPI_API_KEY"];
const VAPI_PHONE_NUMBER_ID = process.env["VAPI_PHONE_NUMBER_ID"];

export interface VapiCallResult {
  id: string;
  status: string;
}

export async function startVapiCall(opts: {
  phoneNumber: string;
  assistantId: string;
  assistantOverrides: Record<string, unknown>;
}): Promise<VapiCallResult> {
  if (!VAPI_API_KEY || !VAPI_PHONE_NUMBER_ID) {
    throw new Error("Vapi credentials not configured");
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
      assistantOverrides: opts.assistantOverrides,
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
