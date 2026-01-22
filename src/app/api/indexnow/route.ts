import { NextResponse } from "next/server";

const INDEXNOW_ENDPOINT = "https://api.indexnow.org/indexnow";
const HOST = "www.sidestackers.com";

const normalizeUrls = (value: unknown): string[] => {
  if (!value) return [];
  if (Array.isArray(value)) {
    return value.filter((url): url is string => typeof url === "string" && url.trim().length > 0);
  }
  if (typeof value === "string" && value.trim().length > 0) {
    return [value];
  }
  return [];
};

const extractUrlsFromQuery = (requestUrl: string): string[] => {
  const url = new URL(requestUrl);
  const list = url.searchParams.getAll("url");
  if (list.length) return list;
  const raw = url.searchParams.get("urls");
  if (!raw) return [];
  return raw.split(",").map((entry) => entry.trim()).filter(Boolean);
};

const authorizeRequest = (request: Request) => {
  const token = process.env.INDEXNOW_TOKEN;
  if (!token) return null;
  const authHeader = request.headers.get("authorization");
  if (authHeader !== `Bearer ${token}`) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }
  return null;
};

const buildPayload = (key: string, urls: string[]) => ({
  host: HOST,
  key,
  keyLocation: `https://${HOST}/${key}.txt`,
  urlList: urls,
});

const submitIndexNow = async (payload: ReturnType<typeof buildPayload>) => {
  const response = await fetch(INDEXNOW_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify(payload),
  });

  const bodyText = await response.text();
  return NextResponse.json(
    { ok: response.ok, status: response.status, body: bodyText },
    { status: response.ok ? 200 : response.status }
  );
};

export async function POST(request: Request) {
  const key = process.env.INDEXNOW_KEY;
  if (!key) {
    return NextResponse.json({ ok: false, error: "Missing INDEXNOW_KEY env var" }, { status: 500 });
  }

  const authError = authorizeRequest(request);
  if (authError) return authError;

  let body: unknown = null;
  try {
    body = await request.json();
  } catch {
    body = null;
  }

  const urls = normalizeUrls((body as { urls?: unknown; url?: unknown; urlList?: unknown } | null)?.urls)
    .concat(normalizeUrls((body as { urls?: unknown; url?: unknown; urlList?: unknown } | null)?.url))
    .concat(normalizeUrls((body as { urls?: unknown; url?: unknown; urlList?: unknown } | null)?.urlList));

  if (!urls.length) {
    return NextResponse.json(
      { ok: false, error: "Provide urls (array) or url (string)" },
      { status: 400 }
    );
  }

  return submitIndexNow(buildPayload(key, urls));
}

export async function GET(request: Request) {
  const key = process.env.INDEXNOW_KEY;
  if (!key) {
    return NextResponse.json({ ok: false, error: "Missing INDEXNOW_KEY env var" }, { status: 500 });
  }

  const authError = authorizeRequest(request);
  if (authError) return authError;

  const urls = extractUrlsFromQuery(request.url);
  if (!urls.length) {
    return NextResponse.json(
      { ok: false, error: "Provide url query params (e.g. ?url=https://...)" },
      { status: 400 }
    );
  }

  return submitIndexNow(buildPayload(key, urls));
}
