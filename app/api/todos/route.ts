import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { todos } from "@/schema";
import { eq } from "drizzle-orm";

export async function GET() {
  const data = await db.select().from(todos);
  return NextResponse.json(data);
}

export async function POST(req: Request) {
  const { text } = await req.json();
  const [todo] = await db.insert(todos).values({ text }).returning();
  return NextResponse.json(todo);
}
