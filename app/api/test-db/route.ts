import { NextResponse } from "next/server";
import clientPromise from "@/lib/mongodb";

export async function GET() {
  try {
    const client = await clientPromise;
    const db = client.db("mailio_db");
    
    const result = await db.collection("test").insertOne({
      message: "MongoDB Connected!",
      createdAt: new Date(),
    });

    return NextResponse.json({
      success: true,
      insertedId: result.insertedId,
    });
  } catch (error) {
    console.error('Error DB:', error);
    return NextResponse.json({ error: "DB connection failed" }, { status: 500 });
  }
}
