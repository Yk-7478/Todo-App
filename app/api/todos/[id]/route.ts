import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { todos } from "@/schema";
import { eq } from "drizzle-orm";

export async function PATCH(
  req: Request,
  { params }: { params: { id: string } }
) {
  const { completed } = await req.json();
  await db
    .update(todos)
    .set({ completed })
    .where(eq(todos.id, Number(params.id)));

  return NextResponse.json({ success: true });
}

export async function DELETE(
  _: Request,
  { params }: { params: { id: string } }
) {
  await db.delete(todos).where(eq(todos.id, Number(params.id)));
  return NextResponse.json({ success: true });
}
