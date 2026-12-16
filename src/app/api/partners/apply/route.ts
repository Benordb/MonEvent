import { NextResponse } from "next/server";
import { Resend } from "resend";

export const runtime = "nodejs";

const NOTIFY_EMAIL = "lkhambattumur@gmail.com";

type ApplyPayload = {
  companyName: string;
  phone: string;
  category: string;
  portfolio?: string;
  summary?: string;
};

function isValidPayload(value: unknown): value is ApplyPayload {
  if (!value || typeof value !== "object") return false;
  const record = value as Record<string, unknown>;
  return (
    typeof record.companyName === "string" &&
    record.companyName.trim().length > 0 &&
    typeof record.phone === "string" &&
    record.phone.trim().length > 0 &&
    typeof record.category === "string" &&
    record.category.trim().length > 0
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
      { error: "Компани/нэр, утас, үйлчилгээний төрөл заавал шаардлагатай." },
      { status: 400 },
    );
  }

  const { companyName, phone, category, portfolio, summary } = body;

  const resend = new Resend(apiKey);

  try {
    const { error } = await resend.emails.send({
      from: "Mon event Vendor Хүсэлт <onboarding@resend.dev>",
      to: NOTIFY_EMAIL,
      subject: `Шинэ vendor хүсэлт: ${companyName}`,
      html: `
        <h2>Шинэ vendor бүртгэлийн хүсэлт</h2>
        <p><strong>Компани / нэр:</strong> ${escapeHtml(companyName)}</p>
        <p><strong>Утасны дугаар:</strong> ${escapeHtml(phone)}</p>
        <p><strong>Үйлчилгээний төрөл:</strong> ${escapeHtml(category)}</p>
        ${portfolio ? `<p><strong>Портфолио:</strong> ${escapeHtml(portfolio)}</p>` : ""}
        ${summary ? `<p><strong>Товч танилцуулга:</strong><br />${escapeHtml(summary)}</p>` : ""}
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
    console.error("Unexpected error sending vendor application email:", err);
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
