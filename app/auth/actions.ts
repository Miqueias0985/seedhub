"use server";
import { redirect } from "next/navigation";
import { createClient } from "@/supabase/server";
export async function signInWithOtp(formData: FormData) { const email = formData.get("email"); if (typeof email !== "string" || !email) redirect("/login?error=invalid-email"); const supabase = await createClient(); await supabase.auth.signInWithOtp({ email, options: { emailRedirectTo: `${process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"}/auth/callback` } }); redirect("/login?check-email=1"); }
export async function signOut() { const supabase = await createClient(); await supabase.auth.signOut(); redirect("/login"); }
