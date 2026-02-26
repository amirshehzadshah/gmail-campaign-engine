// "use client";

// import { useState } from "react";

// export default function BulkSendPage() {
//   const [emails, setEmails] = useState("");
//   const [subject, setSubject] = useState("");
//   const [body, setBody] = useState("");
//   const [response, setResponse] = useState("");

  // const sendBulk = async () => {
  //   const emailArray = emails
  //     .split(",")
  //     .map((e) => e.trim())
  //     .filter((e) => e !== "");

  //   const res = await fetch("/api/send-bulk", {
  //     method: "POST",
  //     headers: { "Content-Type": "application/json" },
  //     body: JSON.stringify({
  //       emails: emailArray,
  //       subject,
  //       body,
  //     }),
  //   });

  //   const data = await res.json();
  //   setResponse(
  //     `Success: ${data.successCount}, Failed: ${data.failedEmails.length}`
  //   );
  // };

//   return (
//     <div>
//       <h1>Bulk Individual Email</h1>

//       <textarea
//         placeholder="Enter emails separated by comma"
//         value={emails}
//         onChange={(e) => setEmails(e.target.value)}
//       />
//       <br />

//       <input
//         type="text"
//         placeholder="Subject"
//         value={subject}
//         onChange={(e) => setSubject(e.target.value)}
//       />
//       <br />

//       <textarea
//         placeholder="Message"
//         value={body}
//         onChange={(e) => setBody(e.target.value)}
//       />
//       <br />

//       <button onClick={sendBulk}>Send Bulk Emails</button>

//       <p>{response}</p>
//     </div>
//   );
// }


// "use client";

// import { useEffect, useState } from "react";

// export default function BulkSendPage() {
//   const [step, setStep] = useState(1);

//   const [templates, setTemplates] = useState<any[]>([]);
//   const [selectedTemplates, setSelectedTemplates] = useState<string[]>([]);

//   const [emails, setEmails] = useState("");
//   const [response, setResponse] = useState("");

//   // Fetch templates
//   useEffect(() => {
//     const fetchTemplates = async () => {
//       const res = await fetch("/api/templates");
//       const data = await res.json();
//       setTemplates(data);
//     };

//     fetchTemplates();
//   }, []);

//   const toggleTemplate = (id: string) => {
//     setSelectedTemplates((prev) =>
//       prev.includes(id)
//         ? prev.filter((t) => t !== id)
//         : [...prev, id]
//     );
//   };

//   const sendBulk = async () => {
//     const emailArray = emails
//       .split(",")
//       .map((e) => e.trim())
//       .filter((e) => e !== "");

//     const res = await fetch("/api/send-bulk", {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({
//         emails: emailArray,
//         templateIds: selectedTemplates,
//       }),
//     });

//     const data = await res.json();

//     setResponse(
//       `Success: ${data.successCount}, Failed: ${data.failedEmails}`
//       // `Success: ${data.successCount}, Failed: ${data.failedEmails.length}`
//     );
//   };

//   // STEP 1 – Select Templates
//   if (step === 1) {
//     return (
//       <div>
//         <h1>Select Templates</h1>

//         {templates.map((t) => (
//           <div key={t._id}>
//             <label>
//               <input
//                 type="checkbox"
//                 checked={selectedTemplates.includes(t._id)}
//                 onChange={() => toggleTemplate(t._id)}
//               />
//               <strong>{t.name}</strong>
//             </label>
//           </div>
//         ))}

//         <br />

//         <button
//           disabled={selectedTemplates.length === 0}
//           onClick={() => setStep(2)}
//         >
//           Next
//         </button>
//       </div>
//     );
//   }

//   // STEP 2 – Enter Emails
//   return (
//     <div>
//       <h1>Enter Emails</h1>

//       <textarea
//         placeholder="Enter emails separated by comma"
//         value={emails}
//         onChange={(e) => setEmails(e.target.value)}
//       />
//       <br />

