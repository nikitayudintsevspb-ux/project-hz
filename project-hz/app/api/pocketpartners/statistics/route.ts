import { NextResponse } from "next/server";
import { getPartnerStatistics } from "@/lib/pocketpartners";
import { createClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export async function GET() {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const data = await getPartnerStatistics();
    return NextResponse.json({ data });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Upstream API error";
    const status = message.includes("not configured") ? 503 : 502;
    return NextResponse.json({ error: message }, { status });
  }
}
