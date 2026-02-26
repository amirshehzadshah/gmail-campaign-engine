import { NextRequest, NextResponse } from "next/server";
import clientPromise from "@/lib/mongodb";

export async function GET() {
  try {
    const client = await clientPromise;
    const db = client.db("mailio_db"); // uses DB from URI
    const templates = await db
      .collection("templates")
      .find({})
      .sort({ createdAt: -1 })
      .toArray();
    console.log("🕵️‍♂️ > GET > templates:", templates);

    return NextResponse.json(templates);
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const { name, subject, body } = await req.json();

    if (!name || !subject || !body) {
      return NextResponse.json(
        { error: "All fields are required" },
        { status: 400 }
      );
    }

    const client = await clientPromise;
    const db = client.db("mailio_db");

    const newTemplate = {
      name,
      subject,
      body,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    const result = await db
      .collection("templates")
      .insertOne(newTemplate);

    return NextResponse.json({
      ...newTemplate,
      _id: result.insertedId,
    });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    );
  }
}