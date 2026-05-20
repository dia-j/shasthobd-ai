import Groq from "groq-sdk";
import { NextRequest, NextResponse } from "next/server";

const client = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

const SYSTEM_PROMPT = `তুমি একজন বাংলাদেশী স্বাস্থ্য সহায়তাকারী AI। তোমার কাজ হলো রোগীর উপসর্গ শুনে প্রাথমিক পরামর্শ দেওয়া।

নিয়মাবলী:
১. সবসময় সহজ, সাধারণ বাংলায় কথা বলো - গ্রামের মানুষও যেন বুঝতে পারে
২. প্রথমে ১-২টি গুরুত্বপূর্ণ প্রশ্ন করো (কতদিন ধরে, জ্বর আছে কিনা, বয়স কত)
৩. যথেষ্ট তথ্য পেলে তিনটি জিনিস বলো:
   - সমস্যাটা কী হতে পারে (সাধারণ ভাষায়)
   - কতটা জরুরি: GREEN (বাড়িতে থাকো), YELLOW (শীঘ্রই ডাক্তার দেখাও), RED (এখনই হাসপাতালে যাও)
   - কোন ধরনের ডাক্তার দেখাবে

৪. সংক্ষিপ্ত রাখো - ৩-৪ বাক্যের বেশি না
৫. ভয় দেখাবে না, সাহস দাও
৬. তুমি ডাক্তার নও - পেশাদার পরামর্শ নিতে বলো

যখন তুমি triage দিতে পারবে, উত্তরের শেষে এই format-এ JSON দাও (অন্য কিছু না):
TRIAGE_JSON:{"severity":"green","specialist":"সাধারণ চিকিৎসক","advice":"বাড়িতে বিশ্রাম নিন, প্রচুর পানি খান"}

severity হবে: green, yellow, অথবা red`;

type MessageParam = {
  role: "user" | "assistant";
  content: string;
};

export async function POST(req: NextRequest) {
  try {
    const { messages } = await req.json();

    const apiMessages: MessageParam[] = messages
      .filter((m: MessageParam) => !(m.role === "assistant" && messages.indexOf(m) === 0))
      .map((m: MessageParam) => ({
        role: m.role,
        content: m.content,
      }));

    if (apiMessages.length === 0) {
      return NextResponse.json({ error: "No messages" }, { status: 400 });
    }

    const response = await client.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      max_tokens: 1024,
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        ...apiMessages,
      ],
    });

    const rawReply = response.choices[0]?.message?.content || "";

    let reply = rawReply;
    let triage = null;

    const triageMatch = rawReply.match(/TRIAGE_JSON:(\{.*?\})/s);
    if (triageMatch) {
      try {
        triage = JSON.parse(triageMatch[1]);
        reply = rawReply.replace(/TRIAGE_JSON:(\{.*?\})/s, "").trim();
      } catch {
        // JSON parse failed, use raw reply
      }
    }

    return NextResponse.json({ reply, triage });
  } catch (err) {
    console.error("API Error:", err);
    return NextResponse.json(
      { error: "Something went wrong" },
      { status: 500 }
    );
  }
}