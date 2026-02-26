// import { NextRequest, NextResponse } from "next/server";
// import { google } from "googleapis";
// import clientPromise from "@/lib/mongodb";
// import { getOAuthClient } from "@/lib/google";
// import { ObjectId } from "mongodb";

// export async function POST(req: NextRequest) {
//   try {
//     const body = await req.json();
//     const { emails, templateIds } = body;

//     // ✅ Validate input
//     if (!Array.isArray(emails) || emails.length === 0) {
//       return NextResponse.json(
//         { error: "Emails array is required" },
//         { status: 400 }
//       );
//     }

//     if (!Array.isArray(templateIds) || templateIds.length === 0) {
//       return NextResponse.json(
//         { error: "Template IDs array is required" },
//         { status: 400 }
//       );
//     }

//     const accessToken = req.cookies.get("access_token")?.value;
//     const refreshToken = req.cookies.get("refresh_token")?.value;

//     if (!accessToken) {
//       return NextResponse.json(
//         { error: "User not authenticated" },
//         { status: 401 }
//       );
//     }

//     const client = await clientPromise;
//     const db = client.db('mailio_db');

//     // ✅ Convert and validate ObjectIds safely
//     const validObjectIds = templateIds
//       .filter((id: string) => ObjectId.isValid(id))
//       .map((id: string) => new ObjectId(id));
//     console.log("🕵️‍♂️ > POST > validObjectIds:", validObjectIds);

//     if (validObjectIds.length === 0) {
//       return NextResponse.json(
//         { error: "No valid template IDs provided" },
//         { status: 400 }
//       );
//     }

//     console.log(db.databaseName);

//     // ✅ Fetch selected templates
//     const templates = await db
//       .collection("templates")
//       .find({
//         _id: { $in: validObjectIds },
//       })
//       .toArray();
//     console.log("🕵️‍♂️ > POST > templates:", templates);

//     if (!templates.length) {
//       return NextResponse.json(
//         { error: "No templates found matching provided IDs" },
//         { status: 404 }
//       );
//     }

//     // ✅ Setup Gmail client
//     const oAuth2Client = getOAuthClient();
//     oAuth2Client.setCredentials({
//       access_token: accessToken,
//       refresh_token: refreshToken,
//     });

//     const gmail = google.gmail({ version: "v1", auth: oAuth2Client });

//     let successCount = 0;
//     const failedEmails: string[] = [];

//     for (const email of emails) {
//       // 🎲 Pick one random template
//       const randomTemplate =
//         templates[Math.floor(Math.random() * templates.length)];
//       console.log("🕵️‍♂️ > POST > randomTemplate:", randomTemplate);

//       try {
//         const message = [
//           `To: ${email}`,
//           `Subject: ${randomTemplate.subject}`,
//           'Content-Type: text/plain; charset="UTF-8"',
//           "",
//           randomTemplate.body,
//         ].join("\n");

//         const encodedMessage = Buffer.from(message)
//           .toString("base64")
//           .replace(/\+/g, "-")
//           .replace(/\//g, "_")
//           .replace(/=+$/, "");

//         await gmail.users.messages.send({
//           userId: "me",
//           requestBody: { raw: encodedMessage },
//         });

//         successCount++;

//         // small delay to avoid Gmail rate limits
//         await new Promise((resolve) => setTimeout(resolve, 500));

//       } catch (error) {
//         console.error("Failed to send to:", email, error);
//         failedEmails.push(email);
//       }
//     }

//     return NextResponse.json({
//       message: "Campaign completed",
//       successCount,
//       failedEmails,
//     });
//   } catch (error: any) {
//     console.error("Campaign error:", error);

//     return NextResponse.json(
//       { error: error.message || "Internal server error" },
//       { status: 500 }
//     );
//   }
// }



import { NextRequest, NextResponse } from "next/server";
import { google } from "googleapis";
import clientPromise from "@/lib/mongodb";
import { getOAuthClient } from "@/lib/google";
import { ObjectId } from "mongodb";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { emails, templateIds, delayType, minDelay, maxDelay } = body;

    if (!Array.isArray(emails) || emails.length === 0) {
      return NextResponse.json(
        { error: "Emails array is required" },
        { status: 400 }
      );
    }

    if (!Array.isArray(templateIds) || templateIds.length === 0) {
      return NextResponse.json(
        { error: "Template IDs array is required" },
        { status: 400 }
      );
    }

    const accessToken = req.cookies.get("access_token")?.value;
    const refreshToken = req.cookies.get("refresh_token")?.value;

    if (!accessToken) {
      return NextResponse.json(
        { error: "User not authenticated" },
        { status: 401 }
      );
    }

    const client = await clientPromise;
    const db = client.db("mailio_db");

    const validObjectIds = templateIds
      .filter((id: string) => ObjectId.isValid(id))
      .map((id: string) => new ObjectId(id));

    if (validObjectIds.length === 0) {
      return NextResponse.json(
        { error: "No valid template IDs provided" },
        { status: 400 }
      );
    }

    const templates = await db
      .collection("templates")
      .find({ _id: { $in: validObjectIds } })
      .toArray();

    if (!templates.length) {
      return NextResponse.json(
        { error: "No templates found" },
        { status: 404 }
      );
    }

    const oAuth2Client = getOAuthClient();
    oAuth2Client.setCredentials({
      access_token: accessToken,
      refresh_token: refreshToken,
    });

    const gmail = google.gmail({ version: "v1", auth: oAuth2Client });

    let successCount = 0;
    const failedEmails: string[] = [];

    // DEFAULT AUTO DELAY
    let minSeconds = 5;
    let maxSeconds = 15;

    if (delayType === "custom") {
      const min = parseInt(minDelay);
      const max = parseInt(maxDelay);

      if (!isNaN(min) && !isNaN(max) && min > 0 && max >= min) {
        minSeconds = min;
        maxSeconds = max;
      }
    }

    function getRandomDelay(min: number, max: number) {
      return Math.floor(Math.random() * (max - min + 1) + min);
    }

    for (const email of emails) {
      const randomTemplate =
        templates[Math.floor(Math.random() * templates.length)];

      try {
        const message = [
          `To: ${email}`,
          `Subject: ${randomTemplate.subject}`,
          'Content-Type: text/plain; charset="UTF-8"',
          "",
          randomTemplate.body,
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

        successCount++;

        const randomSeconds = getRandomDelay(minSeconds, maxSeconds);
        const delayMs = randomSeconds * 1000;

        console.log(`Waiting ${randomSeconds}s before next email...`);

        await new Promise((resolve) => setTimeout(resolve, delayMs));

      } catch (error) {
        console.error("Failed:", email, error);
        failedEmails.push(email);
      }
    }

    return NextResponse.json({
      message: "Campaign completed",
      successCount,
      failedEmails,
    });

  } catch (error: any) {
    console.error("Campaign error:", error);

    return NextResponse.json(
      { error: error.message || "Internal server error" },
      { status: 500 }
    );
  }
}