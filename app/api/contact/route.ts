import { createClient } from "@supabase/supabase-js";

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const SUPABASE_ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, message, phone, project_type, budget, location } = body;

    if (!name || !email || !message) {
      return Response.json({ error: "Missing required fields" }, { status: 400 });
    }

    const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

    const { error } = await supabase.from("contact_inquiries").insert({
      name,
      email,
      message,
      phone,
      project_type,
      budget,
      location,
    });

    if (error) {
      console.error("Supabase error:", error);
      return Response.json({ error: "Failed to submit inquiry" }, { status: 500 });
    }

    return Response.json({ success: true });
  } catch (err) {
    console.error("API error:", err);
    return Response.json({ error: "Invalid request" }, { status: 400 });
  }
}
