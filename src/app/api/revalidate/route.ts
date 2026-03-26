import { revalidatePath } from "next/cache";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const { paths } = await req.json();
  const list: string[] = Array.isArray(paths) ? paths : [paths];
  for (const path of list) {
    revalidatePath(path);
  }
  return NextResponse.json({ revalidated: true });
}
