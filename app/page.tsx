
"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

const WHATSAPP_MESSAGE =
  "Olá! Gostaria de solicitar um orçamento com a JKW Tech.";

const WHATSAPP = `https://wa.me/5542998584048?text=${encodeURIComponent(
  WHATSAPP_MESSAGE
)}`;

const SITES_WHATSAPP_MESSAGE =
  "Olá! Tenho interesse em um site profissional a partir de R$ 999,00. Gostaria de conhecer as opções e condições de parcelamento.";
const SITES_WHATSAPP = `https://wa.me/5542998584048?text=${encodeURIComponent(
  SITES_WHATSAPP_MESSAGE
)}`;

const menuItems = [
  { label: "Início", href: "#inicio" },
  { label: "Serviços", href: "#servicos" },
  { label: "Empresa", href: "#empresa" },
  { label: "Como trabalhamos", href: "#processo" },
];

const services = [
  {
    number: "01",
    icon: "</>",
    title: "Aplicativos mobile",
    description:
      "Aplicativos para Android e iOS, pensados para resolver necessidades reais e aproximar sua empresa dos clientes.",
  },
  {
    number: "02",
    icon: "⌘",
    title: "Sistemas empresariais",
    description:
      "Sistemas personalizados para organizar informações, simplificar rotinas e apoiar a gestão do negócio.",
  },
  {
    number: "03",
    icon: "WEB",
    title: "Sites profissionais",
    description:
      "Sites modernos, responsivos e preparados para apresentar sua empresa com credibilidade no ambiente digital.",
  },
  {
    number: "04",
    icon: "▤",
    title: "Lojas virtuais",
    description:
      "Experiências de comércio eletrônico com catálogo de produtos, pedidos e integrações de pagamento.",
  },
  {
    number: "05",
    icon: "✳",
    title: "Inteligência artificial",
    description:
      "Assistentes, automações e integrações inteligentes para tornar processos mais práticos e eficientes.",
  },
  {
    number: "06",
    icon: "API",
    title: "Integrações e APIs",
    description:
      "Integração entre plataformas, sistemas e serviços para que suas ferramentas trabalhem em conjunto.",
  },
];

const steps = [
  {
    number: "01",
    title: "Entendemos sua necessidade",
    description:
      "Conversamos sobre sua ideia, seus objetivos e o que precisa ser resolvido.",
  },
  {
    number: "02",
    title: "Planejamos a solução",
    description:
      "Definimos funcionalidades, etapas e a melhor abordagem para o projeto.",
  },
  {
    number: "03",
    title: "Desenvolvemos e validamos",
    description:
      "Construímos a solução, testamos os recursos e ajustamos os detalhes.",
  },
];

