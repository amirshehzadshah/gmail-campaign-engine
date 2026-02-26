// import { NextRequest, NextResponse } from "next/server";
// import { getOAuthClient } from "@/lib/google";

// let tokens: any = null;

// export async function GET(req: NextRequest) {
//   const code = req.nextUrl.searchParams.get("code");
//   const oAuth2Client = getOAuthClient();

//   if (!code) {
//     return NextResponse.json({ error: "No code provided" });
//   }

//   const { tokens: newTokens } = await oAuth2Client.getToken(code);
//   tokens = newTokens;
//   oAuth2Client.setCredentials(tokens);

//   return NextResponse.redirect("http://localhost:3000");
// }

// export { tokens };



// import { NextRequest, NextResponse } from "next/server";
// import { getOAuthClient } from "@/lib/google";

// export async function GET(req: NextRequest) {
//   const code = req.nextUrl.searchParams.get("code");
//   const oAuth2Client = getOAuthClient();

//   if (!code) {
//     return NextResponse.json({ error: "No code provided" });
//   }

//   const { tokens } = await oAuth2Client.getToken(code);

//   const response = NextResponse.redirect("http://localhost:3000");

//   // Store tokens in cookies
//   response.cookies.set("access_token", tokens.access_token || "");
//   response.cookies.set("refresh_token", tokens.refresh_token || "");

//   return response;
// }



import { NextRequest, NextResponse } from "next/server";
import { getOAuthClient } from "@/lib/google";

export async function GET(req: NextRequest) {
  const code = req.nextUrl.searchParams.get("code");
  const oAuth2Client = getOAuthClient();

  if (!code) {
    return NextResponse.json({ error: "No code provided" });
  }

  const { tokens } = await oAuth2Client.getToken(code);

  const response = NextResponse.redirect(
    "http://localhost:3000/dashboard"
  );

  response.cookies.set("access_token", tokens.access_token || "", {
    httpOnly: true,
  });

  response.cookies.set("refresh_token", tokens.refresh_token || "", {
    httpOnly: true,
  });

  return response;
}
