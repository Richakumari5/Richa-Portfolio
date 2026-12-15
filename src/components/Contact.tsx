import { FormEvent, useState } from "react";
import emailjs from "@emailjs/browser";
import { Github, Linkedin, Mail, Phone, Send } from "lucide-react";
import { profile } from "../data/content";

const field =
  "block min-w-0 max-w-full w-full rounded-lg border border-white/15 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-zinc-500 focus:border-lime focus:outline-none focus:ring-1 focus:ring-lime";

const links = [
  { label: profile.email, href: profile.emailLink, Icon: Mail },
  { label: profile.phone, href: `tel:${profile.phone.replace(/\s/g, "")}`, Icon: Phone },
  { label: "LinkedIn", href: profile.linkedin, Icon: Linkedin },
  ...(profile.github ? [{ label: "GitHub", href: profile.github, Icon: Github }] : []),
];

const Contact = () => {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "fallback" | "error">("idle");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");
    try {
      await emailjs.sendForm(
        import.meta.env.VITE_YOUR_SERVICE_ID,
        import.meta.env.VITE_YOUR_TEMPLATE_ID,
        form,
        import.meta.env.VITE_YOUR_PUBLIC_KEY,
      );
      form.reset();
      setStatus("success");
    } catch (error) {
      console.error("Contact form failed", error);
      const data = new FormData(form);
      const subject = `Portfolio enquiry from ${data.get("name") || "a visitor"}`;
      const body = [
        `Name: ${data.get("name") || ""}`,
        `Email: ${data.get("email") || ""}`,
        "",
        String(data.get("message") || ""),
      ].join("\n");
      const gmailUrl = new URL("https://mail.google.com/mail/");
      gmailUrl.searchParams.set("view", "cm");
      gmailUrl.searchParams.set("fs", "1");
      gmailUrl.searchParams.set("to", profile.email);
      gmailUrl.searchParams.set("su", subject);
      gmailUrl.searchParams.set("body", body);
      window.open(gmailUrl.toString(), "_blank", "noopener,noreferrer");
      setStatus("fallback");
    }
  };

  return (
    <section id="contact" className="section-space pb-10">
      <div className="card grid min-w-0 gap-12 md:p-10 lg:grid-cols-2">
        <div className="min-w-0">
          <p className="section-kicker">Have a role in mind? / 05</p>
          <h2 className="mt-3 font-display text-4xl font-semibold leading-tight md:text-5xl">
            Let's build something <span className="text-lime">great.</span>
          </h2>
          <p className="mt-5 max-w-md text-zinc-400">
            Looking for a MERN Stack Developer for a product team? I'd love to hear from you.
          </p>
          <ul className="mt-8 space-y-3">
            {links.map(({ label, href, Icon }) => (
              <li key={href}>
                <a
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="inline-flex min-w-0 max-w-full items-center gap-3 text-zinc-300 transition-colors hover:text-white"
                >
                  <span className="rounded-full bg-white/10 p-2">
                    <Icon size={16} />
                  </span>
                  <span className="min-w-0 break-all">{label}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <form onSubmit={handleSubmit} className="min-w-0 space-y-4">
          <label className="block text-sm">
            <span className="mb-2 block">Name</span>
            <input name="name" required className={field} placeholder="Your name" />
          </label>
          <label className="block text-sm">
            <span className="mb-2 block">Email</span>
            <input name="email" type="email" required className={field} placeholder="you@company.com" />
          </label>
          <label className="block text-sm">
            <span className="mb-2 block">Message</span>
            <textarea name="message" rows={4} required className={field} placeholder="Tell me about the role" />
          </label>
          <button
            type="submit"
            disabled={status === "sending"}
            className="flex w-full items-center justify-center gap-2 rounded-full bg-lime px-6 py-3 font-semibold text-ink transition hover:brightness-110 disabled:opacity-50"
          >
            <Send size={16} />
            {status === "sending" ? "Sending…" : "Send message"}
          </button>
          <p aria-live="polite" className="text-center text-sm">
            {status === "success" && <span className="text-green-400">Message sent successfully!</span>}
            {status === "fallback" && <span className="text-lime">Gmail draft opened — click Send to deliver your message.</span>}
            {status === "error" && <span className="text-red-400">Couldn't send. Please email me directly.</span>}
          </p>
        </form>
      </div>
      <p className="py-8 text-center text-sm text-zinc-500">
        © {new Date().getFullYear()} {profile.name}
      </p>
    </section>
  );
};

export default Contact;
