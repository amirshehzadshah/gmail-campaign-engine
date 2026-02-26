import { NextResponse } from "next/server";

export async function GET() {
  const response = NextResponse.redirect(
    "http://localhost:3000/login"
  );

  response.cookies.set("access_token", "", { maxAge: 0 });
  response.cookies.set("refresh_token", "", { maxAge: 0 });

  return response;
}
