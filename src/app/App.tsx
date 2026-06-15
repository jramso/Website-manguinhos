import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Download, ExternalLink, Fish, Scissors, Heart, Menu, X, ShieldCheck } from "lucide-react";
import MapaManguinhos from "./MapaManguinhos";

const APK_URL = "https://drive.google.com/file/d/19Qoi4LOH3REW9hWoJYlKfT-IVdG-9DBJ/view?usp=sharing";

const BOAT_IMG =
  "https://images.unsplash.com/photo-1634675041632-2435d922ece3?w=900&h=700&fit=crop&auto=format";

const APP_SCREENSHOT = new URL("../assets/app_img.jpeg", import.meta.url).href;
const PESCADOR_JANJAO = new URL("../assets/pescador janjao.png", import.meta.url).href;
const PESCADOR_1 = new URL("../assets/pescador 1.jpg", import.meta.url).href;
const PESCADOR_2 = new URL("../assets/pescador 2.avif", import.meta.url).href;
const PESCADOR_4 = new URL("../assets/pescador 4.png", import.meta.url).href;

const C = {
  ocean: "#0B4F7A",
  orange: "#E8720C",
  green: "#2D6A4F",
  navy: "#0C2340",
  sand: "#FEF6E8",
} as const;

// ── Phone Mockup ────────────────────────────────────────────
function PhoneMockup() {
  return (
    <div className="relative mx-auto select-none" style={{ width: 252, height: 510 }}>
      {/* Frame */}
      <div
        className="absolute inset-0 rounded-[2.8rem] shadow-2xl"
        style={{ backgroundColor: C.navy, padding: 7 }}
      >
        <div
          className="w-full h-full rounded-[2.4rem] overflow-hidden"
          style={{ backgroundColor: "#F8FAFB" }}
        >
          <img
            src={APP_SCREENSHOT}
            alt="Screenshot do app Maré de Manguinhos"
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* Notch overlay */}
      <div
        style={{
          position: "absolute",
          top: 14,
          left: "50%",
          transform: "translateX(-50%)",
          width: 68,
          height: 20,
          backgroundColor: C.navy,
          borderRadius: "0 0 14px 14px",
          zIndex: 20,
        }}
      />
    </div>
  );
}

