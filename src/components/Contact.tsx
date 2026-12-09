"use client";

import { AnimatePresence, motion } from "motion/react";
import { useRef, useState } from "react";
import { Cat } from "@/components/Cat";
import { profile } from "@/data/profile";

type Field = "name" | "email" | "message" | null;

// Hacia dónde mira la gata según el campo enfocado
const lookAt: Record<Exclude<Field, null>, { x: number; y: number }> = {
  name: { x: -0.8, y: -0.2 },
  email: { x: -0.8, y: 0.3 },
  message: { x: -0.8, y: 0.9 },
};

export function Contact() {
  const [focus, setFocus] = useState<Field>(null);
  const [typing, setTyping] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const sent = status === "sent";
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const typingTimer = useRef<number | undefined>(undefined);

  const update = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((f) => ({ ...f, [key]: e.target.value }));
    setTyping(true);
    window.clearTimeout(typingTimer.current);
    typingTimer.current = window.setTimeout(() => setTyping(false), 400);
  };

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const key = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;

    // Sin clave configurada: abre el correo como respaldo
    if (!key) {
      const subject = encodeURIComponent(`Hola Tamara, soy ${form.name}`);
      const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
      window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
      return;
    }

    const honeypot = new FormData(e.currentTarget).get("botcheck");
    if (honeypot) return;

    setStatus("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: key,
          subject: `Portafolio: mensaje de ${form.name}`,
          from_name: "Portafolio tamarasalinas",
          name: form.name,
          email: form.email,
          message: form.message,
        }),
      });
      const data: { success?: boolean } = await res.json();
      if (!res.ok || !data.success) throw new Error("envío fallido");
      setStatus("sent");
      setForm({ name: "", email: "", message: "" });
      setTimeout(() => setStatus("idle"), 5000);
    } catch {
      setStatus("error");
    }
  };

  const input =
    "w-full rounded-2xl border border-line bg-white/5 px-4 py-3 text-star placeholder:text-muted/60 outline-none transition focus:border-pink focus:bg-white/10 focus:shadow-[0_0_0_4px_rgb(255_85_134/0.15)]";

  return (
    <section id="contacto" className="py-24 md:py-32">
      <div className="grid items-center gap-12 md:grid-cols-[1.2fr_1fr]">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
        >
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-pink">06 · Contacto</p>
          <h2 className="mt-3 font-display text-4xl font-bold md:text-5xl">
            ¿<span className="text-gradient">Conversamos</span>?
          </h2>
          <p className="mt-4 text-lg text-star/70">
            Busco mi próximo desafío como frontend developer. Escríbeme y te respondo pronto.
          </p>

          <form onSubmit={submit} className="mt-8 space-y-4">
            {/* trampa anti-spam: invisible para personas */}
            <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" />
            <input
              required
              placeholder="Tu nombre"
              value={form.name}
              onChange={update("name")}
              onFocus={() => setFocus("name")}
              onBlur={() => setFocus(null)}
              className={input}
            />
            <input
              required
              type="email"
              placeholder="tu@email.com"
              value={form.email}
              onChange={update("email")}
              onFocus={() => setFocus("email")}
              onBlur={() => setFocus(null)}
              className={input}
            />
            <textarea
              required
              rows={4}
              placeholder="Cuéntame del rol o proyecto…"
              value={form.message}
              onChange={update("message")}
              onFocus={() => setFocus("message")}
              onBlur={() => setFocus(null)}
              className={`${input} resize-none`}
            />
            <div className="flex flex-wrap items-center gap-4">
              <motion.button
                type="submit"
                disabled={status === "sending"}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="rounded-full bg-pink px-8 py-3 font-semibold text-white shadow-[0_0_30px_rgb(255_85_134/0.45)] disabled:opacity-60"
              >
                {status === "sending" ? "Enviando…" : "Enviar"}
              </motion.button>
              <p aria-live="polite" className="font-mono text-sm">
                {status === "sent" && <span className="text-emerald-300">✓ Mensaje enviado, ¡gracias!</span>}
                {status === "error" && (
                  <span className="text-pink">
                    No se pudo enviar. Escríbeme a{" "}
                    <a href={`mailto:${profile.email}`} className="underline">
                      {profile.email}
                    </a>
                  </span>
                )}
              </p>
            </div>
          </form>
        </motion.div>

        <div className="relative mx-auto w-56 md:w-72">
          <motion.div
            animate={
              typing ? { rotate: [0, -4, 4, 0], y: [0, -4, 0] } : sent ? { y: [0, -30, 0] } : { rotate: 0, y: 0 }
            }
            transition={{ duration: typing ? 0.4 : 0.6 }}
          >
            <Cat look={focus ? lookAt[focus] : { x: 0, y: 0 }} happy={sent} />
          </motion.div>
          <AnimatePresence>
            {(sent || focus) && (
              <motion.div
                key={sent ? "sent" : focus}
                initial={{ opacity: 0, y: 10, scale: 0.8 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                className="glass absolute -top-10 left-1/2 -translate-x-1/2 rounded-2xl px-4 py-2 font-mono text-sm whitespace-nowrap"
              >
                {sent ? "¡recibido! ✓" : focus === "message" ? "te leo… 👀" : "¿hola?"}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <footer className="mt-24 flex flex-wrap justify-between gap-2 border-t border-line pt-8 font-mono text-xs text-muted">
        <span>
          © {new Date().getFullYear()} {profile.name}
        </span>
        <span>Hecho a mano (y con un poco de IA) · Next.js + Motion</span>
      </footer>
    </section>
  );
}
