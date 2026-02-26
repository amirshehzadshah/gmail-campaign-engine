"use client";

import { useEffect, useState } from "react";

export default function TemplatesPage() {
  const [templates, setTemplates] = useState<any[]>([]);
  console.log("🕵️‍♂️ > TemplatesPage > templates:", templates);
  const [name, setName] = useState("");
  const [subject, setSubject] = useState("");
  const [body, setBody] = useState("");

  const fetchTemplates = async () => {
    const res = await fetch("/api/templates");
    const data = await res.json();
    setTemplates(data);
  };

  const createTemplate = async () => {
    await fetch("/api/templates", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, subject, body }),
    });

    setName("");
    setSubject("");
    setBody("");
    fetchTemplates();
  };

  useEffect(() => {
    fetchTemplates();
  }, []);

  return (
    <div>
      <h1>Email Templates</h1>

      <h3>Create Template</h3>

      <input
        placeholder="Template Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <br />

      <input
        placeholder="Subject"
        value={subject}
        onChange={(e) => setSubject(e.target.value)}
      />
      <br />

      <textarea
        placeholder="Body"
        value={body}
        onChange={(e) => setBody(e.target.value)}
      />
      <br />

      <button onClick={createTemplate}>Save Template</button>

      <hr />

      <h3>Saved Templates</h3>

      {templates.map((t) => (
        <div key={t._id} style={{ marginBottom: 10 }}>
          <strong>{t.name}</strong>
          <p>{t.subject}</p>
        </div>
      ))}
    </div>
  );
}