function PescadoresSection() {
  const pescadores = [
    {
      name: "Janjão",
      location: "Cais de Manguinhos",
      fish: "Robalo fresco",
      price: "R$ 38/kg",
      status: "Barco atracado",
      image: PESCADOR_JANJAO,
    },
    {
      name: "João Ribeiro",
      location: "Praia da Balsa",
      fish: "Pescada Amarela",
      price: "R$ 22/kg",
      status: "4 kg disponíveis",
      image: PESCADOR_1,
    },
    {
      name: "Carlos Silva",
      location: "Canto do Tom",
      fish: "Camarão-Rosa",
      price: "R$ 65/kg",
      status: "3 kg disponíveis",
      image: PESCADOR_2,
    },
    {
      name: "Ana Marinho",
      location: "Morro do Cação",
      fish: "Dourado",
      price: "R$ 45/kg",
      status: "6 kg disponíveis",
      image: PESCADOR_4,
    },
  ];

  return (
    <section id="pescadores" className="py-20 px-5" style={{ backgroundColor: C.sand }}>
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10">
          <span
            className="inline-block text-xs font-bold uppercase tracking-widest px-3 py-1.5 rounded-full mb-4"
            style={{ backgroundColor: `${C.ocean}22`, color: C.ocean }}
          >
            Pescadores
          </span>
          <h2
            className="text-3xl lg:text-4xl font-bold"
            style={{ fontFamily: "'Fraunces', serif", color: C.navy }}
          >
            Conheça nossos pescadores parceiros
          </h2>
          <p className="mt-4 text-sm text-slate-600 max-w-2xl mx-auto">
            Cada card mostra um pescador local, seu pescado e a disponibilidade atual em Manguinhos.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {pescadores.map((pescador) => (
            <div
              key={pescador.name}
              className="rounded-[1.75rem] border border-slate-200 bg-white shadow-sm overflow-hidden"
              style={{ boxShadow: "0 12px 28px rgba(12,35,64,0.08)" }}
            >
              <div className="h-40 overflow-hidden">
                <img
                  src={pescador.image}
                  alt={`Foto do pescador ${pescador.name}`}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <p className="text-sm font-semibold text-slate-900">{pescador.name}</p>
                    <p className="text-xs text-slate-500">{pescador.location}</p>
                  </div>
                  <div className="rounded-2xl bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
                    {pescador.status}
                  </div>
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-900">{pescador.fish}</p>
                  <p className="mt-2 text-lg font-bold" style={{ color: C.ocean }}>{pescador.price}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Main Component ────────────────────────────────────────────
export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const navLinks = [
    { label: "Como Funciona", href: "#como-funciona" },
    { label: "Pescadores", href: "#pescadores" },
    { label: "Benefícios", href: "#beneficios" },
  ];

  return (
    <div style={{ fontFamily: "'DM Sans', sans-serif", backgroundColor: C.sand, overflowX: "hidden" }}>

      {/* ─── NAV ─────────────────────────────────────────────── */}
      <header
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        style={{
          backgroundColor: scrolled ? `${C.navy}ED` : "transparent",
          backdropFilter: scrolled ? "blur(16px)" : "none",
          WebkitBackdropFilter: scrolled ? "blur(16px)" : "none",
          borderBottom: scrolled ? "1px solid rgba(255,255,255,0.06)" : "none",
        }}
      >
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-4 flex items-center justify-between">
          <a href="#" className="flex items-center gap-2.5 no-underline">
            <div
              className="flex items-center justify-center w-9 h-9 rounded-xl text-lg"
              style={{ backgroundColor: C.orange }}
            >
              🐟
            </div>
            <span
              className="font-bold text-white leading-tight"
              style={{ fontFamily: "'Fraunces', serif", fontSize: "1.05rem" }}
            >
              Maré de Manguinhos
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-7">
            {navLinks.map(({ label, href }) => (
              <a
                key={label}
                href={href}
                className="text-sm font-medium no-underline transition-colors duration-150"
                style={{ color: "rgba(255,255,255,0.72)" }}
                onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = "white")}
                onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.72)")}
              >
                {label}
              </a>
            ))}
            <a
              href="#download"
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-bold no-underline transition-all duration-200 hover:-translate-y-px"
              style={{ backgroundColor: C.orange, color: "white" }}
            >
              <Download size={15} />
              Baixar App
            </a>
          </nav>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden p-1 text-white"
            style={{ background: "none", border: "none", cursor: "pointer" }}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {menuOpen && (
          <div className="md:hidden px-5 pb-5" style={{ backgroundColor: C.navy }}>
            {navLinks.map(({ label, href }) => (
              <a
                key={label}
                href={href}
                onClick={() => setMenuOpen(false)}
                className="block py-3 no-underline text-sm font-medium"
                style={{ color: "rgba(255,255,255,0.8)", borderBottom: "1px solid rgba(255,255,255,0.07)" }}
              >
                {label}
              </a>
            ))}
            <a
              href="#download"
              onClick={() => setMenuOpen(false)}
              className="mt-4 flex items-center gap-2 px-5 py-3 rounded-xl no-underline font-bold justify-center"
              style={{ backgroundColor: C.orange, color: "white" }}
            >
              <Download size={16} /> Baixar App
            </a>
          </div>
        )}
      </header>

      {/* ─── HERO ────────────────────────────────────────────── */}
      <section className="min-h-screen grid lg:grid-cols-[58fr_42fr]">
        {/* Left — sandy content */}
        <div
          className="flex flex-col justify-center pt-32 pb-20 px-8 sm:px-12 lg:pl-20 lg:pr-10"
          style={{ backgroundColor: C.sand }}
        >
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div
              className="inline-flex items-center gap-2 text-xs font-bold px-3 py-1.5 rounded-full mb-7"
              style={{ backgroundColor: `${C.ocean}18`, color: C.ocean }}
            >
              <span
                style={{ width: 6, height: 6, borderRadius: "50%", backgroundColor: "#22c55e", display: "inline-block" }}
              />
              Manguinhos, Serra — Espírito Santo
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="font-bold leading-[1.08] mb-5"
            style={{
              fontFamily: "'Fraunces', serif",
              fontSize: "clamp(2.1rem, 3.8vw, 3.4rem)",
              color: C.navy,
            }}
          >
            O frescor do mar de{" "}
            <span style={{ color: C.ocean }}>Manguinhos</span>{" "}
            direto na sua mesa.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg leading-relaxed mb-9"
            style={{ color: "#3D5060", maxWidth: 380 }}
          >
            Compre peixe fresco diretamente dos{" "}
            <strong style={{ color: C.green }}>pescadores artesanais</strong> de
            Manguinhos — sem intermediários, do barco ao seu prato.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <a
              href={APK_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-3 px-7 py-4 rounded-2xl font-bold text-lg no-underline shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl"
              style={{ backgroundColor: C.orange, color: "white" }}
            >
              <Download size={21} />
              Baixar Aplicativo (APK)
              <ExternalLink size={15} style={{ opacity: 0.72 }} />
            </a>

            <p className="mt-3 flex items-center gap-1.5 text-sm" style={{ color: "#7090A0" }}>
              <ShieldCheck size={15} style={{ color: C.green, flexShrink: 0 }} />
              Hospedado com segurança no Google Drive · Download gratuito
            </p>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="mt-12 flex flex-wrap gap-8 pt-8"
            style={{ borderTop: `1px solid ${C.navy}18` }}
          >
            {[
              { n: "120+", label: "Pescadores locais" },
              { n: "4,8 ★", label: "Avaliação média" },
              { n: "100%", label: "Sem atravessadores" },
            ].map(({ n, label }) => (
              <div key={label}>
                <div
                  className="font-bold text-2xl leading-tight"
                  style={{ fontFamily: "'Fraunces', serif", color: C.ocean }}
                >
                  {n}
                </div>
                <div className="text-xs mt-0.5" style={{ color: "#7090A0" }}>{label}</div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right — ocean blue with phone */}
        <div
          className="hidden lg:flex flex-col items-center justify-center relative overflow-hidden"
          style={{ backgroundColor: C.ocean }}
        >
          {/* Boat photo atmospheric overlay */}
          <img
            src={BOAT_IMG}
            alt="Barco de pesca artesanal no oceano"
            className="absolute inset-0 w-full h-full object-cover"
            style={{ opacity: 0.14, mixBlendMode: "screen" }}
          />
          {/* Depth gradient */}
          <div
            className="absolute inset-0"
            style={{
              background: `radial-gradient(ellipse at 55% 35%, ${C.ocean}00 0%, ${C.navy}70 100%)`,
            }}
          />

          {/* Decorative concentric circles */}
          {[130, 220, 320].map((size, i) => (
            <div
              key={i}
              className="absolute rounded-full"
              style={{
                width: size,
                height: size,
                border: "1px solid rgba(255,255,255,0.07)",
                top: "50%",
                left: "50%",
                transform: "translate(-50%, -50%)",
              }}
            />
          ))}

          <motion.div
            initial={{ opacity: 0, y: 32, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.75, delay: 0.4 }}
            className="relative z-10 mt-8"
          >
            <PhoneMockup />
          </motion.div>

          {/* Floating notification badge */}
          <motion.div
            initial={{ opacity: 0, x: 20, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.5, delay: 1.1 }}
            className="absolute bottom-20 right-6 rounded-2xl px-4 py-3 shadow-xl z-10"
            style={{ backgroundColor: "white", maxWidth: 168 }}
          >
            <div className="text-xs font-bold" style={{ color: C.navy }}>🚢 Barco atracou!</div>
            <div className="text-xs mt-0.5" style={{ color: C.green }}>Robalo fresco — João R.</div>
            <div className="text-xs mt-0.5" style={{ color: "#9ca3af" }}>agora mesmo</div>
          </motion.div>
        </div>
      </section>

      <PescadoresSection />

      {/* ─── VALUE PROPS ─────────────────────────────────────── */}
      <section id="beneficios" className="py-20 px-5" style={{ backgroundColor: C.sand }}>
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-14"
          >
            <span
              className="inline-block text-xs font-bold uppercase tracking-widest px-3 py-1.5 rounded-full mb-4"
              style={{ backgroundColor: `${C.orange}22`, color: C.orange }}
            >
              Por que Maré de Manguinhos?
            </span>
            <h2
              className="text-3xl lg:text-4xl font-bold"
              style={{ fontFamily: "'Fraunces', serif", color: C.navy }}
            >
              Direto do barco para a sua mesa
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              {
                Icon: Fish,
                color: C.ocean,
                bg: `${C.ocean}12`,
                title: "Vitrine Viva por Pescador",
                tag: "Transparência total",
                desc: "Veja exatamente quem pescou cada produto em tempo real, conforme os barcos atracam no porto de Manguinhos. Nome, foto e histórico do pescador.",
              },
              {
                Icon: Scissors,
                color: C.orange,
                bg: `${C.orange}12`,
                title: "Corte Personalizado",
                tag: "Do seu jeito",
                desc: "Escolha o preparo ideal: inteiro, limpo ou em filé. O pescador prepara conforme o seu pedido, garantindo frescor máximo em cada entrega.",
              },
              {
                Icon: Heart,
                color: C.green,
                bg: `${C.green}12`,
                title: "Impacto Comunitário",
                tag: "Economia local",
                desc: "Cada compra apoia diretamente a Associação de Pescadores Artesanais de Manguinhos e fortalece a renda das famílias locais.",
              },
            ].map(({ Icon, color, bg, title, tag, desc }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.12 }}
                className="rounded-2xl bg-white p-7 transition-all duration-300 cursor-default"
                style={{ border: `1px solid ${C.navy}0A`, boxShadow: "0 2px 8px rgba(12,35,64,0.05)" }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.transform = "translateY(-4px)";
                  (e.currentTarget as HTMLElement).style.boxShadow = "0 16px 36px rgba(12,35,64,0.1)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
                  (e.currentTarget as HTMLElement).style.boxShadow = "0 2px 8px rgba(12,35,64,0.05)";
                }}
              >
                <div
                  className="w-12 h-12 rounded-2xl flex items-center justify-center mb-5"
                  style={{ backgroundColor: bg }}
                >
                  <Icon size={22} style={{ color }} />
                </div>
                <div className="text-xs font-bold uppercase tracking-wider mb-2" style={{ color }}>
                  {tag}
                </div>
                <h3
                  className="text-lg font-bold mb-3"
                  style={{ fontFamily: "'Fraunces', serif", color: C.navy }}
                >
                  {title}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: "#4A6070" }}>{desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── HOW IT WORKS ────────────────────────────────────── */}
      <section
        id="como-funciona"
        className="py-24 px-5 relative overflow-hidden"
        style={{ backgroundColor: C.navy }}
      >
        {/* Dot grid texture */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.055) 1px, transparent 0)",
            backgroundSize: "28px 28px",
          }}
        />
        {/* Warm gradient wash */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: `radial-gradient(ellipse at 50% 0%, ${C.ocean}80 0%, transparent 70%)`,
          }}
        />

        <div className="max-w-5xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <span
              className="inline-block text-xs font-bold uppercase tracking-widest px-3 py-1.5 rounded-full mb-4"
              style={{ backgroundColor: `${C.orange}28`, color: C.orange }}
            >
              Simples assim
            </span>
            <h2
              className="text-3xl lg:text-4xl font-bold text-white"
              style={{ fontFamily: "'Fraunces', serif" }}
            >
              Como Funciona
            </h2>
            <p className="mt-3 text-base" style={{ color: "#7EA8C0" }}>
              Três passos para ter o mar de Manguinhos na sua cozinha.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8 relative">
            {/* Connector dashes — desktop */}
            <div
              className="hidden md:block absolute"
              style={{
                top: 34,
                left: "calc(33.33% + 24px)",
                right: "calc(33.33% + 24px)",
                height: 1,
                backgroundImage: `repeating-linear-gradient(90deg, ${C.orange}40 0, ${C.orange}40 8px, transparent 8px, transparent 16px)`,
              }}
            />

            {[
              {
                n: "01",
                title: "Baixe o APK",
                desc: "Baixe o arquivo APK pelo nosso link seguro no Google Drive. Gratuito, sem cadastro em loja de aplicativos — funciona em qualquer Android.",
              },
              {
                n: "02",
                title: "Escolha o Pescado",
                desc: "Veja o pescado do dia diretamente do barco de um pescador local, em tempo real, conforme as embarcações chegam ao porto de Manguinhos.",
              },
              {
                n: "03",
                title: "Receba em Casa",
                desc: "Selecione o corte ideal — inteiro, limpo ou em filé — e receba com entrega hiperlocal na sua casa aqui em Serra, ES.",
              },
            ].map(({ n, title, desc }, i) => (
              <motion.div
                key={n}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: i * 0.14 }}
                className="relative"
              >
                {/* Ghost number */}
                <div
                  style={{
                    fontSize: 88,
                    fontWeight: 900,
                    lineHeight: 1,
                    color: `${C.orange}16`,
                    fontFamily: "'Fraunces', serif",
                    marginBottom: -40,
                    userSelect: "none",
                    letterSpacing: "-0.02em",
                  }}
                >
                  {n}
                </div>
                {/* Step circle */}
                <div
                  className="w-11 h-11 rounded-full flex items-center justify-center text-white font-bold text-sm mb-5"
                  style={{ backgroundColor: C.orange }}
                >
                  {parseInt(n)}
                </div>
                <h3
                  className="text-xl font-bold text-white mb-3"
                  style={{ fontFamily: "'Fraunces', serif" }}
                >
                  {title}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: "#7EA8C0" }}>{desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CTA BANNER ──────────────────────────────────────── */}
      <section
        id="download"
        className="py-20 px-5 text-center relative overflow-hidden"
        style={{ backgroundColor: C.orange }}
      >
        {/* Decorative circles */}
        <div
          className="absolute -top-20 -right-20 rounded-full pointer-events-none"
          style={{ width: 280, height: 280, backgroundColor: "rgba(255,255,255,0.08)" }}
        />
        <div
          className="absolute -bottom-24 -left-14 rounded-full pointer-events-none"
          style={{ width: 240, height: 240, backgroundColor: "rgba(255,255,255,0.06)" }}
        />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65 }}
          className="max-w-2xl mx-auto relative z-10"
        >
          <div className="text-5xl mb-5">🐟</div>
          <h2
            className="text-3xl lg:text-4xl font-bold text-white mb-4"
            style={{ fontFamily: "'Fraunces', serif" }}
          >
            Pronto para comprar direto do pescador?
          </h2>
          <p className="mb-8 text-lg" style={{ color: "rgba(255,255,255,0.82)" }}>
            Baixe o app gratuitamente e apoie a pesca artesanal de Manguinhos.
          </p>
          <a
            href={APK_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-4 rounded-2xl font-bold text-lg no-underline shadow-xl transition-all duration-200 hover:-translate-y-0.5 hover:shadow-2xl"
            style={{ backgroundColor: C.navy, color: "white" }}
          >
            <Download size={22} />
            Download Gratuito do APK
            <ExternalLink size={16} style={{ opacity: 0.7 }} />
          </a>
          <p
            className="mt-4 flex items-center justify-center gap-1.5 text-sm"
            style={{ color: "rgba(255,255,255,0.58)" }}
          >
            <ShieldCheck size={14} />
            Hospedado com segurança no Google Drive
          </p>
        </motion.div>
      </section>

      <section className="py-12 px-5">
        <div className="max-w-3xl mx-auto rounded-[2rem] border border-slate-200 bg-white/90 p-6 shadow-lg">
          <div>
            <p className="text-sm font-semibold text-slate-900">Banca de Peixe de Manguinhos</p>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Visite nossa localização física em Manguinhos: um ponto de encontro para pescadores e compradores diretos. Encontre peixes frescos e frutos do mar da comunidade local.
            </p>
          </div>
        </div>
      </section>

      <section className="px-5 pb-16">
        <div className="max-w-5xl mx-auto">
          <MapaManguinhos />
        </div>
      </section>

      {/* ─── FOOTER ──────────────────────────────────────────── */}
      <footer className="py-14 px-5" style={{ backgroundColor: C.navy }}>
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between gap-10">
            {/* Brand */}
            <div style={{ maxWidth: 288 }}>
              <div className="flex items-center gap-2.5 mb-4">
                <div
                  className="w-9 h-9 rounded-xl flex items-center justify-center text-lg"
                  style={{ backgroundColor: C.orange }}
                >
                  🐟
                </div>
                <span
                  className="font-bold text-white text-base"
                  style={{ fontFamily: "'Fraunces', serif" }}
                >
                  Maré de Manguinhos
                </span>
              </div>
              <p className="text-sm leading-relaxed" style={{ color: "#5A7A8E" }}>
                Plataforma de entrega hiperlocal de peixes e frutos do mar frescos em Manguinhos, Serra – ES.
              </p>
            </div>

            <div className="flex flex-wrap gap-12">
              <div>
                <div
                  className="text-xs font-bold uppercase tracking-widest mb-4"
                  style={{ color: C.orange }}
                >
                  Institucional
                </div>
                {["Associação de Pescadores", "Sobre o Projeto", "Contato"].map((l) => (
                  <div
                    key={l}
                    className="text-sm py-1 cursor-pointer transition-colors duration-150"
                    style={{ color: "#5A7A8E" }}
                    onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = "white")}
                    onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = "#5A7A8E")}
                  >
                    {l}
                  </div>
                ))}
              </div>
              <div>
                <div
                  className="text-xs font-bold uppercase tracking-widest mb-4"
                  style={{ color: C.orange }}
                >
                  Apoio Institucional
                </div>
                {["Prefeitura de Serra", "SEBRAE/ES", "Governo do ES"].map((l) => (
                  <div key={l} className="text-sm py-1" style={{ color: "#5A7A8E" }}>
                    {l}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div
            className="mt-10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-3"
            style={{ borderTop: "1px solid rgba(255,255,255,0.07)" }}
          >
            <p className="text-xs text-center sm:text-left" style={{ color: "#364F60" }}>
              © 2026 Maré de Manguinhos · Desenvolvido em parceria com a comunidade pesqueira de
              Manguinhos, Serra – ES.
            </p>
            <p className="text-xs whitespace-nowrap" style={{ color: "#364F60" }}>
              🤝 Apoiando a pesca artesanal local
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
