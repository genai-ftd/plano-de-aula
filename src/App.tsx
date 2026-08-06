import { useEffect, useRef, useState } from "react"
import Sparkles from "lucide-react/dist/esm/icons/sparkles.js"
import BookOpen from "lucide-react/dist/esm/icons/book-open.js"
import Brain from "lucide-react/dist/esm/icons/brain.js"
import Users from "lucide-react/dist/esm/icons/users.js"
import FileDown from "lucide-react/dist/esm/icons/file-down.js"
import LayoutList from "lucide-react/dist/esm/icons/layout-list.js"
import Wand2 from "lucide-react/dist/esm/icons/wand-2.js"
import Accessibility from "lucide-react/dist/esm/icons/accessibility.js"
import ChevronDown from "lucide-react/dist/esm/icons/chevron-down.js"
import ChevronRight from "lucide-react/dist/esm/icons/chevron-right.js"
import Pencil from "lucide-react/dist/esm/icons/pencil.js"
import Save from "lucide-react/dist/esm/icons/save.js"
import History from "lucide-react/dist/esm/icons/history.js"
import RefreshCw from "lucide-react/dist/esm/icons/refresh-cw.js"
import FileText from "lucide-react/dist/esm/icons/file-text.js"
import Copy from "lucide-react/dist/esm/icons/copy.js"
import ArrowRight from "lucide-react/dist/esm/icons/arrow-right.js"
import Menu from "lucide-react/dist/esm/icons/menu.js"
import X from "lucide-react/dist/esm/icons/x.js"
import CheckCircle2 from "lucide-react/dist/esm/icons/check-circle-2.js"
import HelpCircle from "lucide-react/dist/esm/icons/help-circle.js"
import Instagram from "lucide-react/dist/esm/icons/instagram.js"
import Youtube from "lucide-react/dist/esm/icons/youtube.js"
import Linkedin from "lucide-react/dist/esm/icons/linkedin.js"

import ionicaLogo from "@/imports/image.png"
import { BorderBeam } from "@/components/ui/border-beam"
import heroCardScreenshot from "@/assets/screenshots/hero-card.png"
import passo1Screenshot from "@/assets/screenshots/passo-1-preparar.png"
import passo2Screenshot from "@/assets/screenshots/passo-2-definir.png"
import passo3Screenshot from "@/assets/screenshots/passo-3-adaptar.png"
import perfilScreenshot from "@/assets/screenshots/criar-perfil-aprendizagem.png"
import planoGeradoScreenshot from "@/assets/screenshots/plano-gerado-historico.png"

/* MARKER-MAKE-KIT-INVOKED */

// ─── External destinations ────────────────────────────────────────────────────
const APP_URL = "https://planodeaula.souionica.com.br/"
const HELP_URL =
  "https://centraldeajuda.souionica.com.br/blog/2026/07/31/como-criar-e-gerenciar-um-plano-de-aula-com-ia/"
const HELP_CENTER_URL = "https://centraldeajuda.souionica.com.br/"
const IONICA_URL = "https://ola.souionica.com.br/"
const FAQ_URL = "https://ola.souionica.com.br/faq/"
const FTD_URL = "https://www.ftd.com.br/"

// Primary call-to-action colour (iônica purple), replacing the previous orange.
const CTA_BG = "var(--ions-secondary)"
const CTA_SHADOW = "0 8px 24px rgba(134,0,244,0.28)"

// ─── Scroll reveal hook ───────────────────────────────────────────────────────
function useScrollReveal() {
  useEffect(() => {
    const elements = document.querySelectorAll(".reveal")
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible")
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12 }
    )
    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])
}

// ─── Screenshot Card ──────────────────────────────────────────────────────────
// Renders a real product screenshot with a beam animating around the border.
// The card shrink-wraps the image: when `maxWidth` is set it never scales past
// the image's own size, so the beam appears to trace the screenshot itself.
function ScreenshotCard({
  src,
  alt,
  width,
  height,
  maxWidth,
  eager = false,
}: {
  src: string
  alt: string
  width: number
  height: number
  maxWidth?: number
  eager?: boolean
}) {
  return (
    <div
      className="relative w-full overflow-hidden rounded-[8px] mx-auto"
      style={{ boxShadow: "0 24px 64px rgba(0,0,0,0.14)", maxWidth: maxWidth ?? "100%" }}
    >
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        className="block h-auto w-full rounded-[8px]"
      />
      <BorderBeam
        size={250}
        duration={10}
        borderWidth={2}
        colorFrom="var(--ions-primary)"
        colorTo="var(--ions-secondary)"
      />
    </div>
  )
}

// ─── Hero Mesh Gradient Background ───────────────────────────────────────────
// "Bloom Field" mesh gradient: one radial blob per palette colour, animated by
// a requestAnimationFrame clock so each blob drifts around its anchor point.
const MESH_GRAIN_LAYER =
  "url(\"data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' width='120' height='120'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%25' height='100%25' filter='url(%23n)' opacity='0.025'/></svg>\")"

