import { NextRequest, NextResponse } from "next/server";
import { getDeployFeed } from "@/lib/aggregator";
import { Protocol } from "@/lib/types";

export async function GET(request: NextRequest) {
  const protocol = (new URL(request.url).searchParams.get("protocol") as Protocol | "all" | null) ?? "all";
  const data = await getDeployFeed(protocol);
  return NextResponse.json({ results: data });
}
