import React, { useMemo, useState } from 'react';
import Head from 'next/head';
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import Image from 'next/image';

const BRAND = {
  primaryNavy: "#0A1A33",
  healthcareBlue: "#007BBA",
  steelGray: "#D9DEE4",
  coolAqua: "#4FC3C6",
  brightCoral: "#F45B5B",
  softSage: "#B9C8B4",
};

const GOOGLE_CALENDAR_LINK = "https://calendar.app.google/TPiYn4AeuVwzSK5B7";
const EMAIL_TO = "veronicamichellegomez89@gmail.com";
const PHONE = "470-910-9746";

const STRINGS = {
  en: {
    langLabel: "EN · ES",
    bookConsult: "Book a Consultation",
    heroTitle: "Bridging Medicine and Law",
    heroSubtitle:
      "Expert Legal Nurse Consulting for Attorneys, Paralegals, and Collaborating LNCs — Fluent in English & Spanish.",
    scheduleViaGCal: "Schedule via Google Calendar",
    servicesTitle: "Services Built for Busy Litigators",
    services: [
      { title: "Medical Record Review & Chronology", desc: "Concise narratives and tabular timelines with Bates references ready for deposition, mediation, or trial." },
      { title: "Merit Case Reviews", desc: "Early screening with standards‑of‑care alignment and risk/benefit insights from a nursing lens." },
      { title: "Expert Witness Coordination", desc: "Identify, vet, and coordinate RN/MD/allied experts; manage intros and availability checks." },
      { title: "Medical Literature & SOC Research", desc: "Peer‑reviewed sources with citations; English/Spanish sources as needed." },
      { title: "Billing Summary Analysis", desc: "Charge review, treatment categorization, and quick‑hit exhibits for mediation." },
      { title: "Background Checks (FCRA‑Compliant)", desc: "Disclosure + authorization, trusted CRA sourcing, and adverse‑action support for fair, lawful screening." },
    ],
    fcraNote: "*FCRA quick guide available on request. Services are HIPAA‑aware and delivered on predictable deadlines.",
    contactTitle: "Contact",
    contactLine: (email: string) => `Phone: ${PHONE} | Email: ${email}`,
    formName: "Your Name",
    formEmail: "Your Work Email",
    formMsg: "Tell us about your matter (No PHI)",
    submitBtn: "Submit & Book (Email + Calendar)",
    submitNotice: "Submitting opens your email client and the booking page in a new tab.",
    langToggle: "ES",
    meta: {
      title: "TNAN Legal Nurse Consulting | Medical Record Review, Chronologies, Merit Screens (EN/ES)",
      desc: "Bilingual Legal Nurse Consulting for law firms. Medical record review, merit screening, chronologies, literature research, expert coordination. Book a free consultation.",
    },
  },
  es: {
    langLabel: "EN · ES",
    bookConsult: "Reservar una consulta",
    heroTitle: "Conectando la Medicina con el Derecho",
    heroSubtitle:
      "Asesoría de Enfermería Legal para abogados y asistentes legales — Servicio bilingüe en inglés y español.",
    scheduleViaGCal: "Programar en Google Calendar",
    servicesTitle: "Servicios diseñados para litigantes ocupados",
    services: [
      { title: "Revisión de Expedientes Médicos y Cronología", desc: "Narrativa concisa y cronología en tabla con referencias Bates listas para deposiciones, mediación o juicio." },
      { title: "Evaluación de Mérito del Caso", desc: "Filtro temprano con alineación a estándares de cuidado y análisis de riesgos/beneficios desde la enfermería." },
      { title: "Coordinación de Testigos Expertos", desc: "Identificación, evaluación y coordinación de expertos (RN/MD/afines); gestión de presentaciones y disponibilidad." },
      { title: "Investigación de Literatura y Estándares de Cuidado", desc: "Fuentes revisadas por pares con citas; materiales en inglés y español según necesidad." },
      { title: "Análisis de Facturación Médica", desc: "Revisión de cargos, categorización de tratamientos y anexos rápidos para mediación." },
      { title: "Verificaciones de Antecedentes (Cumple con FCRA)", desc: "Divulgación + autorización, proveedores acreditados (CRA) y apoyo en acciones adversas conforme a la ley." },
    ],
    fcraNote: "*Guía rápida FCRA disponible a solicitud. Servicios conscientes de HIPAA y entregas con plazos previsibles.",
    contactTitle: "Contacto",
    contactLine: (email: string) => `Tel: ${PHONE} | Correo: ${email}`,
    formName: "Su nombre",
    formEmail: "Correo laboral",
    formMsg: "Cuéntenos sobre su asunto (sin PHI)",
    submitBtn: "Enviar y agendar (Correo + Calendario)",
    submitNotice: "Al enviar, se abrirá su correo y la página de agenda en una pestaña nueva.",
    langToggle: "EN",
    meta: {
      title: "TNAN Enfermería Legal | Revisión de expedientes, cronologías, evaluaciones de mérito (EN/ES)",
      desc: "Asesoría de Enfermería Legal bilingüe para despachos. Revisión de expedientes, cronologías, investigación y coordinación de expertos. Reserve una consulta.",
    },
  },
} as const;

