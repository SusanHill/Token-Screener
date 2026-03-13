import { NextRequest, NextResponse } from "next/server";
import { getTokenList } from "@/lib/aggregator";
import { Protocol } from "@/lib/types";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const protocol = (searchParams.get("protocol") as Protocol | "all" | null) ?? "all";
  const search = searchParams.get("search") ?? undefined;
  const status = (searchParams.get("status") as "minting" | "minted" | "all" | null) ?? "all";

  const data = await getTokenList({ protocol, search, status });
  return NextResponse.json({ results: data });
}
