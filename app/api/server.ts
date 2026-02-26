// const express = require("express");
// const { google } = require("googleapis");
// const open = require("open");

// const app = express();
// app.use(express.json());

// const CLIENT_ID = "YOUR_CLIENT_ID";
// const CLIENT_SECRET = "YOUR_CLIENT_SECRET";
// const REDIRECT_URI = "http://localhost:3000/oauth2callback";

// const oAuth2Client = new google.auth.OAuth2(
//   CLIENT_ID,
//   CLIENT_SECRET,
//   REDIRECT_URI
// );

// const SCOPES = ["https://www.googleapis.com/auth/gmail.send"];

// // Step 1: Authorize
// app.get("/", (req, res) => {
//   const url = oAuth2Client.generateAuthUrl({
//     access_type: "offline",
//     scope: SCOPES,
//   });

//   open(url);
//   res.send("Authorization started. Check browser.");
// });

// // Step 2: OAuth Callback
// app.get("/oauth2callback", async (req, res) => {
//   const code = req.query.code;
//   const { tokens } = await oAuth2Client.getToken(code);
//   oAuth2Client.setCredentials(tokens);

//   res.send("Authorization successful! Now you can send email.");
// });

// // Step 3: Send Dummy Email
// app.get("/send-dummy", async (req, res) => {
//   const gmail = google.gmail({ version: "v1", auth: oAuth2Client });

//   const message = [
//     "To: receiver@gmail.com",
//     "Subject: Dummy Subject",
//     "",
//     "This is dummy email body from Gmail API project",
//   ].join("\n");

//   const encodedMessage = Buffer.from(message)
//     .toString("base64")
//     .replace(/\+/g, "-")
//     .replace(/\//g, "_")
//     .replace(/=+$/, "");

//   await gmail.users.messages.send({
//     userId: "me",
//     requestBody: {
//       raw: encodedMessage,
//     },
//   });

//   res.send("Dummy Email Sent!");
// });

// app.listen(3000, () => {
//   console.log("Server running at http://localhost:3000");
// });
