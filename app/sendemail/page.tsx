"use client";

import { useState } from "react";

export default function SendEmail() {
  const [to, setTo] = useState("");
  const [subject, setSubject] = useState("");
  const [body, setBody] = useState("");
  const [response, setResponse] = useState("");

//   const sendDummy = async () => {
//     const res = await fetch("/api/send-dummy", { method: "POST" });
//     const data = await res.json();
//     setResponse(data.message);
//   };

const sendDummy = async () => {
  try {
    const res = await fetch("/api/send-dummy", { method: "POST" });

    const data = await res.json();
    setResponse(data.message || data.error);
  } catch (err) {
    setResponse("Something went wrong");
  }
};

  const sendEmail = async () => {
    const res = await fetch("/api/send-email", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ to, subject, body }),
    });

    const data = await res.json();
    setResponse(data.message);
  };

  return (
    <div style={{ padding: 40 }}>
      <h1>Gmail API - Next.js Project</h1>

      <button onClick={() => (window.location.href = "/api/auth/login")}>
        Login with Google
      </button>

      <br /><br />

      <button onClick={sendDummy}>Send Dummy Email</button>

      <h3>Send Custom Email</h3>

      <input
        type="email"
        placeholder="Receiver Email"
        value={to}
        onChange={(e) => setTo(e.target.value)}
      />
      <br />

      <input
        type="text"
        placeholder="Subject"
        value={subject}
        onChange={(e) => setSubject(e.target.value)}
      />
      <br />

      <textarea
        placeholder="Message"
        value={body}
        onChange={(e) => setBody(e.target.value)}
      />
      <br />

      <button onClick={sendEmail}>Send Email</button>

      <p>{response}</p>
    </div>
  );
}
