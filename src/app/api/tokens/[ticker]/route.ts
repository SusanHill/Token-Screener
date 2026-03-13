import { NextRequest, NextResponse } from "next/server";
import { getToken } from "@/lib/aggregator";
import { Protocol } from "@/lib/types";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ ticker: string }> }
) {
  const resolved = await params;
  const protocol = (new URL(request.url).searchParams.get("protocol") as Protocol | null) ?? "brc-20";
  const data = await getToken(protocol, resolved.ticker);
  if (!data) {
    return NextResponse.json({ message: "Not found" }, { status: 404 });
  }
  return NextResponse.json(data);
}
