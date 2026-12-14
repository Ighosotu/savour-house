import { NextRequest, NextResponse } from "next/server";
import { getSupabaseServer, isSupabaseConfigured } from "@/lib/supabase-server";

/**
 * Contact form submission endpoint.
 *
 * Same pattern as /api/reservations:
 * - Server-side validation
 * - Real Supabase insert when configured
 * - Mock acknowledgement when not configured
 */

interface ContactPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function validate(payload: ContactPayload): Record<string, string> {
  const errors: Record<string, string> = {};

  if (!payload.name || payload.name.trim().length < 2) {
    errors.name = "Name is required.";
  }
  if (!payload.email || !isValidEmail(payload.email)) {
    errors.email = "Valid email is required.";
  }
  if (!payload.subject || payload.subject.trim().length < 3) {
    errors.subject = "Subject is required.";
  }
  if (!payload.message || payload.message.trim().length < 10) {
    errors.message = "Message must be at least 10 characters.";
  }
  if (payload.message && payload.message.length > 5000) {
    errors.message = "Message must be under 5000 characters.";
  }

  return errors;
}

export async function POST(request: NextRequest) {
  try {
    const payload = (await request.json()) as ContactPayload;

    const errors = validate(payload);
    if (Object.keys(errors).length > 0) {
      return NextResponse.json(
        { error: "Validation failed.", details: errors },
        { status: 400 }
      );
    }

    await new Promise((r) => setTimeout(r, 400));

    const supabase = getSupabaseServer();

    if (!supabase) {
      console.log("[mock] Contact message received (Supabase not configured):", {
        ...payload,
        receivedAt: new Date().toISOString(),
      });
      return NextResponse.json({
        success: true,
        message: "Message received (portfolio demo — mock mode).",
        mode: "mock",
      });
    }

    const { error: insertError } = await supabase.from("contact_messages").insert({
      name: payload.name.trim(),
      email: payload.email.trim().toLowerCase(),
      subject: payload.subject.trim(),
      message: payload.message.trim(),
    });

    if (insertError) {
      console.error("[api/contact] Supabase insert error:", insertError);
      return NextResponse.json(
        { error: "Could not save your message. Please try again." },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Message received and saved to database.",
      mode: "live",
    });
  } catch (err) {
    console.error("[api/contact] Error:", err);
    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}

export function GET() {
  return NextResponse.json(
    {
      error: "Method not allowed. Use POST to submit a message.",
      supabaseConfigured: isSupabaseConfigured(),
    },
    { status: 405 }
  );
}
