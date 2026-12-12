import { NextResponse } from "next/server";
import { getDb } from "@/lib/mongodb";
import { links } from "@/lib/profile";

type ClickDoc = { _id: string; count: number };

// 모든 링크의 현재 클릭 수를 한 번에 반환합니다.
export async function GET(request: Request) {
  // 요청 객체를 읽어서 이 핸들러가 빌드 시 미리 실행되지 않고 요청마다 실행되게 합니다.
  void request.url;

  try {
    const db = await getDb();
    const docs = await db
      .collection<ClickDoc>("link_clicks")
      .find({ _id: { $in: links.map((link) => link.id) } })
      .toArray();

    // 기록이 없는 링크는 0으로 채웁니다.
    const counts: Record<string, number> = Object.fromEntries(
      links.map((link) => [link.id, 0]),
    );
    for (const doc of docs) {
      counts[doc._id] = doc.count;
    }
    return NextResponse.json({ counts });
  } catch (error) {
    console.error("클릭 수 조회 실패:", error);
    return NextResponse.json({ error: "조회에 실패했습니다." }, { status: 500 });
  }
}

// 링크 하나의 클릭 수를 1 늘립니다.
export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "잘못된 요청입니다." }, { status: 400 });
  }

  const id =
    typeof body === "object" && body !== null && "id" in body
      ? (body as { id: unknown }).id
      : undefined;

  // 등록된 링크 id만 집계합니다.
  if (typeof id !== "string" || !links.some((link) => link.id === id)) {
    return NextResponse.json({ error: "알 수 없는 링크입니다." }, { status: 400 });
  }

  try {
    const db = await getDb();
    await db
      .collection<ClickDoc>("link_clicks")
      .updateOne({ _id: id }, { $inc: { count: 1 } }, { upsert: true });
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("클릭 수 저장 실패:", error);
    return NextResponse.json({ error: "저장에 실패했습니다." }, { status: 500 });
  }
}
