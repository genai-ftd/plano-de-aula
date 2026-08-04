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

import ionicaLogo from "@/imports/image.png"
import Passo1 from "@/imports/🖥️Passo1ContextoAnoSerieVazio/index"
import Passo2 from "@/imports/🖥️Passo2TematicaBnccSelecionado/index"
import Passo3 from "@/imports/🖥️Passo3AdaptacoesCriarPlanoInclusivoSelecionado/index"
import PerfilScreen from "@/imports/🖥️Passo3AdaptacoesCriarPerfilDeAprendizagemPreenchido/index"
import PlanoGerado from "@/imports/🖥️PlanoGeradoPerfilSelecionado14/index"

/* MARKER-MAKE-KIT-INVOKED */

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

// ─── Screen Mockup ────────────────────────────────────────────────────────────
// Scales a full-width (1366px) Figma-imported screen down to fit its container.
function ScreenMockup({ children, nativeH = 900 }: { children: React.ReactNode; nativeH?: number }) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState(0.44)

  useEffect(() => {
    const update = () => {
      if (containerRef.current) {
        setScale(containerRef.current.offsetWidth / 1366)
      }
    }
    update()
    const ro = new ResizeObserver(update)
    if (containerRef.current) ro.observe(containerRef.current)
    return () => ro.disconnect()
  }, [])

  const dispH = Math.round(nativeH * scale)

  return (
    <div
      ref={containerRef}
      style={{
        width: "100%",
        height: dispH,
        overflow: "hidden",
        borderRadius: 16,
        boxShadow: "0 24px 64px rgba(0,0,0,0.14)",
      }}
    >
      <div
        style={{
          width: 1366,
          height: nativeH,
          transform: `scale(${scale})`,
          transformOrigin: "top left",
          pointerEvents: "none",
        }}
      >
        {children}
      </div>
    </div>
  )
}

// ─── Browser Mockup ──────────────────────────────────────────────────────────
function BrowserMockup({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div
      className={`rounded-2xl overflow-hidden shadow-2xl border ${className}`}
      style={{
        borderColor: "var(--ions-neutral-200)",
        background: "var(--ions-neutral-50)",
      }}
    >
      <div
        className="flex items-center gap-2 px-4 py-3 border-b"
        style={{
          background: "var(--ions-neutral-100)",
          borderColor: "var(--ions-neutral-200)",
        }}
      >
        <span className="w-3 h-3 rounded-full" style={{ background: "var(--brand\\/tertiary-400, #ff6ba3)" }} />
        <span className="w-3 h-3 rounded-full" style={{ background: "var(--brand\\/primary-400, #ff9736)" }} />
        <span className="w-3 h-3 rounded-full" style={{ background: "var(--brand\\/feedback-success-400, #4caf50)" }} />
        <div
          className="flex-1 mx-4 rounded-full px-3 py-1 text-xs"
          style={{
            background: "var(--ions-neutral-200)",
            color: "var(--ions-neutral-700)",
            fontFamily: '"Plus Jakarta Sans", sans-serif',
          }}
        >
          app.ionica.com.br/plano-de-aula
        </div>
      </div>
      {children}
    </div>
  )
}