//       <button onClick={sendBulk}>Launch Campaign</button>

//       <br />
//       <br />

//       <button onClick={() => setStep(1)}>Back</button>

//       <p>{response}</p>
//     </div>
//   );
// }


"use client";

import { useEffect, useState } from "react";

export default function BulkSendPage() {
  const [step, setStep] = useState(1);

  const [templates, setTemplates] = useState<any[]>([]);
  const [selectedTemplates, setSelectedTemplates] = useState<string[]>([]);

  const [emails, setEmails] = useState("");
  const [response, setResponse] = useState("");

  // NEW STATES FOR DELAY
  const [delayType, setDelayType] = useState<"auto" | "custom">("auto");
  const [minDelay, setMinDelay] = useState("");
  const [maxDelay, setMaxDelay] = useState("");

  // Fetch templates
  useEffect(() => {
    const fetchTemplates = async () => {
      const res = await fetch("/api/templates");
      const data = await res.json();
      setTemplates(data);
    };

    fetchTemplates();
  }, []);

  const toggleTemplate = (id: string) => {
    setSelectedTemplates((prev) =>
      prev.includes(id)
        ? prev.filter((t) => t !== id)
        : [...prev, id]
    );
  };

  const sendBulk = async () => {
    const emailArray = emails
      .split(",")
      .map((e) => e.trim())
      .filter((e) => e !== "");

    const res = await fetch("/api/send-bulk", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        emails: emailArray,
        templateIds: selectedTemplates,
        delayType,
        minDelay,
        maxDelay,
      }),
    });

    const data = await res.json();

    setResponse(
      `Success: ${data.successCount}, Failed: ${data.failedEmails.length}`
    );
  };

  // STEP 1 – Select Templates
  if (step === 1) {
    return (
      <div>
        <h1>Select Templates</h1>

        {templates.map((t) => (
          <div key={t._id}>
            <label>
              <input
                type="checkbox"
                checked={selectedTemplates.includes(t._id)}
                onChange={() => toggleTemplate(t._id)}
              />
              <strong>{t.name}</strong>
            </label>
          </div>
        ))}

        <br />

        <button
          disabled={selectedTemplates.length === 0}
          onClick={() => setStep(2)}
        >
          Next
        </button>
      </div>
    );
  }

  // STEP 2 – Enter Emails
  if (step === 2) {
    return (
      <div>
        <h1>Enter Emails</h1>

        <textarea
          placeholder="Enter emails separated by comma"
          value={emails}
          onChange={(e) => setEmails(e.target.value)}
        />
        <br />

        <button
          disabled={!emails.trim()}
          onClick={() => setStep(3)}
        >
          Next
        </button>

        <br /><br />

        <button onClick={() => setStep(1)}>Back</button>
      </div>
    );
  }

  // STEP 3 – Delay Settings
  return (
    <div>
      <h1>Delay Settings</h1>

      <label>
        <input
          type="radio"
          value="auto"
          checked={delayType === "auto"}
          onChange={() => setDelayType("auto")}
        />
        Auto Time Delay (5–15 sec)
      </label>

      <br />

      <label>
        <input
          type="radio"
          value="custom"
          checked={delayType === "custom"}
          onChange={() => setDelayType("custom")}
        />
        Custom Time Delay
      </label>

      <br /><br />

      {delayType === "custom" && (
        <div>
          <input
            type="number"
            placeholder="Min delay (seconds)"
            value={minDelay}
            onChange={(e) => setMinDelay(e.target.value)}
          />
          <br />
          <input
            type="number"
            placeholder="Max delay (seconds)"
            value={maxDelay}
            onChange={(e) => setMaxDelay(e.target.value)}
          />
        </div>
      )}

      <br />

      <button onClick={sendBulk}>
        Launch Campaign
      </button>

      <br /><br />

      <button onClick={() => setStep(2)}>Back</button>

      <p>{response}</p>
    </div>
  );
}