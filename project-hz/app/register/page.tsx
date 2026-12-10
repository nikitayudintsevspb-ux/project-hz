 "use client";
import { useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
export default function Register() {
  const [email,setEmail]=useState(""); const [password,setPassword]=useState(""); const [message,setMessage]=useState("");
  async function submit(e: React.FormEvent) { e.preventDefault(); try { const {error}=await createClient().auth.signUp({email,password}); if(error) throw error; setMessage("Проверьте почту для подтверждения регистрации."); } catch(err:any) { setMessage(err.message || "Ошибка регистрации"); } }
  return <main className="grid min-h-screen place-items-center px-5"><form onSubmit={submit} className="w-full max-w-md rounded-2xl border border-hz-gold/20 bg-hz-panel p-8"><Link href="/" className="text-sm text-hz-gold">← Project Hz</Link><h1 className="mt-8 font-serif text-4xl">Регистрация</h1><label className="mt-8 block text-sm text-hz-muted">Email</label><input className="mt-2 w-full rounded-lg border border-white/10 bg-black/30 p-3" type="email" required value={email} onChange={e=>setEmail(e.target.value)}/><label className="mt-5 block text-sm text-hz-muted">Пароль (от 8 символов)</label><input className="mt-2 w-full rounded-lg border border-white/10 bg-black/30 p-3" type="password" minLength={8} required value={password} onChange={e=>setPassword(e.target.value)}/><button className="mt-7 w-full rounded-lg bg-hz-gold p-3 font-medium text-black">Создать аккаунт</button>{message&&<p className="mt-4 text-sm text-hz-muted">{message}</p>}<p className="mt-6 text-sm text-hz-muted">Уже есть аккаунт? <Link className="text-hz-gold" href="/login">Войти</Link></p></form></main>;
}