// ─── Hero Mockup ─────────────────────────────────────────────────────────────
function HeroMockup() {
  return (
    <BrowserMockup>
      <div className="p-6" style={{ background: "var(--ions-neutral-50)", minHeight: 380 }}>
        {/* Top bar */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <div
              className="headings-desktop-font-heading-sm-semibold mb-1"
              style={{ color: "var(--ions-neutral-900)" }}
            >
              Novo Plano de Aula
            </div>
            <div
              className="body-desktop--mobile-font-body-sm-regular"
              style={{ color: "var(--ions-neutral-700)" }}
            >
              Inteligência Iônica
            </div>
          </div>
          <div
            className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold"
            style={{
              background: "var(--ions-primary)",
              color: "#fff",
              fontFamily: '"Plus Jakarta Sans", sans-serif',
            }}
          >
            <Sparkles size={14} />
            Gerar com IA
          </div>
        </div>

        {/* Form fields */}
        <div className="grid grid-cols-2 gap-3 mb-4">
          {[
            { label: "Ano / Série", value: "9º Ano — Ensino Fundamental" },
            { label: "Disciplina", value: "Matemática" },
            { label: "Quantidade de aulas", value: "3 aulas" },
            { label: "Duração por aula", value: "50 minutos" },
          ].map((f) => (
            <div key={f.label}>
              <div
                className="caption-desktop--mobile-font-caption-sm-semibold mb-1"
                style={{ color: "var(--ions-neutral-700)" }}
              >
                {f.label}
              </div>
              <div
                className="px-3 py-2 rounded-lg border text-sm"
                style={{
                  background: "#fff",
                  borderColor: "var(--ions-neutral-200)",
                  color: "var(--ions-neutral-900)",
                  fontFamily: '"Plus Jakarta Sans", sans-serif',
                }}
              >
                {f.value}
              </div>
            </div>
          ))}
        </div>

        {/* Theme field */}
        <div className="mb-4">
          <div
            className="caption-desktop--mobile-font-caption-sm-semibold mb-1"
            style={{ color: "var(--ions-neutral-700)" }}
          >
            Tema da aula
          </div>
          <div
            className="px-3 py-2 rounded-lg border text-sm"
            style={{
              background: "#fff",
              borderColor: "var(--ions-primary)",
              color: "var(--ions-neutral-900)",
              fontFamily: '"Plus Jakarta Sans", sans-serif',
            }}
          >
            Equações do 2º grau e suas aplicações no cotidiano
          </div>
        </div>

        {/* BNCC tag row */}
        <div className="flex flex-wrap gap-2">
          {["EF09MA09", "EF09MA10"].map((code) => (
            <span
              key={code}
              className="px-3 py-1 rounded-full text-xs font-semibold"
              style={{
                background: "var(--ions-secondary-light)",
                color: "var(--ions-secondary)",
                fontFamily: '"Plus Jakarta Sans", sans-serif',
              }}
            >
              {code}
            </span>
          ))}
          <span
            className="px-3 py-1 rounded-full text-xs font-semibold"
            style={{
              background: "var(--ions-primary-light)",
              color: "var(--ions-primary-dark)",
              fontFamily: '"Plus Jakarta Sans", sans-serif',
            }}
          >
            + Adicionar habilidade
          </span>
        </div>
      </div>
    </BrowserMockup>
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
        background: scrolled ? "rgba(255,252,255,0.92)" : "transparent",
        backdropFilter: scrolled ? "blur(16px)" : "none",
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

        {/* CTA */}
        <div className="hidden md:block">
          <a
            href="#hero"
            className="flex items-center gap-2 px-5 py-2.5 rounded-full font-semibold text-sm transition-all hover:opacity-90 hover:shadow-lg"
            style={{
              background: "var(--ions-primary)",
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
            href="#hero"
            className="block text-center px-5 py-2.5 rounded-full font-semibold text-sm"
            style={{
              background: "var(--ions-primary)",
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
      desc: "Escolha o ano ou série, a disciplina, a quantidade de aulas e a duração de cada encontro.",
    },
    {
      n: 2,
      label: "Definir",
      desc: "Informe o tema da aula e, se desejar, vincule habilidades da BNCC para enriquecer o planejamento.",
    },
    {
      n: 3,
      label: "Adaptar",
      desc: "Selecione recursos pedagógicos e personalize o plano utilizando Perfis de Aprendizagem.",
    },
  ]

  const featureGrid = [
    { icon: Pencil, title: "Editar", desc: "Faça ajustes diretamente no texto." },
    { icon: Save, title: "Salvar", desc: "Crie sua biblioteca pessoal de planos." },
    { icon: History, title: "Histórico", desc: "Todos os planos gerados ficam organizados automaticamente." },
    { icon: RefreshCw, title: "Gerar novamente", desc: "Solicite uma nova versão mantendo a anterior salva." },
    { icon: FileText, title: "Exportar", desc: "Baixe seu plano em PDF ou .docx para edição e impressão." },
    { icon: Copy, title: "Duplicar", desc: "Crie rapidamente uma nova versão de qualquer plano salvo." },
  ]

  const faqItems = [
    {
      q: "Como acesso o Plano de Aula?",
      a: "Na página inicial da Iônica, clique em Inteligência Iônica e selecione Criar plano de aula. A ferramenta será aberta em uma nova aba.",
    },
    {
      q: "Quais informações preciso preencher?",
      a: "Basta informar ano ou série, disciplina, quantidade de aulas, duração, tema da aula e, opcionalmente, habilidades da BNCC e recursos para adaptação.",
    },
    {
      q: "Os Perfis de Aprendizagem são obrigatórios?",
      a: "Não. Eles são opcionais. Entretanto, caso você escolha adaptar o plano, será necessário selecionar pelo menos um perfil.",
    },
    {
      q: "Posso editar o plano depois que ele for criado?",
      a: "Sim. Todo o conteúdo pode ser ajustado diretamente na tela antes de ser salvo ou exportado.",
    },
    {
      q: "Onde ficam os planos criados?",
      a: "Todos os planos gerados são armazenados automaticamente no Histórico. Os favoritos podem ser organizados na aba Salvos.",
    },
    {
      q: "Posso criar diferentes versões do mesmo plano?",
      a: "Sim. Utilize a opção Gerar novamente para solicitar uma nova versão ou Duplicar para criar uma cópia editável de um plano salvo.",
    },
    {
      q: "Posso exportar o plano?",
      a: "Sim. Os planos podem ser exportados em PDF ou .docx para impressão, edição ou compartilhamento.",
    },
  ]

  return (
    <div style={{ background: "var(--ions-neutral-50)" }}>
      <Navbar />

      {/* ── HERO ─────────────────────────────────────────────────────────────── */}
      <section id="hero" className="pt-32 pb-24 px-6 overflow-hidden" style={{ background: "var(--ions-neutral-50)" }}>
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left */}
            <div>
              {/* Eyebrow */}
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 reveal"
                style={{
                  background: "var(--ions-primary-light)",
                  border: "1px solid var(--ions-primary)",
                }}
              >
                <Sparkles size={14} style={{ color: "var(--ions-primary)" }} />
                <span
                  className="caption-desktop--mobile-font-caption-sm-semibold"
                  style={{ color: "var(--ions-primary-dark)" }}
                >
                  Novo · Beta Exclusivo
                </span>
              </div>

              <h1
                className="headings-desktop-font-heading-xxl-extrabold mb-6 reveal reveal-delay-1"
                style={{ color: "var(--ions-neutral-900)", lineHeight: 1.15 }}
              >
                Planeje aulas completas em minutos com o apoio da{" "}
                <span style={{ color: "var(--ions-primary)" }}>Inteligência Artificial.</span>
              </h1>

              <p
                className="body-desktop--mobile-font-body-lg-regular mb-10 reveal reveal-delay-2"
                style={{ color: "var(--ions-neutral-700)", maxWidth: 480 }}
              >
                Crie, personalize e adapte seus planos de aula de forma simples e rápida. A Inteligência Iônica
                organiza a estrutura do planejamento para que você possa dedicar mais tempo ao que realmente importa:
                ensinar.
              </p>

              <div className="flex flex-wrap gap-4 mb-12 reveal reveal-delay-3">
                <a
                  href="#como-funciona"
                  className="flex items-center gap-2 px-7 py-3.5 rounded-full font-semibold text-base transition-all hover:opacity-90 hover:shadow-xl"
                  style={{
                    background: "var(--ions-primary)",
                    color: "#fff",
                    fontFamily: '"Plus Jakarta Sans", sans-serif',
                    boxShadow: "0 8px 24px rgba(255,117,0,0.28)",
                  }}
                >
                  Começar agora
                  <ArrowRight size={18} />
                </a>
                <a
                  href="#como-funciona"
                  className="flex items-center gap-2 px-7 py-3.5 rounded-full font-semibold text-base border transition-all hover:shadow-md"
                  style={{
                    borderColor: "var(--ions-neutral-200)",
                    color: "var(--ions-neutral-900)",
                    background: "#fff",
                    fontFamily: '"Plus Jakarta Sans", sans-serif',
                  }}
                >
                  Ver como funciona
                  <ChevronRight size={18} />
                </a>
              </div>

              {/* Feature tags */}
              <div className="flex flex-wrap gap-3 reveal reveal-delay-4">
                {[
                  { icon: Brain, label: "IA" },
                  { icon: BookOpen, label: "BNCC" },
                  { icon: Users, label: "Perfis de aprendizagem" },
                  { icon: FileDown, label: "Exportação em PDF e .docx" },
                ].map(({ icon: Icon, label }) => (
                  <div
                    key={label}
                    className="flex items-center gap-2 px-3 py-1.5 rounded-full border text-sm"
                    style={{
                      borderColor: "var(--ions-neutral-200)",
                      background: "#fff",
                      color: "var(--ions-neutral-700)",
                      fontFamily: '"Plus Jakarta Sans", sans-serif',
                    }}
                  >
                    <Icon size={14} style={{ color: "var(--ions-primary)" }} />
                    {label}
                  </div>
                ))}
              </div>
            </div>

            {/* Right — hero mockup */}
            <div className="relative reveal reveal-delay-2">
              <HeroMockup />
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
      </section>

      {/* ── BENEFITS ──────────────────────────────────────────────────────────── */}
      <section id="beneficios" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 reveal">
            <h2
              className="headings-desktop-font-heading-lg-extrabold mb-4"
              style={{ color: "var(--ions-neutral-900)" }}
            >
              Menos tempo organizando.{" "}
              <span style={{ color: "var(--ions-primary)" }}>Mais tempo ensinando.</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: LayoutList,
                title: "Planejamento guiado",
                desc: "Monte um plano completo seguindo um fluxo simples e intuitivo, dividido em etapas.",
                delay: "reveal-delay-1",
              },
              {
                icon: Wand2,
                title: "IA como ponto de partida",
                desc: "Receba uma primeira versão estruturada do plano e personalize cada detalhe conforme sua realidade.",
                delay: "reveal-delay-2",
              },
              {
                icon: Accessibility,
                title: "Planejamento adaptado",
                desc: "Considere diferentes perfis de aprendizagem para criar experiências mais inclusivas para suas turmas.",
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
              Passo a passo
            </span>
            <h2
              className="headings-desktop-font-heading-lg-extrabold"
              style={{ color: "var(--ions-neutral-900)" }}
            >
              Como funciona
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
                    background: activeStep === s.n ? "var(--ions-primary)" : "transparent",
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
                  background: "var(--ions-primary)",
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
                      background: activeStep === s.n ? "var(--ions-primary)" : "var(--ions-neutral-200)",
                    }}
                  />
                ))}
              </div>

              {activeStep === 3 && (
                <a
                  href="#"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-semibold text-base transition-all hover:opacity-90 hover:shadow-xl"
                  style={{
                    background: "var(--ions-primary)",
                    color: "#fff",
                    fontFamily: '"Plus Jakarta Sans", sans-serif',
                    boxShadow: "0 8px 24px rgba(255,117,0,0.25)",
                  }}
                >
                  Criar plano de aula
                  <ArrowRight size={18} />
                </a>
              )}
            </div>

            {/* Real Figma screen screenshots */}
            <div className="reveal reveal-delay-2">
              <ScreenMockup nativeH={920}>
                {activeStep === 1 && <Passo1 />}
                {activeStep === 2 && <Passo2 />}
                {activeStep === 3 && <Passo3 />}
              </ScreenMockup>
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
                Personalização
              </span>
              <h2
                className="headings-desktop-font-heading-lg-extrabold mb-4"
                style={{ color: "var(--ions-neutral-900)" }}
              >
                Personalize para diferentes realidades
              </h2>
              <p
                className="headings-desktop-font-heading-xs-regular mb-6"
                style={{ color: "var(--ions-neutral-900)" }}
              >
                Ensine considerando as necessidades de cada turma.
              </p>
              <p
                className="body-desktop--mobile-font-body-lg-regular mb-10"
                style={{ color: "var(--ions-neutral-700)" }}
              >
                Os Perfis de Aprendizagem permitem cadastrar características pedagógicas específicas dos estudantes ou
                das turmas, tornando o planejamento ainda mais contextualizado.
              </p>

              <div className="space-y-4 mb-8">
                {[
                  {
                    icon: Users,
                    title: "Criar perfis",
                    desc: "Cadastre perfis personalizados para diferentes contextos de aprendizagem.",
                  },
                  {
                    icon: CheckCircle2,
                    title: "Selecionar perfis",
                    desc: "Utilize um ou mais perfis durante a criação do plano.",
                  },
                  {
                    icon: Brain,
                    title: "Visualizar adaptações",
                    desc: "Consulte rapidamente as adaptações específicas para cada perfil.",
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
                  pelo menos um Perfil de Aprendizagem.
                </p>
              </div>
            </div>

            {/* Right — real profile screen */}
            <div className="reveal reveal-delay-2">
              <ScreenMockup nativeH={920}>
                <PerfilScreen />
              </ScreenMockup>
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
              Depois que o plano estiver pronto...
            </span>
            <h2
              className="headings-desktop-font-heading-lg-extrabold"
              style={{ color: "var(--ions-neutral-900)" }}
            >
              Continue trabalhando do seu jeito.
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
              <ScreenMockup nativeH={1000}>
                <PlanoGerado />
              </ScreenMockup>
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
              Perguntas frequentes
            </h2>
          </div>
          <div className="space-y-3 reveal reveal-delay-1">
            {faqItems.map((item) => (
              <FaqItem key={item.q} question={item.q} answer={item.a} />
            ))}
          </div>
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
            Seu próximo plano de aula começa aqui.
          </h2>
          <p
            className="body-desktop--mobile-font-body-lg-regular mb-10"
            style={{ color: "var(--ions-neutral-700)" }}
          >
            Experimente a nova Inteligência Iônica e descubra uma forma mais prática de planejar suas aulas,
            personalizar conteúdos e organizar seus planejamentos.
          </p>
          <a
            href="#"
            className="inline-flex items-center gap-2 px-10 py-4 rounded-full font-semibold text-lg transition-all hover:opacity-90 hover:shadow-2xl mb-6"
            style={{
              background: "var(--ions-primary)",
              color: "#fff",
              fontFamily: '"Plus Jakarta Sans", sans-serif',
              boxShadow: "0 12px 32px rgba(255,117,0,0.3)",
            }}
          >
            Criar meu primeiro plano
            <ArrowRight size={20} />
          </a>
          <p
            className="caption-desktop--mobile-font-caption-sm-regular"
            style={{ color: "var(--ions-neutral-500)" }}
          >
            Obrigado por fazer parte das primeiras escolas a construir esta experiência conosco.
          </p>
        </div>
      </section>

      {/* ── FOOTER ───────────────────────────────────────────────────────────── */}
      <footer
        className="border-t py-8 px-6"
        style={{
          borderColor: "var(--ions-neutral-200)",
          background: "var(--ions-neutral-100)",
        }}
      >
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center">
            <img
              src={ionicaLogo}
              alt="iônica"
              style={{ height: 28, width: "auto", objectFit: "contain" }}
            />
          </div>
          <p
            className="caption-desktop--mobile-font-caption-sm-regular"
            style={{ color: "var(--ions-neutral-500)" }}
          >
            © {new Date().getFullYear()} Iônica. Todos os direitos reservados.
          </p>
        </div>
      </footer>
    </div>
  )
}
