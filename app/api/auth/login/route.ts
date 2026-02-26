import { NextResponse } from "next/server";
import { getOAuthClient } from "@/lib/google";

export async function GET() {
  const oAuth2Client = getOAuthClient();

  // const url = oAuth2Client.generateAuthUrl({
  //   access_type: "offline",
  //   scope: ["https://www.googleapis.com/auth/gmail.send"],
  // });


const url = oAuth2Client.generateAuthUrl({
  access_type: "offline",
  prompt: "consent",
  scope: ["https://www.googleapis.com/auth/gmail.send"],
});

  return NextResponse.redirect(url);
}
