import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

function App() {
  const [to, setTo] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [alertMsg, setAlertMsg] = useState("");
  const [alertType, setAlertType] = useState("success");

  const sendWithReply = async () => {
    try {
      const res = await fetch("http://localhost:5001/api/email/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          to: to.split(","),
          subject,
          message,
        }),
      });
      const data = await res.json();

      if (res.ok) {
        setAlertType("success");
        setAlertMsg("Reply Email Sent Successfully!");
      } else {
        setAlertType("danger");
        setAlertMsg(data.error || "Failed to send Reply Email");
      }
    } catch (err) {
      setAlertType("danger");
      setAlertMsg("Server error while sending email");
    }
  };

  const sendNoReply = async () => {
    try {
      const res = await fetch("http://localhost:5001/api/email/sendnoreply", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          to: to.split(","),
          subject,
          message,
        }),
      });

      const data = await res.json();

      if (res.ok) {
        setAlertType("success");
        setAlertMsg("No-Reply Email Sent Successfully!");
      } else {
        setAlertType("danger");
        setAlertMsg(data.error || "Failed to send No-Reply Email");
      }
    } catch (err) {
      setAlertType("danger");
      setAlertMsg("Server error while sending email");
    }
  };

  return (
    <div
      className="min-vh-100 d-flex align-items-center justify-content-center"
      style={{
        background: "linear-gradient(135deg, #667eea, #764ba2)",
      }}
    >
      <div className="container" style={{ maxWidth: "620px" }}>
        <h2 className="text-center text-white mb-4 fw-bold">
          ✉️ Email Sender Panel
        </h2>

        {alertMsg && (
          <div className={`alert alert-${alertType} shadow`} role="alert">
            {alertMsg}
          </div>
        )}

        <div
          className="card p-4 shadow-lg border-0"
          style={{
            borderRadius: "18px",
            background: "rgba(255,255,255,0.95)",
          }}
        >
          <div className="mb-3">
            <label className="fw-semibold">Email (comma separated)</label>
            <input
              type="text"
              className="form-control"
              placeholder="test@gmail.com, user@yahoo.com"
              value={to}
              onChange={(e) => setTo(e.target.value)}
            />
          </div>

          <div className="mb-3">
            <label className="fw-semibold">Subject</label>
            <input
              type="text"
              className="form-control"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
            />
          </div>

          <div className="mb-3">
            <label className="fw-semibold">Message</label>
            <textarea
              className="form-control"
              rows="4"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            ></textarea>
          </div>

          <div className="d-flex gap-3 mt-3">
            <button
              className="btn w-50 text-white"
              style={{
                background: "linear-gradient(135deg, #43cea2, #185a9d)",
              }}
              onClick={sendWithReply}
            >
              Send With Reply
            </button>

            <button
              className="btn w-50 text-white"
              style={{
                background: "linear-gradient(135deg, #ff512f, #dd2476)",
              }}
              onClick={sendNoReply}
            >
              Send No‑Reply
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
export default App;