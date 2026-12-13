import { createClient } from "@supabase/supabase-js";

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const SUPABASE_SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY!;

export async function POST(request: Request) {
  try {
    const { email, password } = await request.json();

    if (!email || !password) {
      return Response.json({ error: "Missing email or password" }, { status: 400 });
    }

    const supabaseAdmin = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY);

    const { data, error } = await supabaseAdmin.auth.signInWithPassword({
      email,
      password,
    });

    if (error || !data.user) {
      return Response.json({ error: "Invalid credentials" }, { status: 401 });
    }

    const { data: sessionData, error: sessionError } = await supabaseAdmin.auth.admin.generateLink({
      type: "magiclink",
      email,
    });

    if (sessionError) {
      return Response.json({ error: "Failed to generate session" }, { status: 500 });
    }

    return Response.json({
      success: true,
      token: sessionData.properties?.action_link ?? data.user.id,
      user: { email: data.user.email, id: data.user.id },
    });
  } catch (err) {
    console.error("Auth error:", err);
    return Response.json({ error: "Authentication failed" }, { status: 500 });
  }
}