const MESH_BLOBS = [
  { rgb: "209,51,201", cx: 65.58, cy: 46.03, stops: [10.28, 20.55, 30.83, 41.1], p1: 1.13, p2: 2.67 }, // Crimson
  { rgb: "92,8,160", cx: 28.38, cy: 73.04, stops: [12.81, 25.63, 38.44, 51.25], p1: 3.42, p2: 0.84 }, // Indigo
  { rgb: "231,104,0", cx: 52.62, cy: 18.32, stops: [17.01, 34.02, 51.04, 68.05], p1: 5.21, p2: 4.05 }, // Vermilion
  { rgb: "255,255,255", cx: 79.22, cy: 84.38, stops: [18.06, 36.13, 54.19, 72.25], p1: 2.02, p2: 5.76 }, // White
]

function HeroMeshGradient() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let raf = 0
    const startedAt = performance.now()

    const tick = (now: number) => {
      const t = (now - startedAt) / 1000
      const ph = t * 0.4
      const amt = 0.5

      const layers = MESH_BLOBS.map((b) => {
        const dx = (Math.sin(ph * 0.55 + b.p1) - Math.sin(b.p1)) * 14 * amt
        const dy = (Math.sin(ph * 0.43 + b.p2) - Math.sin(b.p2)) * 14 * amt
        const cx = b.cx + dx
        const cy = b.cy + dy
        const [s1, s2, s3, s4] = b.stops
        return `radial-gradient(circle at ${cx}% ${cy}%, rgba(${b.rgb},1) 0%, rgba(${b.rgb},0.844) ${s1}%, rgba(${b.rgb},0.5) ${s2}%, rgba(${b.rgb},0.156) ${s3}%, rgba(${b.rgb},0) ${s4}%)`
      })

      if (ref.current) {
        ref.current.style.backgroundImage = [MESH_GRAIN_LAYER, ...layers].join(", ")
      }

      raf = requestAnimationFrame(tick)
    }

    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [])

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0"
      style={{
        backgroundColor: "#FFFFFF",
        backgroundSize: "120px 120px, auto, auto, auto, auto",
        backgroundBlendMode: "overlay, normal, normal, normal, normal",
      }}
    />
  )
}

// ─── FAQ Item ─────────────────────────────────────────────────────────────────
function FaqItem({ question, answer }: { question: string; answer: string }) {
  const [open, setOpen] = useState(false)
  return (
    <div
      className="border rounded-2xl overflow-hidden transition-all"
      style={{ borderColor: "var(--ions-neutral-200)" }}
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-6 py-5 text-left transition-colors"
        style={{
          background: open ? "var(--ions-neutral-100)" : "#fff",
          fontFamily: '"Plus Jakarta Sans", sans-serif',
        }}
      >
        <span
          className="body-desktop--mobile-font-body-lg-semibold pr-4"
          style={{ color: "var(--ions-neutral-900)" }}
        >
          {question}
        </span>
        <ChevronDown
          size={20}
          className="flex-shrink-0 transition-transform duration-300"
          style={{
            color: "var(--ions-neutral-700)",
            transform: open ? "rotate(180deg)" : "rotate(0deg)",
          }}
        />
      </button>
      <div className={`faq-content ${open ? "open" : ""}`}>
        <div>
          <p
            className="body-desktop--mobile-font-body-lg-regular px-6 py-5 border-t"
            style={{ borderColor: "var(--ions-neutral-200)", color: "var(--ions-neutral-700)" }}
          >
            {answer}
          </p>
        </div>
      </div>
    </div>
  )
}

