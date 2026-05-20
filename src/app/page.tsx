"use client";

import { useState, useRef, useEffect } from "react";

type Message = {
  role: "user" | "assistant";
  content: string;
};

type TriageResult = {
  severity: "green" | "yellow" | "red" | null;
  specialist: string;
  advice: string;
} | null;

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [listening, setListening] = useState(false);
  const [triage, setTriage] = useState<TriageResult>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  const recognitionRef = useRef<SpeechRecognition | null>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Initial greeting
  useEffect(() => {
    setMessages([
      {
        role: "assistant",
        content:
          "আসসালামু আলাইকুম! আমি আপনার স্বাস্থ্য সহায়তাকারী। আপনার কী সমস্যা হচ্ছে সেটা আমাকে বলুন। মাইক্রোফোন বোতাম চাপ দিয়ে কথা বলতে পারবেন অথবা টাইপ করতে পারবেন।",
      },
    ]);
  }, []);

  const startListening = () => {
    if (!("webkitSpeechRecognition" in window) && !("SpeechRecognition" in window)) {
      alert("আপনার ব্রাউজার ভয়েস সাপোর্ট করে না। Chrome ব্যবহার করুন।");
      return;
    }

    const SpeechRecognitionAPI =
      (window as Window & { webkitSpeechRecognition?: typeof SpeechRecognition }).webkitSpeechRecognition ||
      window.SpeechRecognition;

    const recognition = new SpeechRecognitionAPI();
    recognition.lang = "bn-BD";
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onstart = () => setListening(true);
    recognition.onend = () => setListening(false);
    recognition.onerror = () => setListening(false);

    recognition.onresult = (event: SpeechRecognitionEvent) => {
      const transcript = event.results[0][0].transcript;
      setInput(transcript);
    };

    recognition.start();
    recognitionRef.current = recognition;
  };

  const stopListening = () => {
    recognitionRef.current?.stop();
    setListening(false);
  };

  const sendMessage = async () => {
    if (!input.trim() || loading) return;

    const userMessage: Message = { role: "user", content: input };
    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: newMessages }),
      });

      const data = await res.json();

      if (data.error) {
        throw new Error(data.error);
      }

      setMessages([...newMessages, { role: "assistant", content: data.reply }]);

      // Parse triage result if present
      if (data.triage) {
        setTriage(data.triage);
      }
    } catch (err) {
      console.error(err);
      setMessages([
        ...newMessages,
        {
          role: "assistant",
          content: "দুঃখিত, একটি সমস্যা হয়েছে। আবার চেষ্টা করুন।",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const severityConfig = {
    green: { bg: "#e8f5e9", border: "#4caf50", text: "#1b5e20", label: "বাড়িতে বিশ্রাম নিন" },
    yellow: { bg: "#fff8e1", border: "#ff9800", text: "#e65100", label: "শীঘ্রই ডাক্তার দেখান" },
    red: { bg: "#ffebee", border: "#f44336", text: "#b71c1c", label: "জরুরি চিকিৎসা প্রয়োজন" },
  };

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", maxWidth: 640, margin: "0 auto", padding: "0 16px" }}>
      {/* Header */}
      <div style={{ padding: "20px 0 12px", borderBottom: "1px solid #e0e0e0" }}>
        <h1 style={{ fontSize: 22, fontWeight: 600, color: "#1a73e8" }}>স্বাস্থ্য AI</h1>
        <p style={{ fontSize: 13, color: "#666", marginTop: 4 }}>Bangla AI Symptom Checker · বাংলায় আপনার সমস্যা বলুন</p>
        <a
        href="/doctors"
        style={{
          display: "inline-block",
          marginTop: 8,
          padding: "6px 14px",
          borderRadius: 20,
          background: "#e8f0fe",
          color: "#1a73e8",
          fontSize: 12,
          fontWeight: 500,
          textDecoration: "none",
        }}
      >
        ডাক্তার খুঁজুন →
      </a>
      </div>

      {/* Triage Result Banner */}
      {triage && triage.severity && (
        <div
          style={{
            margin: "12px 0",
            padding: "14px 16px",
            borderRadius: 10,
            border: `2px solid ${severityConfig[triage.severity].border}`,
            background: severityConfig[triage.severity].bg,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6 }}>
            <div
              style={{
                width: 16,
                height: 16,
                borderRadius: "50%",
                background: severityConfig[triage.severity].border,
                flexShrink: 0,
              }}
            />
            <span style={{ fontWeight: 600, color: severityConfig[triage.severity].text, fontSize: 15 }}>
              {severityConfig[triage.severity].label}
            </span>
          </div>
          {triage.specialist && (
            <p style={{ fontSize: 13, color: "#333", marginBottom: 4 }}>
              বিশেষজ্ঞ: <strong>{triage.specialist}</strong>
            </p>
          )}
          {triage.advice && (
            <p style={{ fontSize: 13, color: "#555" }}>{triage.advice}</p>
          )}
        </div>
      )}

      {/* Messages */}
      <div style={{ flex: 1, overflowY: "auto", padding: "12px 0", display: "flex", flexDirection: "column", gap: 12 }}>
        {messages.map((msg, i) => (
          <div
            key={i}
            style={{
              display: "flex",
              justifyContent: msg.role === "user" ? "flex-end" : "flex-start",
            }}
          >
            <div
              style={{
                maxWidth: "80%",
                padding: "10px 14px",
                borderRadius: msg.role === "user" ? "16px 16px 4px 16px" : "16px 16px 16px 4px",
                background: msg.role === "user" ? "#1a73e8" : "#fff",
                color: msg.role === "user" ? "#fff" : "#1a1a1a",
                border: msg.role === "assistant" ? "1px solid #e0e0e0" : "none",
                fontSize: 15,
                lineHeight: 1.6,
                whiteSpace: "pre-wrap",
              }}
            >
              {msg.content}
            </div>
          </div>
        ))}

        {loading && (
          <div style={{ display: "flex", justifyContent: "flex-start" }}>
            <div
              style={{
                padding: "10px 16px",
                borderRadius: "16px 16px 16px 4px",
                background: "#fff",
                border: "1px solid #e0e0e0",
                color: "#999",
                fontSize: 15,
              }}
            >
              ভাবছি...
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Input Area */}
      <div style={{ padding: "12px 0 24px", borderTop: "1px solid #e0e0e0" }}>
        <div style={{ display: "flex", gap: 8, alignItems: "flex-end" }}>
          {/* Voice Button */}
          <button
            onClick={listening ? stopListening : startListening}
            style={{
              width: 44,
              height: 44,
              borderRadius: "50%",
              border: "none",
              background: listening ? "#f44336" : "#e8f0fe",
              color: listening ? "#fff" : "#1a73e8",
              fontSize: 18,
              cursor: "pointer",
              flexShrink: 0,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              transition: "all 0.2s",
            }}
            title={listening ? "থামান" : "কথা বলুন"}
          >
            {listening ? "⏹" : "🎤"}
          </button>

          {/* Text Input */}
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="এখানে লিখুন অথবা মাইক্রোফোন চাপুন..."
            rows={1}
            style={{
              flex: 1,
              padding: "10px 14px",
              borderRadius: 22,
              border: "1.5px solid #e0e0e0",
              fontSize: 15,
              outline: "none",
              resize: "none",
              fontFamily: "inherit",
              lineHeight: 1.5,
              background: "#fff",
            }}
          />

          {/* Send Button */}
          <button
            onClick={sendMessage}
            disabled={!input.trim() || loading}
            style={{
              width: 44,
              height: 44,
              borderRadius: "50%",
              border: "none",
              background: input.trim() && !loading ? "#1a73e8" : "#e0e0e0",
              color: input.trim() && !loading ? "#fff" : "#999",
              fontSize: 18,
              cursor: input.trim() && !loading ? "pointer" : "default",
              flexShrink: 0,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              transition: "all 0.2s",
            }}
          >
            ➤
          </button>
        </div>

        {listening && (
          <p style={{ textAlign: "center", color: "#f44336", fontSize: 13, marginTop: 8 }}>
            🔴 শুনছি... কথা বলুন
          </p>
        )}
      </div>
    </div>
  );
}