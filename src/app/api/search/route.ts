import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { searchRepositories } from "@/lib/github";
import type { SearchParams } from "@/lib/types";

export async function GET(request: NextRequest) {
  const session = await getServerSession(authOptions);
  const accessToken = (session as any)?.accessToken as string | undefined;

  const { searchParams } = request.nextUrl;

  const params: Partial<SearchParams> = {
    q: searchParams.get("q") || "stars:>0",
    sort: (searchParams.get("sort") as SearchParams["sort"]) || "stars",
    order: (searchParams.get("order") as SearchParams["order"]) || "desc",
    page: Number(searchParams.get("page")) || 1,
  };

  try {
    const result = await searchRepositories(params, accessToken);
    return NextResponse.json(result);
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || "Failed to search repositories" },
      { status: error.message?.includes("rate limit") ? 429 : 500 }
    );
  }
}
