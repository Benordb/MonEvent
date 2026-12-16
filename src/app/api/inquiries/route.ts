import { NextResponse } from "next/server";
import { Resend } from "resend";

export const runtime = "nodejs";

const NOTIFY_EMAIL = "lkhambattumur@gmail.com";

const FIELD_LABELS: Record<string, string> = {
  eventType: "Event төрөл",
  timeframe: "Хугацаа",
  guestCount: "Зочдын тоо",
  venueStatus: "Байршлын төлөв",
  services: "Хүсч буй үйлчилгээ",
  budget: "Төсөв",
};

type InquiryPayload = {
  answers: Record<string, string | string[]>;
  phone: string;
};

function isValidPayload(value: unknown): value is InquiryPayload {
  if (!value || typeof value !== "object") return false;
  const record = value as Record<string, unknown>;
  if (typeof record.phone !== "string" || record.phone.trim().length === 0) {
    return false;
  }
  if (!record.answers || typeof record.answers !== "object") return false;

  return Object.values(record.answers as Record<string, unknown>).every(
    (entry) =>
      typeof entry === "string" ||
      (Array.isArray(entry) && entry.every((item) => typeof item === "string")),
  );
}

export async function POST(request: Request) {
  const apiKey = process.env.RESEND_API_KEY;

  if (!apiKey) {
    console.error("RESEND_API_KEY is not set");
    return NextResponse.json(
      { error: "Email service is not configured." },
      { status: 500 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  if (!isValidPayload(body)) {
    return NextResponse.json(
      { error: "Мэдээлэл дутуу байна." },
      { status: 400 },
    );
  }

  const { answers, phone } = body;

  const rows = Object.entries(answers)
    .map(([key, value]) => {
      const label = FIELD_LABELS[key] ?? key;
      const text = Array.isArray(value) ? value.join(", ") : value;
      return `<p><strong>${escapeHtml(label)}:</strong> ${escapeHtml(text)}</p>`;
    })
    .join("\n");

  const resend = new Resend(apiKey);

  try {
    const { error } = await resend.emails.send({
      from: "Mon event Зөвлөгөө хүсэлт <onboarding@resend.dev>",
      to: NOTIFY_EMAIL,
      subject: "Шинэ зөвлөгөөний хүсэлт",
      html: `
        <h2>Шинэ зөвлөгөөний хүсэлт</h2>
        ${rows}
        <p><strong>Утасны дугаар:</strong> ${escapeHtml(phone)}</p>
      `,
    });

    if (error) {
      console.error("Resend error:", error);
      return NextResponse.json(
        { error: "Имэйл илгээхэд алдаа гарлаа. Дахин оролдоно уу." },
        { status: 502 },
      );
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Unexpected error sending inquiry email:", err);
    return NextResponse.json(
      { error: "Имэйл илгээхэд алдаа гарлаа. Дахин оролдоно уу." },
      { status: 500 },
    );
  }
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