// ─── Navbar ───────────────────────────────────────────────────────────────────
function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener("scroll", onScroll)
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const navItems = [
    { label: "Benefícios", href: "#beneficios" },
    { label: "Como funciona", href: "#como-funciona" },
    { label: "Perfis", href: "#perfis" },
    { label: "FAQ", href: "#faq" },
  ]

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        // Scrolled: solid glass bar. At the top: a soft white scrim that fades
        // downward so the logo and nav links stay legible over the gradient.
        background: scrolled
          ? "rgba(255,252,255,0.92)"
          : "linear-gradient(to bottom, rgba(255,252,255,0.85), rgba(255,252,255,0.55) 55%, rgba(255,252,255,0))",
        backdropFilter: scrolled ? "blur(16px)" : "blur(4px)",
        borderBottom: scrolled ? `1px solid var(--ions-neutral-200)` : "1px solid transparent",
      }}
    >
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center">
          <img
            src={ionicaLogo}
            alt="iônica"
            style={{ height: 32, width: "auto", objectFit: "contain" }}
          />
        </div>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="body-desktop--mobile-font-body-sm-regular transition-colors"
              style={{ color: "var(--ions-neutral-700)" }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "var(--ions-neutral-900)")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "var(--ions-neutral-700)")}
            >
              {item.label}
            </a>
          ))}
        </div>

        {/* CTA + help */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href={HELP_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Central de Ajuda: como criar um plano de aula"
            title="Como criar um plano de aula (Central de Ajuda)"
            className="flex items-center justify-center w-10 h-10 rounded-full border transition-all hover:shadow-md"
            style={{
              borderColor: "var(--ions-neutral-200)",
              background: "#fff",
              color: "var(--ions-secondary)",
            }}
          >
            <HelpCircle size={20} />
          </a>
          <a
            href={APP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-5 py-2.5 rounded-full font-semibold text-sm transition-all hover:opacity-90 hover:shadow-lg"
            style={{
              background: CTA_BG,
              color: "#fff",
              fontFamily: '"Plus Jakarta Sans", sans-serif',
            }}
          >
            Começar agora
            <ArrowRight size={15} />
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
          style={{ color: "var(--ions-neutral-900)" }}
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div
          className="md:hidden border-t px-6 py-4 space-y-4"
          style={{ background: "var(--ions-neutral-50)", borderColor: "var(--ions-neutral-200)" }}
        >
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="block body-desktop--mobile-font-body-lg-regular"
              style={{ color: "var(--ions-neutral-700)" }}
            >
              {item.label}
            </a>
          ))}
          <a
            href={HELP_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMobileOpen(false)}
            className="flex items-center gap-2 body-desktop--mobile-font-body-lg-regular"
            style={{ color: "var(--ions-secondary)" }}
          >
            <HelpCircle size={18} />
            Central de Ajuda
          </a>
          <a
            href={APP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="block text-center px-5 py-2.5 rounded-full font-semibold text-sm"
            style={{
              background: CTA_BG,
              color: "#fff",
              fontFamily: '"Plus Jakarta Sans", sans-serif',
            }}
          >
            Começar agora
          </a>
        </div>
      )}
    </nav>
  )
}

