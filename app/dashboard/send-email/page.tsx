"use client";

import { useState } from "react";

export default function SendEmailPage() {
  const [to, setTo] = useState("");
  const [subject, setSubject] = useState("");
  const [body, setBody] = useState("");
  const [response, setResponse] = useState("");

  const sendEmail = async () => {
    const res = await fetch("/api/send-email", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ to, subject, body }),
    });

    const data = await res.json();
    setResponse(data.message || data.error);
  };

  return (
    <div>
      <h1>Send Email</h1>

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
