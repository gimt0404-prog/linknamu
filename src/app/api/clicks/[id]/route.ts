import { profile } from "@/data/profile";
import { getDb } from "@/lib/mongodb";

type ClickDoc = { _id: string; count: number; updatedAt: Date };
type Ctx = { params: Promise<{ id: string }> };

const isKnownLink = (id: string) => profile.links.some((l) => l.id === id);

// 링크 클릭 1회 기록
export async function POST(_req: Request, { params }: Ctx) {
  const { id } = await params;
  if (!isKnownLink(id)) {
    return Response.json({ error: "unknown link" }, { status: 404 });
  }

  const db = await getDb();
  if (!db) {
    return Response.json({ error: "MONGODB_URI is not set" }, { status: 503 });
  }

  await db
    .collection<ClickDoc>("clicks")
    .updateOne(
      { _id: id },
      { $inc: { count: 1 }, $set: { updatedAt: new Date() } },
      { upsert: true },
    );

  return new Response(null, { status: 204 });
}

// 링크별 클릭 수 조회
export async function GET(_req: Request, { params }: Ctx) {
  const { id } = await params;
  if (!isKnownLink(id)) {
    return Response.json({ error: "unknown link" }, { status: 404 });
  }

  const db = await getDb();
  if (!db) {
    return Response.json({ error: "MONGODB_URI is not set" }, { status: 503 });
  }

  const doc = await db
    .collection<ClickDoc>("clicks")
    .findOne({ _id: id });
  return Response.json({ id, count: doc?.count ?? 0 });
}