function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
    setProductsOpen(false);
  };

  return (
    <main className="min-h-screen overflow-x-clip bg-white pt-[76px] text-[#10243e] lg:pt-[80px]">
      {/* CABEÇALHO FIXO */}
      <header className="fixed inset-x-0 top-0 z-[100] border-b border-slate-200/80 bg-white/95 shadow-md shadow-slate-900/5 backdrop-blur-xl">
        <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:h-[80px]">
          {/* LOGO */}
          <a
            href="#inicio"
            aria-label="JKW Tech Solutions - início"
            className="shrink-0"
            onClick={closeMenu}
          >
            <Image
              src="/logo-jkwtech.webp"
              alt="JKW Tech Solutions"
              width={440}
              height={150}
              priority
              className="h-10 w-auto object-contain sm:h-12 lg:h-14"
              sizes="(max-width: 640px) 160px, 230px"
            />
          </a>

          {/* MENU DESKTOP */}
          <nav className="hidden items-center gap-7 text-sm font-semibold text-slate-600 lg:flex">
            {menuItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="transition hover:text-[#0788dc]"
              >
                {item.label}
              </a>
            ))}

            <div className="relative">
              <button
                type="button"
                onClick={() => setProductsOpen((open) => !open)}
                aria-expanded={productsOpen}
                className="inline-flex items-center gap-2 transition hover:text-[#0788dc]"
              >
                Produtos
                <span className={`text-[10px] transition-transform ${productsOpen ? "rotate-180" : ""}`}>▾</span>
              </button>
              {productsOpen && (
                <div className="absolute left-0 top-full z-50 mt-4 w-56 overflow-hidden rounded-xl border border-slate-200 bg-white py-2 text-sm shadow-xl">
                  <a
                    href="/acheobra"
                    onClick={() => setProductsOpen(false)}
                    className="block px-4 py-3 font-semibold text-[#10243e] transition hover:bg-blue-50 hover:text-[#087bd5]"
                  >
                    Ache Obra <span className="float-right">→</span>
                  </a>
                </div>
              )}
            </div>
          </nav>

          {/* AÇÕES DO CABEÇALHO */}
          <div className="flex shrink-0 items-center gap-3">
            <a
              href={WHATSAPP}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl bg-[#087bd5] px-4 py-3 text-xs font-bold text-white shadow-lg shadow-blue-900/10 transition hover:-translate-y-0.5 hover:bg-[#0668b5] sm:px-5 sm:text-sm"
            >
              <span className="hidden sm:inline">Solicitar orçamento</span>
              <span className="sm:hidden">Orçamento</span>
            </a>

            {/* BOTÃO HAMBÚRGUER - CELULAR */}
            <button
              type="button"
              onClick={() => setMenuOpen((previous) => !previous)}
              aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-[#10243e] transition hover:border-[#0788dc] hover:text-[#0788dc] lg:hidden"
            >
              <span className="sr-only">
                {menuOpen ? "Fechar menu" : "Abrir menu"}
              </span>

              <span className="flex w-5 flex-col gap-[5px]">
                <span
                  className={`block h-0.5 w-5 rounded-full bg-current transition-all duration-200 ${
                    menuOpen ? "translate-y-[7px] rotate-45" : ""
                  }`}
                />
                <span
                  className={`block h-0.5 w-5 rounded-full bg-current transition-all duration-200 ${
                    menuOpen ? "opacity-0" : ""
                  }`}
                />
                <span
                  className={`block h-0.5 w-5 rounded-full bg-current transition-all duration-200 ${
                    menuOpen ? "-translate-y-[7px] -rotate-45" : ""
                  }`}
                />
              </span>
            </button>
          </div>
        </div>

        {/* MENU MOBILE */}
        {menuOpen && (
          <nav
            id="mobile-navigation"
            className="border-t border-slate-200 bg-white px-5 py-4 shadow-xl shadow-slate-900/10 lg:hidden"
          >
            <div className="mx-auto flex max-w-7xl flex-col">
              {menuItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={closeMenu}
                  className="border-b border-slate-100 py-4 text-sm font-semibold text-slate-700 transition last:border-b-0 hover:text-[#0788dc]"
                >
                  {item.label}
                </a>
              ))}

              <button
                type="button"
                onClick={() => setProductsOpen((open) => !open)}
                aria-expanded={productsOpen}
                className="flex w-full items-center justify-between border-b border-slate-100 py-4 text-left text-sm font-semibold text-slate-700 hover:text-[#0788dc]"
              >
                Produtos <span className={`transition-transform ${productsOpen ? "rotate-180" : ""}`}>▾</span>
              </button>
              {productsOpen && (
                <a
                  href="/acheobra"
                  onClick={closeMenu}
                  className="border-b border-slate-100 bg-blue-50 px-4 py-4 text-sm font-bold text-[#087bd5]"
                >
                  Ache Obra →
                </a>
              )}

              <a
                href="#contato"
                onClick={closeMenu}
                className="mt-3 rounded-xl bg-[#087bd5] px-5 py-3 text-center text-sm font-bold text-white transition hover:bg-[#0668b5]"
              >
                Solicitar orçamento
              </a>
            </div>
          </nav>
        )}
      </header>

      {/* HERO */}
      <section
        id="inicio"
        className="relative isolate scroll-mt-24 overflow-hidden bg-[#f7faff]"
      >
        <div className="pointer-events-none absolute -right-40 -top-40 -z-10 h-[620px] w-[620px] rounded-full bg-cyan-200/40 blur-[110px]" />
        <div className="pointer-events-none absolute -bottom-64 -left-40 -z-10 h-[500px] w-[500px] rounded-full bg-blue-100/70 blur-[100px]" />

        <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 py-20 md:grid-cols-[1.05fr_0.95fr] md:py-28">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-200 bg-white/80 px-4 py-2 text-[11px] font-extrabold tracking-[0.16em] text-[#087bd5] shadow-sm">
              <span className="h-2 w-2 rounded-full bg-cyan-500" />
              DESENVOLVIMENTO DE SITES E SOFTWARE'S
            </div>

            <h1 className="mt-7 max-w-2xl text-[2.8rem] font-extrabold leading-[1.08] tracking-[-0.045em] text-[#10243e] sm:text-6xl lg:text-[4.25rem]">
              Ideias que ganham vida através da{" "}
              <span className="bg-gradient-to-r from-[#087bd5] to-cyan-500 bg-clip-text text-transparent">
                tecnologia.
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-slate-600 sm:text-lg">
              Desenvolvemos aplicativos, sistemas, sites e soluções digitais
              personalizadas para empresas que desejam evoluir, inovar e
              trabalhar melhor.
            </p>

            <div className="mt-9 flex flex-wrap gap-3">
              <a
                href={WHATSAPP}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl bg-[#087bd5] px-7 py-4 text-sm font-bold text-white shadow-xl shadow-blue-900/15 transition hover:-translate-y-1 hover:bg-[#0668b5]"
              >
                Converse com a JKW Tech{" "}
                <span aria-hidden="true">→</span>
              </a>

              <a
                href="#portfolio"
                className="rounded-xl border border-slate-300 bg-white/70 px-7 py-4 text-sm font-bold text-[#10243e] transition hover:border-[#0788dc] hover:text-[#0788dc]"
              >
                Conhecer nossos produtos
              </a>
            </div>

            <div className="mt-11 flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-slate-200 pt-6 text-xs font-semibold text-slate-500 sm:text-sm">
              <span className="flex items-center gap-2">
                <span className="text-[#0788dc]">✓</span> Soluções sob medida
              </span>
              <span className="flex items-center gap-2">
                <span className="text-[#0788dc]">✓</span> Desenvolvimento web
                e mobile
              </span>
              <span className="flex items-center gap-2">
                <span className="text-[#0788dc]">✓</span> Atendimento direto
              </span>
            </div>
          </div>

          {/* PAINEL VISUAL DE DESENVOLVIMENTO */}
          <div className="relative mx-auto w-full max-w-[560px]">
            <div className="absolute -inset-5 rounded-[2.5rem] bg-gradient-to-br from-cyan-200/70 via-blue-100 to-orange-100/60 blur-2xl" />

            <div className="relative overflow-hidden rounded-[2rem] border border-white bg-[#0d1e35] p-5 shadow-2xl shadow-slate-400/30 sm:p-7">
              <div className="flex items-center justify-between border-b border-white/10 pb-5">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-300/20 bg-cyan-300/10 font-mono font-bold text-cyan-300">
                    {"</>"}
                  </div>

                  <div>
                    <p className="text-sm font-bold text-white">
                      JKW Tech Solutions
                    </p>
                    <p className="mt-1 text-[11px] text-slate-400">
                      Software • Web • Mobile • IA
                    </p>
                  </div>
                </div>

                <span className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1.5 text-[10px] font-bold tracking-wider text-emerald-300">
                  CRIATIVIDADE + CÓDIGO
                </span>
              </div>

              <div className="py-8 font-mono text-xs leading-8 sm:py-10 sm:text-sm">
                <p className="text-slate-500">
                  // Sua ideia, nossa tecnologia
                </p>
                <p className="mt-3">
                  <span className="text-fuchsia-300">const</span> projeto = {"{"}
                </p>
                <p className="pl-5 text-slate-300">
                  ideia: <span className="text-amber-200">"sua empresa"</span>,
                </p>
                <p className="pl-5 text-slate-300">
                  solucao:{" "}
                  <span className="text-cyan-300">"personalizada"</span>,
                </p>
                <p className="pl-5 text-slate-300">
                  tecnologia:{" "}
                  <span className="text-emerald-300">"sem limites"</span>
                </p>
                <p>{"}"}</p>

                <div className="mt-6 h-1.5 overflow-hidden rounded-full bg-white/10">
                  <div className="h-full w-3/4 rounded-full bg-gradient-to-r from-[#0788dc] to-cyan-300" />
                </div>

                <p className="mt-2 text-[10px] text-slate-500">
                  TRANSFORMANDO NECESSIDADES EM SOLUÇÕES
                </p>
              </div>

              <div className="grid grid-cols-3 gap-2 border-t border-white/10 pt-5 text-center">
                {[
                  ["APP", "Aplicativos"],
                  ["WEB", "Plataformas"],
                  ["IA", "Automação"],
                ].map(([label, caption]) => (
                  <div
                    key={label}
                    className="rounded-xl bg-white/[0.05] px-2 py-4"
                  >
                    <p className="text-lg font-extrabold text-cyan-300">
                      {label}
                    </p>
                    <p className="mt-1 text-[10px] text-slate-400 sm:text-xs">
                      {caption}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="absolute -bottom-5 -left-4 hidden rounded-2xl border border-slate-100 bg-white px-5 py-3 shadow-xl sm:block">
              <p className="text-xs font-bold text-[#10243e]">
                Desenvolvimento personalizado
              </p>
              <p className="mt-1 text-[11px] text-slate-500">
                Tecnologia alinhada ao seu negócio
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAIXA DE ESPECIALIDADES */}
      <section className="border-y border-slate-200 bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-5 px-6 py-7 text-center sm:grid-cols-4">
          {[
            ["01", "Aplicativos"],
            ["02", "Sistemas"],
            ["03", "Sites e lojas"],
            ["04", "Inteligência artificial"],
          ].map(([number, label]) => (
            <div
              key={number}
              className="flex items-center justify-center gap-3"
            >
              <span className="text-xs font-extrabold text-[#0788dc]">
                {number}
              </span>
              <span className="text-xs font-bold text-slate-600 sm:text-sm">
                {label}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* SERVIÇOS */}
      <section
        id="servicos"
        className="scroll-mt-24 bg-[#f3f7fb] px-6 py-24"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-extrabold tracking-[0.25em] text-[#0788dc]">
              O QUE FAZEMOS
            </p>
            <h2 className="mt-4 text-4xl font-extrabold tracking-tight text-[#10243e] sm:text-5xl">
              Soluções digitais para levar sua empresa adiante.
            </h2>
            <p className="mt-5 leading-7 text-slate-600">
              Da primeira ideia à solução pronta, desenvolvemos tecnologia
              pensada para as necessidades do seu negócio.
            </p>
          </div>

          <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <article
                key={service.number}
                className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-cyan-300 hover:shadow-xl hover:shadow-slate-300/40"
              >
                <div className="absolute right-0 top-0 h-24 w-24 rounded-bl-full bg-cyan-50 transition group-hover:bg-cyan-100" />

                <div className="relative flex items-center justify-between">
                  <span className="flex h-12 min-w-12 items-center justify-center rounded-xl bg-[#10243e] px-2 font-mono text-lg font-bold text-cyan-300">
                    {service.icon}
                  </span>
                  <span className="text-xs font-bold tracking-widest text-slate-300">
                    {service.number}
                  </span>
                </div>

                <h3 className="relative mt-8 text-xl font-extrabold text-[#10243e]">
                  {service.title}
                </h3>

                <p className="mt-3 min-h-[84px] text-sm leading-7 text-slate-600">
                  {service.description}
                </p>

                <a
                  href={WHATSAPP}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center gap-2 text-sm font-extrabold text-[#087bd5] transition group-hover:gap-3"
                >
                  Vamos conversar <span aria-hidden="true">→</span>
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* OFERTA DE SITES PROFISSIONAIS */}
      <section
        id="sites-profissionais"
        className="relative scroll-mt-24 overflow-hidden bg-white px-6 py-20 sm:py-24"
      >
        <div className="pointer-events-none absolute -right-32 top-0 h-80 w-80 rounded-full bg-cyan-100/70 blur-[100px]" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="text-xs font-extrabold tracking-[0.25em] text-[#0788dc]">
              SUA EMPRESA NA INTERNET
            </p>
            <h2 className="mt-4 max-w-2xl text-4xl font-extrabold leading-tight tracking-tight text-[#10243e] sm:text-5xl">
              Um site profissional para apresentar sua empresa e conquistar
              novas oportunidades.
            </h2>
            <p className="mt-5 max-w-2xl leading-8 text-slate-600">
              Tenha uma presença digital moderna, adaptada para celulares e
              preparada para apresentar seus serviços, fortalecer sua marca e
              facilitar o contato com seus clientes.
            </p>
            <div className="mt-7 grid gap-3 sm:grid-cols-2">
              {[
                "Layout moderno e responsivo",
                "Apresentação dos seus serviços",
                "Botão de contato pelo WhatsApp",
                "Estrutura pensada para sua empresa",
              ].map((item) => (
                <div key={item} className="flex items-start gap-3 text-sm font-semibold text-slate-700">
                  <span className="mt-0.5 font-extrabold text-[#0788dc]">✓</span>
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="relative overflow-hidden rounded-[2rem] bg-[#0d2038] p-8 text-white shadow-2xl shadow-blue-950/15 sm:p-10">
            <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-cyan-400/15 blur-3xl" />
            <div className="relative">
              <span className="inline-flex rounded-full border border-cyan-300/25 bg-cyan-300/10 px-4 py-2 text-[10px] font-extrabold tracking-[0.2em] text-cyan-200">
                CONDIÇÃO ESPECIAL
              </span>
              <p className="mt-7 text-sm font-semibold text-slate-300">
                Sites profissionais a partir de
              </p>
              <div className="mt-2 flex flex-wrap items-end gap-x-2">
                <span className="pb-2 text-xl font-bold text-cyan-200">R$</span>
                <span className="text-6xl font-extrabold tracking-tight sm:text-7xl">
                  999
                </span>
                <span className="pb-2 text-2xl font-extrabold text-cyan-200">,00</span>
              </div>
              <p className="mt-3 text-sm font-semibold text-slate-200">
                Parcele no cartão de crédito. Consulte as condições.
              </p>
              <p className="mt-5 text-xs leading-6 text-slate-400">
                O valor inicial pode variar conforme o conteúdo, os recursos e
                as necessidades de cada projeto. Solicite uma avaliação para
                receber uma proposta adequada à sua empresa.
              </p>
              <a
                href={SITES_WHATSAPP}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex w-full items-center justify-center gap-3 rounded-xl bg-[#087bd5] px-6 py-4 text-sm font-extrabold text-white shadow-lg shadow-blue-950/20 transition hover:-translate-y-0.5 hover:bg-[#0668b5]"
              >
                Quero meu site profissional <span aria-hidden="true">→</span>
              </a>
              <p className="mt-4 text-center text-[11px] text-slate-400">
                Atendimento direto com a equipe JKW Tech Solutions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SOBRE */}
      <section
        id="empresa"
        className="relative scroll-mt-24 overflow-hidden bg-white px-6 py-24"
      >
        <div className="pointer-events-none absolute -right-32 top-10 h-80 w-80 rounded-full bg-blue-100/70 blur-[100px]" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-14 md:grid-cols-2">
          <div>
            <p className="text-xs font-extrabold tracking-[0.25em] text-[#0788dc]">
              SOBRE A JKW TECH
            </p>

            <h2 className="mt-5 text-4xl font-extrabold leading-tight tracking-tight text-[#10243e] sm:text-5xl">
              Tecnologia com propósito. Soluções com visão de negócio.
            </h2>

            <div className="mt-7 h-1 w-24 rounded-full bg-gradient-to-r from-[#087bd5] to-cyan-400" />
          </div>

          <div className="rounded-3xl border border-slate-200 bg-[#f8fbff] p-8 sm:p-10">
            <p className="text-lg leading-8 text-slate-600">
              A JKW Tech Solutions desenvolve soluções digitais personalizadas,
              unindo programação, funcionalidade e visão de negócio. Cada
              projeto começa pela compreensão de um desafio e busca
              transformá-lo em uma ferramenta útil, bem construída e preparada
              para evoluir.
            </p>

            <a
              href={WHATSAPP}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex font-bold text-[#087bd5] hover:text-cyan-600"
            >
              Apresente sua ideia <span className="ml-2">→</span>
            </a>
          </div>
        </div>
      </section>

      {/* PROCESSO */}
      <section
        id="processo"
        className="scroll-mt-24 bg-[#f3f7fb] px-6 py-24"
      >
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <p className="text-xs font-extrabold tracking-[0.25em] text-[#0788dc]">
              NOSSO PROCESSO
            </p>

            <h2 className="mt-4 text-4xl font-extrabold tracking-tight text-[#10243e] sm:text-5xl">
              Do planejamento à entrega.
            </h2>

            <p className="mt-5 leading-7 text-slate-600">
              Um caminho claro para transformar sua necessidade em um projeto
              digital.
            </p>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {steps.map((step) => (
              <div
                key={step.number}
                className="rounded-2xl border border-slate-200 bg-white p-8"
              >
                <p className="text-sm font-extrabold tracking-widest text-[#0788dc]">
                  {step.number}
                </p>

                <h3 className="mt-5 text-xl font-extrabold text-[#10243e]">
                  {step.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PORTFÓLIO / ACHE OBRA */}
      <section
        id="portfolio"
        className="relative scroll-mt-24 overflow-hidden bg-[#0d2038] px-6 py-24 text-white"
      >
        <div className="pointer-events-none absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full bg-cyan-500/10 blur-[110px]" />

        <div className="relative mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <p className="text-xs font-extrabold tracking-[0.25em] text-cyan-300">
              PRODUTOS • SOLUÇÕES JKW TECH
            </p>

            <h2 className="mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl">
              Tecnologia que resolve problemas reais.
            </h2>

            <p className="mt-5 leading-7 text-slate-300">
              Conheça os produtos desenvolvidos pela JKW Tech. Soluções digitais
              criadas para atender necessidades reais de pessoas e empresas.
            </p>
          </div>

          <div className="mt-12 grid items-center gap-10 rounded-[2rem] border border-white/10 bg-white/[0.06] p-6 shadow-2xl shadow-black/20 md:grid-cols-[0.9fr_1.1fr] md:p-10">
            <div className="order-2 md:order-1">
              <span className="inline-flex rounded-full border border-orange-400/30 bg-orange-400/10 px-4 py-2 text-[10px] font-extrabold tracking-[0.18em] text-orange-300">
                PRODUTO JKW TECH
              </span>

              <h3 className="mt-6 text-4xl font-extrabold">
                Ache <span className="text-orange-400">Obra</span>
              </h3>

              <p className="mt-5 text-base leading-8 text-slate-300">
                O Ache Obra é uma plataforma digital que conecta quem precisa
                construir ou reformar a profissionais da construção civil.
                Clientes podem buscar especialistas por cidade, conhecer
                portfólios com fotos e vídeos e conversar diretamente pelo
                aplicativo. Profissionais, por sua vez, podem divulgar seus
                trabalhos, apresentar suas especialidades e ampliar suas
                oportunidades de negócio.
              </p>

              <div className="mt-7 space-y-4">
                {[
                  "Busca por profissionais e serviços por cidade e região.",
                  "Perfis com portfólios, avaliações e recursos de verificação.",
                  "Chat, organização de orçamentos e listas de materiais.",
                  "Assistente Jisa com inteligência artificial voltada à construção.",
                ].map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <span className="mt-0.5 text-lg font-bold text-cyan-300">
                      ✓
                    </span>
                    <p className="text-sm leading-6 text-slate-300">
                      {item}
                    </p>
                  </div>
                ))}
              </div>

              <p className="mt-8 border-l-2 border-orange-400 pl-4 text-sm font-semibold leading-6 text-slate-200">
                Uma solução desenvolvida pela JKW Tech para tornar a busca por
                serviços, a divulgação profissional e a organização da obra
                mais simples em um só ambiente digital.
              </p>

              <a
                href="/acheobra"
                className="mt-8 inline-flex items-center gap-3 rounded-xl bg-orange-500 px-6 py-4 text-sm font-extrabold text-white shadow-lg shadow-orange-950/20 transition hover:-translate-y-0.5 hover:bg-orange-400"
              >
                Conhecer o Ache Obra <span aria-hidden="true">→</span>
              </a>
            </div>

            <div className="order-1 flex min-h-[280px] items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-[#071426] p-5 sm:min-h-[380px] sm:p-8 md:order-2">
              <Image
                src="/logo_ache_obra.webp"
                alt="Logo oficial do Ache Obra"
                width={900}
                height={900}
                className="h-auto max-h-[390px] w-full object-contain"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CHAMADA FINAL */}
      <section
        id="contato"
        className="relative scroll-mt-24 overflow-hidden bg-[#f4f8fc] px-6 py-24 text-center"
      >
        <div className="pointer-events-none absolute -left-32 top-0 h-72 w-72 rounded-full bg-cyan-200/50 blur-[100px]" />

        <div className="relative mx-auto max-w-4xl">
          <p className="text-xs font-extrabold tracking-[0.25em] text-[#0788dc]">
            VAMOS CONSTRUIR ALGO JUNTOS?
          </p>

          <h2 className="mt-5 text-4xl font-extrabold tracking-tight text-[#10243e] sm:text-5xl">
            Seu próximo projeto começa com uma conversa.
          </h2>

          <p className="mx-auto mt-6 max-w-xl leading-7 text-slate-600">
            Conte o que sua empresa precisa. Vamos conversar sobre a solução
            tecnológica mais adequada para sua ideia.
          </p>

          <a
            href={WHATSAPP}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-9 inline-flex rounded-xl bg-[#087bd5] px-8 py-4 text-sm font-extrabold text-white shadow-xl shadow-blue-900/15 transition hover:-translate-y-1 hover:bg-[#0668b5]"
          >
            Falar com a JKW Tech pelo WhatsApp →
          </a>

          <p className="mt-5 text-sm font-semibold text-slate-500">
            (42) 99858-4048
          </p>
        </div>
      </section>

      {/* RODAPÉ */}
      <footer className="bg-[#08182b] px-6 py-10 text-white">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-7 sm:flex-row sm:items-center">
          <div>
            <Image
              src="/logo-jkwtech.webp"
              alt="JKW Tech Solutions"
              width={440}
              height={150}
              className="h-12 w-auto object-contain"
              sizes="220px"
            />

            <p className="mt-3 text-xs text-slate-400">
              Desenvolvimento de Software e Soluções Digitais.
            </p>
          </div>

          <div className="text-left text-sm text-slate-400 sm:text-right">
            <a
              href={WHATSAPP}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-cyan-300 hover:text-white"
            >
              WhatsApp: (42) 99858-4048
            </a>

            <p className="mt-3">
              © 2026 JKW Tech Solutions. Todos os direitos reservados.
            </p>
          </div>
        </div>
      </footer>
    </main>
  );
}

const ACHE_OBRA_WHATSAPP_MESSAGE = "Olá! Gostaria de saber mais sobre o Ache Obra.";
const ACHE_OBRA_WHATSAPP = `https://wa.me/5542998584048?text=${encodeURIComponent(ACHE_OBRA_WHATSAPP_MESSAGE)}`;

function AcheObraPage() {
  return (
    <main className="min-h-screen bg-white text-[#10243e]">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <a href="/" aria-label="Voltar ao site da JKW Tech">
            <Image src="/logo-jkwtech.webp" alt="JKW Tech Solutions" width={300} height={105} className="h-11 w-auto object-contain" priority />
          </a>
          <a href="/" className="text-sm font-bold text-slate-600 transition hover:text-[#087bd5]">← JKW Tech</a>
        </div>
      </header>

      <section className="relative isolate overflow-hidden bg-[#0d2038] px-6 py-20 text-white sm:py-28">
        <div className="pointer-events-none absolute -right-32 -top-32 -z-10 h-[500px] w-[500px] rounded-full bg-orange-500/15 blur-[110px]" />
        <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2">
          <div>
            <span className="inline-flex rounded-full border border-orange-400/30 bg-orange-400/10 px-4 py-2 text-[10px] font-extrabold tracking-[0.2em] text-orange-300">PRODUTO JKW TECH</span>
            <h1 className="mt-7 text-5xl font-extrabold tracking-tight sm:text-6xl">
              Ache <span className="text-orange-400">Obra.</span>
              <span className="mt-3 block text-3xl leading-tight text-white sm:text-4xl">Conexões que movimentam a construção civil.</span>
            </h1>
            <p className="mt-7 max-w-xl text-base leading-8 text-slate-300 sm:text-lg">
              O Ache Obra conecta clientes a profissionais da construção civil
              em sua cidade e região. Pelo aplicativo, é possível pesquisar
              especialistas, conhecer portfólios com fotos e vídeos, consultar
              avaliações e conversar diretamente para alinhar os detalhes do
              serviço. Para profissionais, é uma vitrine digital para divulgar
              trabalhos, apresentar especialidades e receber oportunidades.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href={ACHE_OBRA_WHATSAPP} target="_blank" rel="noopener noreferrer" className="rounded-xl bg-orange-500 px-7 py-4 text-sm font-extrabold text-white shadow-lg shadow-orange-950/20 transition hover:-translate-y-0.5 hover:bg-orange-400">Quero saber mais →</a>
              <a href="/" className="rounded-xl border border-white/20 px-7 py-4 text-sm font-bold text-white transition hover:bg-white/10">Conhecer a JKW Tech</a>
            </div>
          </div>
          <div className="flex min-h-[300px] items-center justify-center rounded-[2rem] border border-white/10 bg-[#071426] p-8 shadow-2xl sm:min-h-[430px]">
            <Image src="/logo_ache_obra.webp" alt="Ache Obra" width={900} height={900} priority className="h-auto max-h-[390px] w-full object-contain" sizes="(max-width: 768px) 100vw, 50vw" />
          </div>
        </div>
      </section>

      <section className="px-6 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-extrabold tracking-[0.25em] text-[#087bd5]">SOBRE A PLATAFORMA</p>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">Um ambiente digital pensado para o setor de obras.</h2>
            <p className="mt-5 leading-8 text-slate-600">Idealizado e desenvolvido pela JKW Tech, o Ache Obra reúne em um só aplicativo recursos para aproximar clientes e profissionais, divulgar serviços e apoiar a organização das etapas de uma obra. A plataforma combina busca por cidade, portfólios visuais, comunicação pelo chat, ferramentas para orçamentos e listas de materiais, além da assistente de inteligência artificial Jisa.</p>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {[
              { title: "Para clientes", text: "Pesquise profissionais por cidade, veja fotos e vídeos de trabalhos realizados, consulte avaliações e converse pelo aplicativo para alinhar sua obra." },
              { title: "Para profissionais", text: "Crie sua vitrine digital, divulgue serviços e especialidades, publique seu portfólio e amplie suas oportunidades de receber contatos e orçamentos." },
              { title: "Para empresas", text: "Apresente sua atuação ao público da construção civil e utilize um canal digital adicional para divulgar seus serviços e fortalecer sua presença no setor." },
            ].map((item) => (
              <article key={item.title} className="rounded-2xl border border-slate-200 bg-[#f7faff] p-8">
                <h3 className="text-xl font-extrabold text-[#10243e]">{item.title}</h3>
                <p className="mt-4 text-sm leading-7 text-slate-600">{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-extrabold tracking-[0.25em] text-[#087bd5]">RECURSOS DA PLATAFORMA</p>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#10243e] sm:text-4xl">
              Mais organização e conexão em cada etapa da obra.
            </h2>
            <p className="mt-5 leading-8 text-slate-600">
              Além de aproximar clientes e profissionais, o Ache Obra oferece
              ferramentas digitais para apresentar trabalhos, trocar
              informações e organizar necessidades da construção.
            </p>
          </div>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { title: "Busca por cidade e região", text: "Encontre profissionais e serviços considerando a localização da sua obra." },
              { title: "Portfólios visuais", text: "Conheça fotos, vídeos, especialidades e informações apresentadas pelos profissionais." },
              { title: "Chat integrado", text: "Converse diretamente pelo aplicativo para esclarecer dúvidas e combinar detalhes." },
              { title: "Orçamentos", text: "Organize informações do cliente, do profissional e do serviço para preparar propostas mais claras." },
              { title: "Lista de materiais", text: "Monte listas com itens, quantidades e observações para apoiar o planejamento das compras." },
              { title: "Assistente Jisa", text: "Conheça a assistente de inteligência artificial criada para apoiar dúvidas e organização relacionadas à construção." },
            ].map((item) => (
              <article key={item.title} className="rounded-2xl border border-slate-200 bg-[#f7faff] p-7 transition hover:-translate-y-1 hover:border-cyan-300 hover:shadow-lg">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#10243e] text-lg font-extrabold text-cyan-300">✓</span>
                <h3 className="mt-5 text-lg font-extrabold text-[#10243e]">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">{item.text}</p>
              </article>
            ))}
          </div>
          <p className="mx-auto mt-7 max-w-3xl text-center text-xs leading-6 text-slate-500">
            A disponibilidade de recursos pode variar conforme o perfil, as
            configurações e as funcionalidades habilitadas no aplicativo.
          </p>
        </div>
      </section>

      <section className="bg-[#f3f7fb] px-6 py-20">
        <div className="mx-auto max-w-4xl rounded-3xl bg-white p-8 text-center shadow-sm sm:p-12">
          <p className="text-xs font-extrabold tracking-[0.25em] text-[#087bd5]">DESENVOLVIDO PELA JKW TECH</p>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight">Quer conhecer melhor o Ache Obra?</h2>
          <p className="mx-auto mt-5 max-w-2xl leading-7 text-slate-600">Entre em contato com nossa equipe para saber mais sobre a plataforma e suas possibilidades.</p>
          <a href={ACHE_OBRA_WHATSAPP} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex rounded-xl bg-[#087bd5] px-8 py-4 text-sm font-extrabold text-white transition hover:bg-[#0668b5]">Falar com a JKW Tech pelo WhatsApp →</a>
        </div>
      </section>

      <footer className="bg-[#08182b] px-6 py-8 text-center text-sm text-slate-400">
        <p>© 2026 JKW Tech Solutions. Todos os direitos reservados.</p>
        <a href="/" className="mt-3 inline-block font-semibold text-cyan-300 hover:text-white">Voltar ao site principal</a>
      </footer>
    </main>
  );
}

export default function Home() {
  const pathname = usePathname();
  const isAcheObra = pathname?.replace(/\/+$/, "") === "/acheobra";

  useEffect(() => {
    if (isAcheObra) {
      document.title = "Ache Obra | Plataforma para construção civil";
      let description = document.querySelector('meta[name="description"]');
      if (!description) {
        description = document.createElement("meta");
        description.setAttribute("name", "description");
        document.head.appendChild(description);
      }
      description.setAttribute(
        "content",
        "Conheça o Ache Obra, a plataforma digital que aproxima clientes, profissionais e empresas do mercado da construção civil."
      );

      let canonical = document.querySelector('link[rel="canonical"]');
      if (!canonical) {
        canonical = document.createElement("link");
        canonical.setAttribute("rel", "canonical");
        document.head.appendChild(canonical);
      }
      canonical.setAttribute("href", "https://jkwtech.com.br/acheobra");
    } else {
      document.title = "JKW Tech Solutions | Desenvolvimento de Software";
    }
  }, [isAcheObra]);

  return isAcheObra ? <AcheObraPage /> : <HomePage />;
}
