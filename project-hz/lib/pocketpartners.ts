import "server-only";

const token = process.env.POCKETPARTNERS_API_TOKEN;
const partnerId = process.env.POCKETPARTNERS_PARTNER_ID || "869665";
const userInfoBase = process.env.POCKETPARTNERS_USER_INFO_BASE_URL || "https://pocketpartners.com/api/v1/user-info";
const statisticsUrl = process.env.POCKETPARTNERS_STATISTICS_URL || "https://pocketpartners.com/api/v1/statistics";

function requireToken() {
  if (!token || token === "PASTE_NEW_TOKEN_HERE") {
    throw new Error("PocketPartners is not configured: set POCKETPARTNERS_API_TOKEN on the server.");
  }
  return token;
}

async function request(url: string) {
  const apiToken = requireToken();
  const response = await fetch(url, {
    method: "GET",
    headers: { Authorization: `Bearer ${apiToken}`, Accept: "application/json" },
    cache: "no-store",
    signal: AbortSignal.timeout(15000)
  });
  const body = await response.text();
  if (!response.ok) {
    // Never log or return the token or request headers.
    throw new Error(`PocketPartners API returned HTTP ${response.status}`);
  }
  try { return JSON.parse(body); }
  catch { throw new Error("PocketPartners returned an invalid JSON response"); }
}

export async function getPartnerUserInfo(userId: string) {
  if (!/^[0-9]+$/.test(userId)) throw new Error("Invalid trader user_id");
  return request(`${userInfoBase}/${encodeURIComponent(userId)}/${encodeURIComponent(partnerId)}`);
}

export async function getPartnerStatistics() {
  return request(statisticsUrl);
}
