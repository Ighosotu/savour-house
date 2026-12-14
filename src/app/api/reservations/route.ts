import { NextRequest, NextResponse } from "next/server";
import { getSupabaseServer, isSupabaseConfigured } from "@/lib/supabase-server";

/**
 * Reservation submission endpoint.
 *
 * - Validates the payload server-side (defence in depth).
 * - If Supabase is configured, inserts into the `reservations` table
 *   using the service role key (RLS still blocks public reads, but the
 *   service role bypasses RLS for the insert).
 * - If Supabase is NOT configured, falls back to mock mode: logs the
 *   submission to the server console and returns a synthetic reference.
 *
 * Either way, returns a JSON response with a reference number that the
 * client can show to the user.
 */

interface ReservationPayload {
  fullName: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  guests: string;
  specialRequests?: string;
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function validate(payload: ReservationPayload): Record<string, string> {
  const errors: Record<string, string> = {};

  if (!payload.fullName || payload.fullName.trim().length < 2) {
    errors.fullName = "Name is required.";
  }
  if (!payload.email || !isValidEmail(payload.email)) {
    errors.email = "Valid email is required.";
  }
  if (!payload.phone || payload.phone.replace(/[\s\-()+]/g, "").length < 7) {
    errors.phone = "Valid phone is required.";
  }

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const submittedDate = new Date(payload.date);
  submittedDate.setHours(0, 0, 0, 0);

  if (!payload.date) {
    errors.date = "Date is required.";
  } else if (isNaN(submittedDate.getTime())) {
    errors.date = "Invalid date.";
  } else if (submittedDate < today) {
    errors.date = "Date cannot be in the past.";
  }

  if (!payload.time) {
    errors.time = "Time is required.";
  }

  const guests = parseInt(payload.guests, 10);
  if (!payload.guests || isNaN(guests) || guests < 1 || guests > 12) {
    errors.guests = "Guests must be between 1 and 12.";
  }

  if (payload.specialRequests && payload.specialRequests.length > 2000) {
    errors.specialRequests = "Special requests must be under 2000 characters.";
  }

  return errors;
}

function generateReference(): string {
  const now = new Date();
  const ymd = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, "0")}${String(now.getDate()).padStart(2, "0")}`;
  const rand = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `SH-${ymd}-${rand}`;
}

export async function POST(request: NextRequest) {
  try {
    const payload = (await request.json()) as ReservationPayload;

    // Server-side validation
    const errors = validate(payload);
    if (Object.keys(errors).length > 0) {
      return NextResponse.json(
        { error: "Validation failed.", details: errors },
        { status: 400 }
      );
    }

    // Small artificial latency for realistic UX
    await new Promise((r) => setTimeout(r, 400));

    const supabase = getSupabaseServer();
    const reference = generateReference();

    if (!supabase) {
      // ---- Mock mode (no Supabase configured) ----
      console.log("[mock] Reservation received (Supabase not configured):", {
        ...payload,
        reference,
        receivedAt: new Date().toISOString(),
      });
      return NextResponse.json({
        success: true,
        reference,
        message: "Reservation request received (portfolio demo — mock mode).",
        mode: "mock",
      });
    }

    // ---- Real Supabase insert ----
    // Map form payload → DB row. The DB defaults `status` to 'pending' and
    // `created_at` to NOW(); we only set what the form provided.
    const { error: insertError } = await supabase.from("reservations").insert({
      customer_name: payload.fullName.trim(),
      email: payload.email.trim().toLowerCase(),
      phone: payload.phone.trim(),
      reservation_date: payload.date,
      reservation_time: payload.time,
      guest_count: parseInt(payload.guests, 10),
      special_requests: payload.specialRequests?.trim() || null,
      // status defaults to 'pending' from the schema
    });

    if (insertError) {
      console.error("[api/reservations] Supabase insert error:", insertError);
      return NextResponse.json(
        { error: "Could not save your reservation. Please try again." },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      reference,
      message: "Reservation request received and saved to database.",
      mode: "live",
    });
  } catch (err) {
    console.error("[api/reservations] Error:", err);
    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}

export function GET() {
  return NextResponse.json(
    {
      error: "Method not allowed. Use POST to submit a reservation.",
      supabaseConfigured: isSupabaseConfigured(),
    },
    { status: 405 }
  );
}