// ─── App ──────────────────────────────────────────────────────────────────────
export default function App() {
  useScrollReveal()

  const [activeStep, setActiveStep] = useState(1)

  const steps = [
    {
      n: 1,
      label: "Preparar",
      desc: "Escolha o ano ou série, o componente curricular, a quantidade de aulas e a duração de cada uma delas.",
    },
    {
      n: 2,
      label: "Definir",
      desc: "Defina o tema da aula e, se desejar, adicione habilidades da BNCC para complementar seu planejamento.",
    },
    {
      n: 3,
      label: "Adaptar",
      desc: "Adeque o plano com recursos pedagógicos e Perfis de aprendizagem para atender às necessidades da turma.",
    },
  ]

  // Real product screenshots per step, with intrinsic dimensions (avoids layout shift).
  const stepShots = [
    { src: passo1Screenshot, w: 1331, h: 681 },
    { src: passo2Screenshot, w: 1333, h: 774 },
    { src: passo3Screenshot, w: 1335, h: 658 },
  ]

  const featureGrid = [
    { icon: Pencil, title: "editar", desc: "Faça ajustes diretamente no texto" },
    { icon: Save, title: "salvar", desc: "Crie sua biblioteca pessoal de planos" },
    { icon: History, title: "histórico", desc: "Todos os planos gerados ficam organizados automaticamente" },
    { icon: RefreshCw, title: "gerar novamente", desc: "Solicite uma nova versão mantendo a anterior salva" },
    { icon: FileText, title: "exportar", desc: "Baixe seu plano em PDF ou .docx para edição e impressão" },
    { icon: Copy, title: "duplicar", desc: "Crie rapidamente uma cópia de qualquer plano salvo" },
  ]

  const faqItems = [
    {
      q: "Como acesso o Plano de aula?",
      a: "Na página inicial da iônica, vá em Inteligência iônica e selecione Criar plano de aula. A ferramenta será aberta em uma nova aba para você começar o planejamento.",
    },
    {
      q: "Quais informações preciso preencher?",
      a: "Informe o ano ou série, o componente curricular, a quantidade de aulas, duração e o tema da aula. Se desejar, você também pode adicionar habilidades da BNCC e recursos para personalizar e adaptar o plano.",
    },
    {
      q: "Os Perfis de aprendizagem são obrigatórios?",
      a: "Não. Eles são opcionais. Porém se você optar por adaptar o plano, será necessário adicionar pelo menos um perfil para continuar.",
    },
    {
      q: "Posso editar o plano depois que ele for criado?",
      a: "Sim. Você pode revisar, ajustar e complementar o plano diretamente na tela antes de salvar ou exportar.",
    },
    {
      q: "Onde ficam os planos criados?",
      a: "Todos os planos gerados ficam disponíveis no Histórico. Os planos favoritados podem ser encontrados na aba Salvos.",
    },
    {
      q: "Posso criar diferentes versões do mesmo plano?",
      a: "Sim. Use a opção Gerar novamente para criar uma nova versão do plano ou Duplicar para fazer uma cópia editável de um plano já salvo.",
    },
    {
      q: "Posso exportar o plano?",
      a: "Sim. Você pode exportar seus planos em PDF ou DOCX para imprimir, editar ou compartilhar quando quiser.",
    },
    {
      q: "Existe algum limite para gerar planos de aula?",
      a: "Sim. Atualmente, cada professor(a) pode gerar até 20 planos por dia. Caso você esteja próximo do limite, eu te avisarei.",
    },
    {
      q: "O plano de aula será conectado aos materiais da FTD?",
      a: "Não. Nesta primeira versão, os planos de aula são gerados a partir das informações fornecidas por você e dos recursos da Inteligência iônica, sem integração direta com os materiais didáticos da FTD.",
    },
  ]

  return (
    <div style={{ background: "var(--ions-neutral-50)" }}>
      <Navbar />

      {/* ── HERO ─────────────────────────────────────────────────────────────── */}
      <section id="hero" className="relative pt-32 pb-24 px-6 overflow-hidden">
        <HeroMeshGradient />
        {/* Contrast scrim: darkens the top-left text zone (where the gradient can
            drift toward white) just enough that white copy always stays legible,
            fading out fast so the gradient stays vivid on the right and centre. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[1]"
          style={{
            background:
              "radial-gradient(130% 120% at 0% 0%, rgba(40,8,54,0.46) 0%, rgba(40,8,54,0.20) 32%, rgba(40,8,54,0) 62%)",
          }}
        />
        {/* Smooth fade from the gradient into the white sections below */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-40 z-[2]"
          style={{ background: "linear-gradient(to bottom, rgba(255,252,255,0), var(--ions-neutral-50))" }}
        />
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left */}
            <div>
              <h1
                className="headings-desktop-font-heading-xxl-extrabold mb-6 reveal reveal-delay-1"
                style={{ color: "#fff", lineHeight: 1.15, textShadow: "0 2px 18px rgba(0,0,0,0.18)" }}
              >
                planeje aulas completas em minutos com a{" "}
                <span
                  style={{
                    background: "#FFE1B0",
                    color: "var(--ions-neutral-900)",
                    borderRadius: "0.35em",
                    padding: "0.04em 0.3em",
                    WebkitBoxDecorationBreak: "clone",
                    boxDecorationBreak: "clone",
                  }}
                >
                  inteligência iônica
                </span>
              </h1>

              <p
                className="body-desktop--mobile-font-body-lg-regular mb-10 reveal reveal-delay-2"
                style={{ color: "rgba(255,255,255,0.94)", maxWidth: 480, textShadow: "0 1px 12px rgba(0,0,0,0.16)" }}
              >
                Crie, personalize e adapte planos de aula com mais agilidade. A Inteligência iônica organiza o
                planejamento para que você tenha mais tempo para ensinar e acompanhar suas turmas.
              </p>

              <div className="flex flex-wrap gap-4 mb-12 reveal reveal-delay-3">
                <a
                  href={APP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-7 py-3.5 rounded-full font-semibold text-base transition-all hover:opacity-90 hover:shadow-xl"
                  style={{
                    background: CTA_BG,
                    color: "#fff",
                    fontFamily: '"Plus Jakarta Sans", sans-serif',
                    boxShadow: CTA_SHADOW,
                  }}
                >
                  Criar plano de aula
                  <ArrowRight size={18} />
                </a>
                <a
                  href="#como-funciona"
                  className="flex items-center gap-2 px-7 py-3.5 rounded-full font-semibold text-base transition-all hover:shadow-md"
                  style={{
                    color: "var(--ions-secondary)",
                    background: "#fff",
                    fontFamily: '"Plus Jakarta Sans", sans-serif',
                    boxShadow: "0 6px 20px rgba(0,0,0,0.10)",
                  }}
                >
                  Saber como funciona
                  <ChevronRight size={18} />
                </a>
              </div>

              {/* Feature tags */}
              <div className="flex flex-wrap gap-3 reveal reveal-delay-4">
                {[
                  { icon: Brain, label: "IA" },
                  { icon: BookOpen, label: "BNCC" },
                  { icon: Users, label: "Perfis de aprendizagem" },
                  { icon: FileDown, label: "Baixe em .PDF e .DOCX" },
                ].map(({ icon: Icon, label }) => (
                  <div
                    key={label}
                    className="flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium"
                    style={{
                      border: "1px solid rgba(255,255,255,0.7)",
                      background: "rgba(255,255,255,0.94)",
                      color: "var(--ions-neutral-900)",
                      fontFamily: '"Plus Jakarta Sans", sans-serif',
                      boxShadow: "0 4px 14px rgba(40,8,54,0.14)",
                    }}
                  >
                    <Icon size={14} style={{ color: "var(--ions-secondary)" }} />
                    {label}
                  </div>
                ))}
              </div>
            </div>

            {/* Right — hero card screenshot */}
            <div className="relative reveal reveal-delay-2 flex justify-center">
              <div className="relative w-full" style={{ maxWidth: 440 }}>
                <ScreenshotCard
                  src={heroCardScreenshot}
                  alt="Card Criar plano de aula — crie planos personalizados por ano, tema, componente e perfil"
                  width={376}
                  height={136}
                  eager
                />
                {/* Floating badges */}
                <div
                  className="absolute -top-4 -right-4 flex items-center gap-2 px-4 py-2 rounded-2xl shadow-lg border"
                  style={{
                    background: "#fff",
                    borderColor: "var(--ions-neutral-200)",
                    fontFamily: '"Plus Jakarta Sans", sans-serif',
                  }}
                >
                  <Sparkles size={16} style={{ color: "var(--ions-secondary)" }} />
                  <span
                    className="caption-desktop--mobile-font-caption-sm-semibold"
                    style={{ color: "var(--ions-secondary)" }}
                  >
                    IA integrada
                  </span>
                </div>
                <div
                  className="absolute -bottom-4 -left-4 flex items-center gap-2 px-4 py-2 rounded-2xl shadow-lg border"
                  style={{
                    background: "#fff",
                    borderColor: "var(--ions-neutral-200)",
                    fontFamily: '"Plus Jakarta Sans", sans-serif',
                  }}
                >
                  <CheckCircle2 size={16} style={{ color: "var(--ions-primary)" }} />
                  <span
                    className="caption-desktop--mobile-font-caption-sm-semibold"
                    style={{ color: "var(--ions-neutral-900)" }}
                  >
                    Alinhado à BNCC
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── BENEFITS ──────────────────────────────────────────────────────────── */}
      <section id="beneficios" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 reveal">
            <h2
              className="headings-desktop-font-heading-lg-extrabold mb-4"
              style={{ color: "var(--ions-neutral-900)" }}
            >
              menos tempo organizando.{" "}
              <span
                style={{
                  background: "var(--ions-primary-light)",
                  color: "var(--ions-primary-dark)",
                  borderRadius: "0.35em",
                  padding: "0.04em 0.3em",
                  WebkitBoxDecorationBreak: "clone",
                  boxDecorationBreak: "clone",
                }}
              >
                mais tempo ensinando
              </span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: LayoutList,
                title: "planejamento guiado",
                desc: "Crie seu plano de aula em poucos passos com uma jornada simples e organizada",
                delay: "reveal-delay-1",
              },
              {
                icon: Wand2,
                title: "IA como ponto de partida",
                desc: "Receba uma sugestão inicial de plano e faça ajustes que fizerem sentido para sua turma",
                delay: "reveal-delay-2",
              },
              {
                icon: Accessibility,
                title: "planejamento adaptado",
                desc: "Personalize suas aulas considerando diferentes perfis de aprendizagem e necessidades da turma",
                delay: "reveal-delay-3",
              },
            ].map(({ icon: Icon, title, desc, delay }) => (
              <div
                key={title}
                className={`p-8 rounded-2xl border group transition-all hover:shadow-xl hover:-translate-y-1 reveal ${delay}`}
                style={{
                  background: "#fff",
                  borderColor: "var(--ions-neutral-200)",
                }}
              >
                <div
                  className="w-12 h-12 rounded-2xl flex items-center justify-center mb-6 transition-colors"
                  style={{ background: "var(--ions-primary-light)" }}
                >
                  <Icon size={24} style={{ color: "var(--ions-primary)" }} strokeWidth={1.5} />
                </div>
                <h3
                  className="headings-desktop-font-heading-sm-semibold mb-3"
                  style={{ color: "var(--ions-neutral-900)" }}
                >
                  {title}
                </h3>
                <p
                  className="body-desktop--mobile-font-body-lg-regular"
                  style={{ color: "var(--ions-neutral-700)" }}
                >
                  {desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ─────────────────────────────────────────────────────── */}
      <section
        id="como-funciona"
        className="py-24 px-6"
        style={{ background: "var(--ions-neutral-100)" }}
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 reveal">
            <span
              className="caption-desktop--mobile-font-caption-sm-semibold px-4 py-1.5 rounded-full inline-block mb-4"
              style={{
                background: "var(--ions-secondary-light)",
                color: "var(--ions-secondary)",
              }}
            >
              passo a passo
            </span>
            <h2
              className="headings-desktop-font-heading-lg-extrabold"
              style={{ color: "var(--ions-neutral-900)" }}
            >
              como criar um plano de aula
            </h2>
          </div>

          {/* Step tabs */}
          <div className="flex justify-center gap-0 mb-12 reveal">
            <div
              className="flex rounded-2xl border overflow-hidden"
              style={{ borderColor: "var(--ions-neutral-200)", background: "#fff" }}
            >
              {steps.map((s) => (
                <button
                  key={s.n}
                  onClick={() => setActiveStep(s.n)}
                  className="px-8 py-3 font-semibold text-sm transition-all"
                  style={{
                    background: activeStep === s.n ? CTA_BG : "transparent",
                    color: activeStep === s.n ? "#fff" : "var(--ions-neutral-700)",
                    fontFamily: '"Plus Jakarta Sans", sans-serif',
                    borderRight: s.n < 3 ? "1px solid var(--ions-neutral-200)" : "none",
                  }}
                >
                  {s.n}. {s.label}
                </button>
              ))}
            </div>
          </div>

          {/* Step content */}
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="reveal reveal-delay-1">
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center mb-6 font-bold text-lg"
                style={{
                  background: CTA_BG,
                  color: "#fff",
                  fontFamily: '"Plus Jakarta Sans", sans-serif',
                }}
              >
                {activeStep}
              </div>
              <h3
                className="headings-desktop-font-heading-md-semibold mb-4"
                style={{ color: "var(--ions-neutral-900)" }}
              >
                {steps[activeStep - 1].label}
              </h3>
              <p
                className="body-desktop--mobile-font-body-lg-regular mb-8"
                style={{ color: "var(--ions-neutral-700)", maxWidth: 400 }}
              >
                {steps[activeStep - 1].desc}
              </p>

              {/* Progress indicators */}
              <div className="flex gap-2 mb-10">
                {steps.map((s) => (
                  <button
                    key={s.n}
                    onClick={() => setActiveStep(s.n)}
                    className="h-1.5 rounded-full transition-all"
                    style={{
                      width: activeStep === s.n ? 32 : 12,
                      background: activeStep === s.n ? CTA_BG : "var(--ions-neutral-200)",
                    }}
                  />
                ))}
              </div>

              {activeStep === 3 && (
                <a
                  href={APP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-semibold text-base transition-all hover:opacity-90 hover:shadow-xl"
                  style={{
                    background: CTA_BG,
                    color: "#fff",
                    fontFamily: '"Plus Jakarta Sans", sans-serif',
                    boxShadow: CTA_SHADOW,
                  }}
                >
                  Criar plano de aula
                  <ArrowRight size={18} />
                </a>
              )}
            </div>

            {/* Real product screenshots */}
            <div className="reveal reveal-delay-2">
              <ScreenshotCard
                src={stepShots[activeStep - 1].src}
                alt={`Tela do passo ${activeStep} — ${steps[activeStep - 1].label}`}
                width={stepShots[activeStep - 1].w}
                height={stepShots[activeStep - 1].h}
                eager
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── PROFILES ─────────────────────────────────────────────────────────── */}
      <section id="perfis" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left */}
            <div className="reveal">
              <span
                className="caption-desktop--mobile-font-caption-sm-semibold px-4 py-1.5 rounded-full inline-block mb-6"
                style={{
                  background: "var(--ions-secondary-light)",
                  color: "var(--ions-secondary)",
                }}
              >
                personalização
              </span>
              <h2
                className="headings-desktop-font-heading-lg-extrabold mb-4"
                style={{ color: "var(--ions-neutral-900)" }}
              >
                planeje para diferentes formas de aprender
              </h2>
              <p
                className="body-desktop--mobile-font-body-lg-regular mb-10"
                style={{ color: "var(--ions-neutral-700)" }}
              >
                Com os Perfis de aprendizagem seus planos ficam mais alinhados às necessidades, ritmos e formas de
                aprender de cada turma.
              </p>

              <div className="space-y-4 mb-8">
                {[
                  {
                    icon: Users,
                    title: "criar perfis",
                    desc: "Cadastre perfis personalizados para diferentes contextos de aprendizagem",
                  },
                  {
                    icon: CheckCircle2,
                    title: "selecionar perfis",
                    desc: "Utilize um ou mais perfis durante a criação do plano",
                  },
                  {
                    icon: Brain,
                    title: "visualizar adaptações",
                    desc: "Consulte rapidamente as adaptações específicas para cada perfil",
                  },
                ].map(({ icon: Icon, title, desc }) => (
                  <div
                    key={title}
                    className="flex gap-4 p-5 rounded-2xl border"
                    style={{ borderColor: "var(--ions-neutral-200)", background: "#fff" }}
                  >
                    <div
                      className="w-10 h-10 rounded-xl flex-shrink-0 flex items-center justify-center"
                      style={{ background: "var(--ions-secondary-light)" }}
                    >
                      <Icon size={18} style={{ color: "var(--ions-secondary)" }} strokeWidth={1.5} />
                    </div>
                    <div>
                      <div
                        className="body-desktop--mobile-font-body-lg-semibold mb-1"
                        style={{ color: "var(--ions-neutral-900)" }}
                      >
                        {title}
                      </div>
                      <div
                        className="body-desktop--mobile-font-body-sm-regular"
                        style={{ color: "var(--ions-neutral-700)" }}
                      >
                        {desc}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Note */}
              <div
                className="flex gap-3 p-4 rounded-2xl border"
                style={{
                  background: "var(--ions-primary-light)",
                  borderColor: "var(--ions-primary)",
                }}
              >
                <Sparkles size={18} style={{ color: "var(--ions-primary)", flexShrink: 0, marginTop: 2 }} />
                <p
                  className="body-desktop--mobile-font-body-sm-regular"
                  style={{ color: "var(--ions-primary-dark)" }}
                >
                  A adaptação é opcional. Caso ela seja ativada durante a criação do plano, será necessário selecionar
                  pelo menos um Perfil de aprendizagem para continuar
                </p>
              </div>
            </div>

            {/* Right — real profile screen (modal print: card matches the image size) */}
            <div className="reveal reveal-delay-2">
              <ScreenshotCard
                src={perfilScreenshot}
                alt="Modal para criar perfil de aprendizagem"
                width={693}
                height={767}
                maxWidth={693}
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── AFTER THE PLAN ──────────────────────────────────────────────────── */}
      <section
        className="py-24 px-6"
        style={{ background: "var(--ions-neutral-100)" }}
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-4 reveal">
            <span
              className="caption-desktop--mobile-font-caption-sm-semibold px-4 py-1.5 rounded-full inline-block mb-6"
              style={{ background: "var(--ions-primary-light)", color: "var(--ions-primary-dark)" }}
            >
              depois que o plano estiver pronto...
            </span>
            <h2
              className="headings-desktop-font-heading-lg-extrabold"
              style={{ color: "var(--ions-neutral-900)" }}
            >
              continue trabalhando do seu jeito
            </h2>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center mt-12">
            {/* Feature grid */}
            <div className="grid grid-cols-2 gap-4 reveal reveal-delay-1">
              {featureGrid.map(({ icon: Icon, title, desc }) => (
                <div
                  key={title}
                  className="p-5 rounded-2xl border group transition-all hover:shadow-lg hover:-translate-y-0.5"
                  style={{
                    background: "#fff",
                    borderColor: "var(--ions-neutral-200)",
                  }}
                >
                  <div
                    className="w-9 h-9 rounded-xl flex items-center justify-center mb-4"
                    style={{ background: "var(--ions-primary-light)" }}
                  >
                    <Icon size={18} style={{ color: "var(--ions-primary)" }} strokeWidth={1.5} />
                  </div>
                  <div
                    className="body-desktop--mobile-font-body-lg-semibold mb-1"
                    style={{ color: "var(--ions-neutral-900)" }}
                  >
                    {title}
                  </div>
                  <div
                    className="body-desktop--mobile-font-body-sm-regular"
                    style={{ color: "var(--ions-neutral-700)" }}
                  >
                    {desc}
                  </div>
                </div>
              ))}
            </div>

            {/* Real generated plan screen */}
            <div className="reveal reveal-delay-2">
              <ScreenshotCard
                src={planoGeradoScreenshot}
                alt="Plano de aula gerado, tela de histórico"
                width={672}
                height={589}
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── FAQ ──────────────────────────────────────────────────────────────── */}
      <section id="faq" className="py-24 px-6" style={{ background: "var(--ions-neutral-100)" }}>
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-16 reveal">
            <h2
              className="headings-desktop-font-heading-lg-extrabold"
              style={{ color: "var(--ions-neutral-900)" }}
            >
              perguntas frequentes
            </h2>
          </div>
          <div className="space-y-3 reveal reveal-delay-1">
            {faqItems.map((item) => (
              <FaqItem key={item.q} question={item.q} answer={item.a} />
            ))}
          </div>
          <p
            className="body-desktop--mobile-font-body-lg-regular text-center mt-10 reveal reveal-delay-2"
            style={{ color: "var(--ions-neutral-700)" }}
          >
            Ainda tem dúvidas sobre o Plano de aula? Consulte o artigo{" "}
            <a
              href={HELP_URL}
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "var(--ions-secondary)", fontWeight: 600 }}
            >
              Como criar e gerenciar um Plano de Aula com IA
            </a>{" "}
            na minha Central de ajuda e descubra como aproveitar todos os recursos da ferramenta.
          </p>
        </div>
      </section>

      {/* ── FINAL CTA ────────────────────────────────────────────────────────── */}
      <section className="py-32 px-6 text-center" style={{ background: "var(--ions-neutral-50)" }}>
        <div className="max-w-3xl mx-auto reveal">
          <div
            className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-8"
            style={{ background: "var(--ions-primary-light)" }}
          >
            <Sparkles size={32} style={{ color: "var(--ions-primary)" }} />
          </div>
          <h2
            className="headings-desktop-font-heading-xl-extrabold mb-6"
            style={{ color: "var(--ions-neutral-900)" }}
          >
            o planejamento da sua próxima aula começa em poucos cliques
          </h2>
          <p
            className="body-desktop--mobile-font-body-lg-regular mb-10"
            style={{ color: "var(--ions-neutral-700)" }}
          >
            Crie planos de aula com mais agilidade, personalize conteúdos para suas turmas e organize seus
            planejamentos com o apoio da Inteligência iônica
          </p>
          <a
            href={APP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-10 py-4 rounded-full font-semibold text-lg transition-all hover:opacity-90 hover:shadow-2xl mb-6"
            style={{
              background: CTA_BG,
              color: "#fff",
              fontFamily: '"Plus Jakarta Sans", sans-serif',
              boxShadow: "0 12px 32px rgba(134,0,244,0.30)",
            }}
          >
            Criar meu primeiro plano
            <ArrowRight size={20} />
          </a>
          <p
            className="caption-desktop--mobile-font-caption-sm-regular"
            style={{ color: "var(--ions-neutral-500)" }}
          >
            Obrigada por fazer parte das primeiras escolas a experimentar essa novidade!
          </p>
        </div>
      </section>

      {/* ── FOOTER ───────────────────────────────────────────────────────────── */}
      <footer
        className="border-t pt-16 pb-8 px-6"
        style={{
          borderColor: "var(--ions-neutral-200)",
          background: "var(--ions-neutral-100)",
        }}
      >
        <div className="max-w-7xl mx-auto">
          <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr] mb-12">
            {/* Brand */}
            <div>
              <img
                src={ionicaLogo}
                alt="iônica"
                style={{ height: 30, width: "auto", objectFit: "contain" }}
                className="mb-5"
              />
              <p
                className="body-desktop--mobile-font-body-sm-regular mb-6"
                style={{ color: "var(--ions-neutral-700)", maxWidth: 320 }}
              >
                A Inteligência iônica ajuda educadores a planejar aulas completas em minutos, com o apoio da
                Inteligência Artificial e alinhamento à BNCC.
              </p>
              <div className="flex items-center gap-3">
                {[
                  { icon: Instagram, label: "Instagram", href: IONICA_URL },
                  { icon: Youtube, label: "YouTube", href: IONICA_URL },
                  { icon: Linkedin, label: "LinkedIn", href: IONICA_URL },
                ].map(({ icon: Icon, label, href }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="flex items-center justify-center w-9 h-9 rounded-full border transition-all hover:shadow-md"
                    style={{
                      borderColor: "var(--ions-neutral-200)",
                      background: "#fff",
                      color: "var(--ions-secondary)",
                    }}
                  >
                    <Icon size={17} />
                  </a>
                ))}
              </div>
            </div>

            {/* Produto */}
            <div>
              <div
                className="caption-desktop--mobile-font-caption-sm-semibold mb-4 uppercase"
                style={{ color: "var(--ions-neutral-900)", letterSpacing: "0.06em" }}
              >
                Produto
              </div>
              <ul className="space-y-3">
                {[
                  { label: "Criar plano de aula", href: APP_URL },
                  { label: "Conheça a iônica", href: IONICA_URL },
                  { label: "Perguntas frequentes", href: FAQ_URL },
                ].map((l) => (
                  <li key={l.label}>
                    <a
                      href={l.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="body-desktop--mobile-font-body-sm-regular transition-colors"
                      style={{ color: "var(--ions-neutral-700)" }}
                      onMouseEnter={(e) => (e.currentTarget.style.color = "var(--ions-secondary)")}
                      onMouseLeave={(e) => (e.currentTarget.style.color = "var(--ions-neutral-700)")}
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Suporte */}
            <div>
              <div
                className="caption-desktop--mobile-font-caption-sm-semibold mb-4 uppercase"
                style={{ color: "var(--ions-neutral-900)", letterSpacing: "0.06em" }}
              >
                Suporte
              </div>
              <ul className="space-y-3">
                {[
                  { label: "Central de Ajuda", href: HELP_CENTER_URL },
                  { label: "Como criar um plano com IA", href: HELP_URL },
                  { label: "FTD Educação", href: FTD_URL },
                ].map((l) => (
                  <li key={l.label}>
                    <a
                      href={l.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="body-desktop--mobile-font-body-sm-regular transition-colors"
                      style={{ color: "var(--ions-neutral-700)" }}
                      onMouseEnter={(e) => (e.currentTarget.style.color = "var(--ions-secondary)")}
                      onMouseLeave={(e) => (e.currentTarget.style.color = "var(--ions-neutral-700)")}
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Bottom bar */}
          <div
            className="border-t pt-6 flex flex-col md:flex-row items-center justify-between gap-3"
            style={{ borderColor: "var(--ions-neutral-200)" }}
          >
            <p
              className="caption-desktop--mobile-font-caption-sm-regular"
              style={{ color: "var(--ions-neutral-500)" }}
            >
              © {new Date().getFullYear()} iônica · Uma solução FTD Educação. Todos os direitos reservados.
            </p>
            <p
              className="caption-desktop--mobile-font-caption-sm-regular"
              style={{ color: "var(--ions-neutral-500)" }}
            >
              Inteligência Artificial pode cometer erros. Confira antes de levar para a sala de aula.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
