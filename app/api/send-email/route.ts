import { NextRequest, NextResponse } from "next/server";
import { google } from "googleapis";
import { getOAuthClient } from "@/lib/google";

export async function POST(req: NextRequest) {
  // const { to, subject, body } = await req.json();

  // const oAuth2Client = getOAuthClient();
  // const gmail = google.gmail({ version: "v1", auth: oAuth2Client });

  // const message = [
  //   `To: ${to}`,
  //   `Subject: ${subject}`,
  //   "",
  //   body,
  // ].join("\n");

  // const encodedMessage = Buffer.from(message)
  //   .toString("base64")
  //   .replace(/\+/g, "-")
  //   .replace(/\//g, "_")
  //   .replace(/=+$/, "");

  // await gmail.users.messages.send({
  //   userId: "me",
  //   requestBody: { raw: encodedMessage },
  // });

  // return NextResponse.json({ message: "Email sent successfully!" });

  try {
    const { to, subject, body } = await req.json();
    const accessToken = req.cookies.get("access_token")?.value;
    const refreshToken = req.cookies.get("refresh_token")?.value;

    if (!accessToken) {
      return NextResponse.json(
        { error: "User not authenticated" },
        { status: 401 }
      );
    }

    const oAuth2Client = getOAuthClient();
    oAuth2Client.setCredentials({
      access_token: accessToken,
      refresh_token: refreshToken,
    });

    const gmail = google.gmail({ version: "v1", auth: oAuth2Client });

    const message = [
    `To: ${to}`,
    `Subject: ${subject}`,
    "",
    body,
  ].join("\n");

    const encodedMessage = Buffer.from(message)
      .toString("base64")
      .replace(/\+/g, "-")
      .replace(/\//g, "_")
      .replace(/=+$/, "");

    await gmail.users.messages.send({
      userId: "me",
      requestBody: { raw: encodedMessage },
    });

    return NextResponse.json({ message: "Dummy email sent!" });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    );
  }
}


