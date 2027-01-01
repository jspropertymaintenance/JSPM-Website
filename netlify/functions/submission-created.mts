// Netlify runs this after every verified form submission (spam is never
// passed on). It forwards Property MOT and quote enquiries to JSPM OS.
// Nothing personal is logged: only the form name and the status code.

const ENQUIRY_URL = "https://jspm-os.netlify.app/api/enquiry";
const FORWARDED_FORMS = new Set(["property-mot", "quote"]);
const TECHNICAL_FIELDS = ["ip", "user_agent", "referrer"];
const RETRY_DELAYS_MS = [500, 1500]; // up to two retries
const ATTEMPT_TIMEOUT_MS = 2500; // keeps all attempts within the function time limit

type Submission = {
  id: string;
  form_name: string;
  data: Record<string, unknown>;
};

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

// Returns the status code, or null if there was no answer.
async function send(body: string): Promise<number | null> {
  try {
    const res = await fetch(ENQUIRY_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body,
      signal: AbortSignal.timeout(ATTEMPT_TIMEOUT_MS),
    });
    return res.status;
  } catch {
    return null;
  }
}

const shouldRetry = (status: number | null) => status === null || status === 429 || status >= 500;

async function forwardEnquiry(payload: Submission) {
  const formName = payload.form_name;
  if (!FORWARDED_FORMS.has(formName)) return;

  const data = { ...payload.data };
  for (const field of TECHNICAL_FIELDS) delete data[field];
  const body = JSON.stringify({ id: payload.id, form_name: formName, data });

  for (let attempt = 0; ; attempt++) {
    const status = await send(body);
    console.log(`JSPM OS enquiry: form=${formName} status=${status ?? "no answer"}`);
    // 400 "other_form" for quotes is expected for now, so only these retry.
    if (!shouldRetry(status) || attempt >= RETRY_DELAYS_MS.length) return;
    await wait(RETRY_DELAYS_MS[attempt]);
  }
}

export default async (req: Request) => {
  try {
    const { payload } = (await req.json()) as { payload: Submission };
    await forwardEnquiry(payload);
  } catch {
    console.log("JSPM OS enquiry: could not read the submission");
  }
  return new Response("ok");
};
