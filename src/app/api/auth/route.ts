import { z } from "zod";
import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { originCheck, apiError, HttpError, boundedBody, appOrigin } from "@/lib/http";
import { directSignupEnabled } from "@/lib/auth-policy";

export async function POST(req: Request) {
  try {
    originCheck(req);
    const form = await new Response(await boundedBody(req, 16000), { headers: req.headers }).formData();
    const action = z.enum(["login", "signup", "logout", "google", "forgot-password", "reset-password"]).parse(form.get("action"));
    if (action !== "login" && action !== "signup" && action !== "logout")
      throw new HttpError(403, "Use email and password. Contact your administrator for account recovery.");
    const db = await createClient();
    if (action === "logout") {
      const { error } = await db.auth.signOut();
      if (error) throw new HttpError(503, "Sign-out could not be completed.");
      return NextResponse.redirect(`${appOrigin()}/login`, 303);
    }
    const email = z.string().trim().pipe(z.email().max(254)).parse(form.get("email")).toLowerCase();
    const password = z.string().min(action === "signup" ? 12 : 1).max(128).parse(form.get("password"));
    if (action === "signup") {
      const name = z.string().trim().min(2).max(100).parse(form.get("name"));
      const url = process.env.NEXT_PUBLIC_SUPABASE_URL!;
      const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!;
      let settings: unknown;
      try {
        const response = await fetch(new URL("/auth/v1/settings", url), {
          headers: { apikey: key }, cache: "no-store", signal: AbortSignal.timeout(8000),
        });
        if (!response.ok) throw new Error("Settings unavailable");
        settings = await response.json();
      } catch {
        throw new HttpError(503, "Registration settings could not be verified. Try again later.");
      }
      if (!directSignupEnabled(settings))
        throw new HttpError(503, "Direct registration is not enabled by the administrator. No confirmation request was initiated.");
      const { data, error } = await db.auth.signUp({ email, password, options: { data: { name } } });
      if (error || !data.session)
        throw new HttpError(422, "Account could not be registered or signed in. Contact your administrator.");
      return Response.json({ redirect: "/workspace" }, { headers: { "Cache-Control": "no-store" } });
    }
    const { data, error } = await db.auth.signInWithPassword({ email, password });
    if (error || !data.session)
      throw new HttpError(401, "Invalid credentials or account unavailable. Contact your administrator if needed.");
    return Response.json({ redirect: "/workspace" }, { headers: { "Cache-Control": "no-store" } });
  } catch (e) {
    return apiError(e);
  }
}