export default function LandingPage() {
  const [lang, setLang] = useState<'en' | 'es'>('en');
  const t = useMemo(() => STRINGS[lang], [lang]);
  const [sending, setSending] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (sending) return;
    setSending(true);

    const form = e.currentTarget as HTMLFormElement & {
      name: { value: string };
      email: { value: string };
      message: { value: string };
    };

    const name = form.name?.value?.trim() || '';
    const email = form.email?.value?.trim() || '';
    const message = form.message?.value?.trim() || '';

    const subject = encodeURIComponent('TNAN Case Consultation Request');
    const body = encodeURIComponent(
`Name: ${name}
Email: ${email}

Summary (no PHI):
${message}

Please send a calendar invite or use the booking link.`
    );

    window.location.href = `mailto:${EMAIL_TO}?subject=${subject}&body=${body}`;
    window.open(GOOGLE_CALENDAR_LINK, '_blank', 'noopener,noreferrer');

    setTimeout(() => setSending(false), 2000);
    form.reset();
  }

  return (
    <div className="font-montserrat">
      <Head>
        <title>{t.meta.title}</title>
        <meta name="description" content={t.meta.desc} />
        <meta property="og:title" content={t.meta.title} />
        <meta property="og:description" content={t.meta.desc} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://www.thenewagenurse.com" />
        <meta name="twitter:card" content="summary_large_image" />
        <link rel="canonical" href="https://www.thenewagenurse.com" />
        <link rel="alternate" href="https://www.thenewagenurse.com" hrefLang="en" />
        <link rel="alternate" href="https://www.thenewagenurse.com" hrefLang="es" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'ProfessionalService',
              name: 'TNAN Legal Nurse Consulting',
              url: 'https://www.thenewagenurse.com',
              image: '/logo.png',
              description: STRINGS.en.meta.desc,
              areaServed: 'United States',
              serviceType: STRINGS.en.services.map(s => s.title),
              inLanguage: ['en', 'es'],
              availableChannel: { '@type': 'ServiceChannel', serviceUrl: 'https://www.thenewagenurse.com' },
              telephone: PHONE,
              email: EMAIL_TO,
            }),
          }}
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;600;700;800&display=swap" rel="stylesheet" />
      </Head>

      <header className="bg-white border-b border-gray-200">
        <div className="container mx-auto flex items-center justify-between py-4 px-6">
          <div className="flex items-center space-x-2">
            <Image src="/logo.png" alt="TNAN Logo" width={50} height={50} />
            <span className="text-2xl font-bold" style={{ color: BRAND.primaryNavy }}>TNAN Legal Nurse Consulting</span>
          </div>

          <div className="flex items-center gap-3">
            <button
              aria-label={lang === 'en' ? 'Switch to Spanish' : 'Cambiar a inglés'}
              onClick={() => setLang((prev) => (prev === 'en' ? 'es' : 'en'))}
              className="text-xs rounded-full border px-3 py-1"
              style={{ borderColor: BRAND.healthcareBlue, color: BRAND.primaryNavy }}
            >
              {t.langLabel} · {t.langToggle}
            </button>
            <a href={GOOGLE_CALENDAR_LINK} target="_blank" rel="noopener noreferrer">
              <Button style={{ backgroundColor: BRAND.brightCoral }} className="text-white rounded-2xl">{t.bookConsult}</Button>
            </a>
          </div>
        </div>
      </header>

      <section style={{ backgroundColor: BRAND.steelGray }} className="py-16 text-center">
        <h1 className="text-4xl font-bold mb-4" style={{ color: BRAND.primaryNavy }}>{t.heroTitle}</h1>
        <p className="text-lg mb-6" style={{ color: BRAND.primaryNavy }}>{t.heroSubtitle}</p>
        <a href={GOOGLE_CALENDAR_LINK} target="_blank" rel="noopener noreferrer">
          <Button style={{ backgroundColor: BRAND.healthcareBlue }} className="text-white rounded-2xl">{t.scheduleViaGCal}</Button>
        </a>
      </section>

      <section className="py-16 container mx-auto px-6">
        <h2 className="text-3xl font-semibold mb-8" style={{ color: BRAND.healthcareBlue }}>{t.servicesTitle}</h2>
        <div className="grid md:grid-cols-2 gap-8">
          {t.services.map((s, i) => (
            <Card key={i} className="shadow-md rounded-2xl border border-gray-100">
              <CardContent className="p-6">
                <h3 className="text-xl font-bold mb-2" style={{ color: BRAND.primaryNavy }}>{s.title}</h3>
                <p style={{ color: BRAND.primaryNavy }}>{s.desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>
        <p className="mt-6 text-sm" style={{ color: BRAND.primaryNavy }}>
          {t.fcraNote}
        </p>
      </section>

      <section style={{ backgroundColor: BRAND.coolAqua }} className="py-16">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-4" style={{ color: BRAND.primaryNavy }}>{t.contactTitle}</h2>
          <p className="mb-6" style={{ color: BRAND.primaryNavy }}>{t.contactLine(EMAIL_TO)}</p>

          <form onSubmit={handleSubmit} className="max-w-xl mx-auto space-y-4" aria-label={lang === 'en' ? 'Consultation request form (no PHI)' : 'Formulario de consulta (sin PHI)'}>
            <Input name="name" placeholder={t.formName} autoComplete="name" required />
            <Input name="email" type="email" placeholder={t.formEmail} autoComplete="email" required />
            <Textarea name="message" placeholder={t.formMsg} rows={5} />
            <Button type="submit" disabled={sending} style={{ backgroundColor: BRAND.brightCoral }} className="text-white w-full rounded-2xl">
              {sending ? (lang === 'en' ? 'Sending…' : 'Enviando…') : t.submitBtn}
            </Button>
          </form>
          <p className="mt-3 text-sm" style={{ color: BRAND.primaryNavy }}>
            {t.submitNotice}
          </p>
        </div>
      </section>

      <footer style={{ backgroundColor: BRAND.primaryNavy }} className="py-6 text-center text-white">
        <p>© {new Date().getFullYear()} TNAN Legal Nurse Consulting. All rights reserved.</p>
      </footer>
    </div>
  );
}
