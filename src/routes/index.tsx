import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock3,
  Download,
  FileText,
  Flower2,
  GraduationCap,
  Heart,
  House,
  Infinity as InfinityIcon,
  Leaf,
  Menu,
  MessageCircle,
  MousePointerClick,
  Pencil,
  Printer,
  ShieldCheck,
  Sparkles,
  Sprout,
  X,
  ZoomIn,
} from "lucide-react";
import { Toaster } from "@/components/ui/sonner";
import logoH from "@/assets/logo-horizontal-cor.webp.asset.json";
import logoV from "@/assets/logo-vertical-cor.png.asset.json";
import kitCover from "@/assets/kit-completo.jpg.asset.json";
import { covers } from "@/lib/covers";
import { previews } from "@/lib/previews";
import { KitBuyButton } from "@/components/landing/KitBuyButton";
import { products, kit, totalPages, toneClass, formatPrice, track, type Product } from "@/lib/products";
import { cn } from "@/lib/utils";

const TITLE = "Cafuné Brinca e Aprende · Kit com 6 livros educativos em PDF";
const DESC =
  "Kit digital com 6 livros e 273 páginas de atividades para crianças de 3 a 6 anos. PDFs para imprimir em A4, por R$ 27,90.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const nav = [
  { href: "#colecao", label: "O que vem no kit" },
  { href: "#para-quem", label: "Para quem é" },
  { href: "#por-dentro", label: "Por dentro" },
  { href: "#duvidas", label: "Dúvidas" },
];

function Index() {
  return (
    <div className="min-h-screen overflow-x-clip bg-background font-sans text-foreground">
      <Toaster position="top-center" />
      <Header />
      <main>
        <Hero />
        <BenefitsBar />
        <Collection />
        <Kit />
        <Audience />
        <HowItWorks />
        <Peek />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
      <a
        href="https://wa.me/5511951042381?text=Olá!%20Tenho%20uma%20dúvida%20sobre%20o%20kit%20Cafuné."
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-5 right-5 z-30 inline-flex items-center gap-2 rounded-full border border-tiffany-profundo/20 bg-tiffany-profundo px-4 py-3 text-sm font-extrabold text-primary-foreground shadow-soft transition-transform hover:-translate-y-1"
        aria-label="Falar com a Cafuné de Cores pelo WhatsApp"
      >
        <MessageCircle className="h-5 w-5" aria-hidden />
        <span className="hidden sm:inline">Posso ajudar?</span>
      </a>
    </div>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/95 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="#topo" aria-label="Cafuné de Cores, início" className="shrink-0">
          <img src={logoH.url} alt="Cafuné de Cores" className="h-11 w-auto sm:h-12" />
        </a>
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Principal">
          {nav.map((item) => (
            <a key={item.href} href={item.href} className="text-sm font-bold text-foreground/75 transition-colors hover:text-lavanda">
              {item.label}
            </a>
          ))}
        </nav>
        <div className="hidden lg:block">
          <KitBuyButton label="QUERO O KIT" className="px-5 py-2.5 text-sm" />
        </div>
        <button
          type="button"
          className="grid h-11 w-11 place-items-center rounded-full border border-border bg-card lg:hidden"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>
      {open && (
        <nav className="border-t border-border bg-background px-4 pb-5 pt-2 lg:hidden" aria-label="Principal móvel">
          {nav.map((item) => (
            <a key={item.href} href={item.href} onClick={() => setOpen(false)} className="block border-b border-border/60 py-3.5 font-bold">
              {item.label}
            </a>
          ))}
          <KitBuyButton className="mt-4 w-full" />
        </nav>
      )}
    </header>
  );
}

function SectionHeading({ eyebrow, title, sub, id }: { eyebrow: string; title: string; sub?: string; id?: string }) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      <p className="inline-flex items-center gap-2 rounded-full border border-tiffany-profundo/20 bg-tiffany/35 px-4 py-1.5 text-xs font-extrabold uppercase tracking-[0.14em] text-tiffany-profundo">
        <Sparkles className="h-3.5 w-3.5" aria-hidden />
        {eyebrow}
      </p>
      <h2 id={id} className="mt-5 font-display text-3xl font-semibold leading-tight text-foreground sm:text-4xl lg:text-[2.75rem]">
        {title}
      </h2>
      {sub && <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">{sub}</p>}
    </div>
  );
}

function Hero() {
  return (
    <section id="topo" className="relative scroll-mt-24 overflow-hidden">
      <div className="pointer-events-none absolute -left-32 top-24 h-80 w-80 rounded-full bg-rosa-bebe/35 blur-3xl" aria-hidden />
      <div className="pointer-events-none absolute -right-28 top-10 h-96 w-96 rounded-full bg-tiffany/40 blur-3xl" aria-hidden />
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-[1.02fr_0.98fr] lg:gap-16 lg:px-8 lg:py-24">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-lavanda/20 bg-card px-4 py-2 text-xs font-extrabold uppercase tracking-wider text-lavanda shadow-soft">
            <BookOpen className="h-4 w-4" aria-hidden />
            Kit completo · 6 livros digitais
          </div>
          <h1 className="mt-6 max-w-2xl font-display text-[2.65rem] font-semibold leading-[1.04] tracking-tight text-foreground sm:text-6xl lg:text-[4.15rem]">
            Pequenas descobertas, <span className="text-lavanda underline decoration-chiclete/50 decoration-wavy underline-offset-8">grandes aprendizados!</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
            Atividades educativas para crianças de 3 a 6 anos, prontas para imprimir e transformar alguns minutinhos do dia em momentos de aprendizado, criatividade e conexão.
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
            <KitBuyButton className="w-full sm:w-auto" />
            <a href="#colecao" className="inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-card px-6 py-4 font-display text-sm font-semibold text-foreground transition-colors hover:bg-muted">
              VER OS 6 LIVROS <ArrowDown className="h-4 w-4" aria-hidden />
            </a>
          </div>
          <div className="mt-7 flex flex-wrap items-end gap-x-5 gap-y-2">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Kit completo por</p>
              <p className="font-display text-4xl font-semibold text-chiclete">{formatPrice(kit.price)}</p>
            </div>
            <p className="pb-1 text-sm font-bold text-muted-foreground">Pagamento único<br />{totalPages} páginas em PDF</p>
          </div>
          <ul className="mt-8 grid gap-3 border-t border-border pt-6 text-sm font-bold sm:grid-cols-3">
            <li className="flex items-center gap-2"><Printer className="h-4 w-4 text-tiffany-profundo" aria-hidden />Pronto para A4</li>
            <li className="flex items-center gap-2"><Download className="h-4 w-4 text-chiclete" aria-hidden />Entrega digital</li>
            <li className="flex items-center gap-2"><InfinityIcon className="h-4 w-4 text-lavanda" aria-hidden />Acesso aos 6 PDFs</li>
          </ul>
        </div>

        <div className="relative mx-auto w-full max-w-xl lg:max-w-none">
          <div className="absolute inset-8 rounded-[3rem] bg-gradient-soft opacity-60 blur-3xl" aria-hidden />
          <div className="relative rounded-[2rem] border border-border bg-card p-4 shadow-soft sm:p-5">
            <div className="flex items-center justify-between gap-3 px-1 pb-4 text-[11px] font-extrabold uppercase tracking-wider sm:text-xs">
              <span className="rounded-full bg-tiffany/40 px-3 py-1.5 text-tiffany-profundo">Acervo digital oficial</span>
              <span className="inline-flex items-center gap-1.5 text-tiffany-profundo"><Sparkles className="h-4 w-4" aria-hidden />PDF em alta resolução</span>
            </div>
            <img
              src={kitCover.url}
              alt="Capas dos 6 volumes do kit completo Cafuné Brinca e Aprende"
              width={1600}
              height={1200}
              className="aspect-[4/3] w-full rounded-2xl border border-border object-cover"
            />
            <div className="mt-4 flex items-center justify-between gap-4 rounded-2xl bg-grafite px-5 py-4 text-creme">
              <div>
                <p className="font-display text-lg font-semibold">Todo o mundo Cafuné em um só kit</p>
                <p className="mt-0.5 text-xs text-creme/75">Para brincar, aprender e imprimir em casa ou na escola</p>
              </div>
              <span className="shrink-0 rounded-lg bg-tiffany px-3 py-1.5 text-[11px] font-extrabold text-grafite">100% DIGITAL</span>
            </div>
            <div className="mt-3 grid grid-cols-3 divide-x divide-border text-center">
              <div className="px-2 py-3"><p className="font-display text-xl font-semibold">6 volumes</p><p className="text-xs text-muted-foreground">Coleção completa</p></div>
              <div className="px-2 py-3"><p className="font-display text-xl font-semibold">{totalPages} páginas</p><p className="text-xs text-muted-foreground">Atividades em PDF</p></div>
              <div className="px-2 py-3"><p className="font-display text-xl font-semibold">3 a 6 anos</p><p className="text-xs text-muted-foreground">Por níveis</p></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function BenefitsBar() {
  const items = [
    { icon: FileText, title: "100% digital", text: "Nenhum material físico é enviado" },
    { icon: Printer, title: "Imprima em A4", text: "Em casa ou na escola" },
    { icon: BookOpen, title: "6 livros em 1 kit", text: `${totalPages} páginas de atividades` },
    { icon: ShieldCheck, title: "Compra segura", text: "Checkout processado pela Cakto" },
  ];
  return (
    <section aria-label="Vantagens do kit" className="border-y border-border bg-card">
      <div className="mx-auto grid max-w-7xl grid-cols-2 px-4 py-7 sm:px-6 lg:grid-cols-4 lg:px-8">
        {items.map(({ icon: Icon, title, text }, index) => (
          <div key={title} className={cn("flex items-start gap-3 px-3 py-3", index > 0 && "lg:border-l lg:border-border")}>
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-tiffany/35 text-tiffany-profundo"><Icon className="h-5 w-5" aria-hidden /></span>
            <div><h2 className="font-display text-base font-semibold">{title}</h2><p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">{text}</p></div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Collection() {
  const [detail, setDetail] = useState<Product | null>(null);
  return (
    <section id="colecao" aria-labelledby="colecao-t" className="scroll-mt-24 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="colecao-t"
          eyebrow="O que você recebe"
          title="6 livros. Um kit cheio de possibilidades."
          sub="Cada volume abre portas para uma descoberta diferente, com atividades que acompanham o desenvolvimento da criança."
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} onDetails={() => { setDetail(product); track("view_product", { productId: product.id }); }} />
          ))}
        </div>
        <div className="mt-12 flex flex-col items-center justify-between gap-5 rounded-3xl border border-border bg-card px-6 py-6 text-center shadow-soft sm:flex-row sm:text-left">
          <div>
            <p className="font-display text-2xl font-semibold">Todos inclusos. Nenhum volume vendido separadamente.</p>
            <p className="mt-1 text-sm text-muted-foreground">Leve a coleção completa com os 6 PDFs por {formatPrice(kit.price)}.</p>
          </div>
          <KitBuyButton label="QUERO A COLEÇÃO" className="shrink-0" />
        </div>
      </div>
      {detail && (
        <Modal onClose={() => setDetail(null)} label={detail.title}>
          <div className="grid gap-7 sm:grid-cols-[190px_1fr]">
            <img src={covers[detail.id]} alt={`Capa do livro ${detail.title}`} width={496} height={702} className="aspect-[210/297] w-full rounded-2xl border border-border object-cover" />
            <div>
              <span className="text-xs font-extrabold uppercase tracking-wider text-lavanda">Volume {detail.volume} · PDF · {detail.pages} páginas</span>
              <h3 className="mt-2 font-display text-3xl font-semibold">{detail.title}</h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">{detail.description}</p>
              <ul className="mt-5 space-y-2">
                {detail.skills.map((skill) => <li key={skill} className="flex items-center gap-2 text-sm font-bold"><Check className="h-4 w-4 text-tiffany-profundo" aria-hidden />{skill}</li>)}
              </ul>
              <p className="mt-5 rounded-xl bg-muted px-4 py-3 text-sm font-bold">Incluso somente no kit completo. Produto digital em PDF.</p>
              <KitBuyButton className="mt-5 w-full" />
            </div>
          </div>
        </Modal>
      )}
    </section>
  );
}

function ProductCard({ product, onDetails }: { product: Product; onDetails: () => void }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-3xl border border-border bg-card transition-all hover:-translate-y-1 hover:shadow-soft">
      <div className={cn("relative p-6 pb-0", toneClass[product.tone])}>
        <span className="absolute left-5 top-5 rounded-full border border-border/60 bg-card/90 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider">Volume {product.volume}</span>
        <span className="absolute right-5 top-5 rounded-full bg-grafite px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-creme">Incluso no kit</span>
        <img src={covers[product.id]} alt={`Capa do livro ${product.title}`} loading="lazy" width={496} height={702} className="mx-auto aspect-[210/297] w-2/3 rounded-t-xl border border-border object-cover shadow-soft transition-transform group-hover:-translate-y-1" />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="text-xs font-extrabold uppercase tracking-wider text-tiffany-profundo">{product.pages} páginas · PDF · A4</p>
        <h3 className="mt-2 font-display text-2xl font-semibold">{product.title}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{product.description}</p>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {product.skills.slice(0, 2).map((skill) => <span key={skill} className="rounded-full bg-muted px-2.5 py-1 text-xs font-bold">{skill}</span>)}
        </div>
        <button type="button" onClick={onDetails} className="mt-5 inline-flex items-center justify-between rounded-xl border border-border px-4 py-3 font-display text-sm font-semibold transition-colors hover:bg-muted">
          Ver detalhes do livro <ArrowUpRight className="h-4 w-4 text-lavanda" aria-hidden />
        </button>
      </div>
    </article>
  );
}

function Kit() {
  return (
    <section id="kit" className="scroll-mt-24 bg-card py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 overflow-hidden rounded-[2rem] border border-border bg-gradient-soft p-6 shadow-soft sm:p-10 lg:grid-cols-[0.95fr_1.05fr] lg:p-12">
          <div className="relative">
            <div className="absolute -inset-4 rounded-[2rem] bg-card/35 blur-2xl" aria-hidden />
            <img src={kitCover.url} alt="Kit completo com os 6 livros Cafuné" width={1600} height={1200} loading="lazy" className="relative aspect-[4/3] w-full rounded-2xl border border-border bg-card object-cover shadow-soft" />
          </div>
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-lavanda">Coleção Cafuné Brinca e Aprende</p>
            <h2 className="mt-3 font-display text-3xl font-semibold leading-tight sm:text-4xl">O kit completo para começar hoje</h2>
            <p className="mt-4 text-lg leading-relaxed text-foreground/75">Seis volumes, diferentes descobertas e muitas possibilidades para brincar e aprender — sem telas e no ritmo da criança.</p>
            <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
              {products.map((product) => (
                <li key={product.id} className="flex items-start gap-2 text-sm font-bold"><span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-card"><Check className="h-3 w-3 text-tiffany-profundo" aria-hidden /></span>{product.title}</li>
              ))}
            </ul>
            <div className="mt-7 rounded-2xl border border-border bg-card p-5">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div><p className="text-sm font-bold text-muted-foreground">Kit com {totalPages} páginas</p><p className="font-display text-5xl font-semibold text-chiclete">{formatPrice(kit.price)}</p></div>
                <p className="pb-1 text-right text-sm font-bold text-muted-foreground">Pagamento único<br />6 arquivos em PDF</p>
              </div>
              <KitBuyButton label="QUERO O KIT COMPLETO" className="mt-5 w-full" />
              <p className="mt-4 flex items-center justify-center gap-2 text-center text-xs font-bold text-muted-foreground"><ShieldCheck className="h-4 w-4 text-tiffany-profundo" aria-hidden />Compra processada pela Cakto · 30 dias para solicitar reembolso</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Audience() {
  const audiences = [
    {
      icon: House,
      label: "Para famílias",
      title: "Menos telas, mais momentos juntos",
      text: "Uma proposta simples para transformar pequenos momentos da rotina em descobertas, conversas e brincadeiras.",
      bullets: ["Atividades guiadas e fáceis de acompanhar", "Cerca de 10 minutos por dia", "Vínculo e aprendizado no ritmo da criança"],
      color: "bg-rosa-bebe/45",
    },
    {
      icon: GraduationCap,
      label: "Para professores e educadores",
      title: "Atividades prontas para a rotina educativa",
      text: "Materiais organizados por níveis e habilidades, com propostas alinhadas à BNCC para apoiar seu planejamento.",
      bullets: ["Campos de experiência e habilidades da BNCC", "Atividades para imprimir em papel A4", "Propostas para diferentes ritmos de aprendizagem"],
      color: "bg-azul-bebe/45",
    },
  ];
  const levels = [
    { icon: Sprout, name: "Semente", age: "3 anos", color: "bg-rosa-bebe" },
    { icon: Leaf, name: "Broto", age: "4 anos", color: "bg-azul-bebe" },
    { icon: Flower2, name: "Flor", age: "5 e 6 anos", color: "bg-tiffany" },
  ];
  return (
    <section id="para-quem" className="scroll-mt-24 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Para quem é" title="Aprendizado que cabe na vida real" sub="Na mesa de casa ou na sala de aula, o kit oferece um ponto de partida claro para brincar, conversar e aprender." />
        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {audiences.map(({ icon: Icon, label, title, text, bullets, color }) => (
            <article key={label} className="rounded-3xl border border-border bg-card p-7 shadow-soft sm:p-9">
              <div className={cn("inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-extrabold uppercase tracking-wider", color)}><Icon className="h-4 w-4" aria-hidden />{label}</div>
              <h3 className="mt-5 font-display text-2xl font-semibold sm:text-3xl">{title}</h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">{text}</p>
              <ul className="mt-6 space-y-3">
                {bullets.map((bullet) => <li key={bullet} className="flex items-start gap-3 text-sm font-bold"><Check className="mt-0.5 h-4 w-4 shrink-0 text-tiffany-profundo" aria-hidden />{bullet}</li>)}
              </ul>
            </article>
          ))}
        </div>
        <div className="mt-8 rounded-3xl border border-border bg-card px-6 py-7 text-center">
          <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-lavanda">Níveis de desenvolvimento</p>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            {levels.map(({ icon: Icon, name, age, color }) => (
              <div key={name} className={cn("flex items-center gap-3 rounded-2xl px-5 py-3", color)}><Icon className="h-6 w-6" aria-hidden /><span className="font-display text-lg font-semibold">{name}</span><span className="text-sm font-bold">{age}</span></div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  const steps = [
    { icon: MousePointerClick, title: "Garanta seu kit", text: "Clique em um botão de compra e finalize seu pedido com segurança na Cakto.", color: "bg-lilas-bebe" },
    { icon: Download, title: "Receba os arquivos", text: "Após a confirmação do pagamento, a Cakto disponibiliza o acesso aos 6 PDFs.", color: "bg-tiffany" },
    { icon: Pencil, title: "Imprima e aproveite", text: "Escolha uma atividade, imprima em A4 e viva um momento de descoberta com a criança.", color: "bg-rosa-bebe" },
  ];
  return (
    <section id="como-funciona" className="scroll-mt-24 border-y border-border bg-card py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Simples assim" title="Do clique à primeira atividade" sub="Sem frete e sem espera por entrega física: todo o material é digital." />
        <ol className="relative mt-12 grid gap-8 md:grid-cols-3">
          {steps.map(({ icon: Icon, title, text, color }, index) => (
            <li key={title} className="relative text-center">
              <div className={cn("relative mx-auto grid h-20 w-20 place-items-center rounded-3xl border border-border", color)}><Icon className="h-8 w-8" aria-hidden /><span className="absolute -right-2 -top-2 grid h-7 w-7 place-items-center rounded-full bg-grafite font-display text-sm font-semibold text-creme">{index + 1}</span></div>
              <h3 className="mt-5 font-display text-2xl font-semibold">{title}</h3>
              <p className="mx-auto mt-2 max-w-xs text-sm leading-relaxed text-muted-foreground">{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

const SAMPLES_PER_BOOK = 3;

function Peek() {
  const [volume, setVolume] = useState(0);
  const [zoom, setZoom] = useState<number | null>(null);
  const product = products[volume] ?? products[0]!;
  return (
    <section id="por-dentro" className="scroll-mt-24 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Por dentro do kit" title="Veja algumas páginas de verdade" sub="Escolha um volume e confira amostras das atividades antes de garantir a coleção." />
        <div role="tablist" aria-label="Escolha um volume" className="mt-9 flex flex-wrap justify-center gap-2">
          {products.map((item, index) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={index === volume}
              onClick={() => { setVolume(index); track("view_product", { productId: item.id }); }}
              className={cn("rounded-full border px-4 py-2 text-sm font-extrabold transition-colors", index === volume ? "border-lavanda bg-lavanda text-primary-foreground" : "border-border bg-card hover:bg-muted")}
            >
              Vol. {item.volume}
            </button>
          ))}
        </div>
        <div className={cn("mt-8 rounded-[2rem] border border-border p-6 sm:p-9", toneClass[product.tone])}>
          <div className="flex flex-col items-center justify-between gap-2 text-center sm:flex-row sm:text-left">
            <div><p className="text-xs font-extrabold uppercase tracking-wider">Volume {product.volume} · {product.pages} páginas</p><h3 className="mt-1 font-display text-2xl font-semibold sm:text-3xl">{product.title}</h3></div>
            <span className="rounded-full bg-card/80 px-4 py-2 text-xs font-extrabold">AMOSTRAS COM MARCA D'ÁGUA</span>
          </div>
          <div className="mt-7 grid gap-5 sm:grid-cols-3">
            {Array.from({ length: SAMPLES_PER_BOOK }).map((_, index) => (
              <button key={index} type="button" onClick={() => setZoom(index)} aria-label={`Ampliar página de amostra ${index + 1} de ${product.title}`} className="group relative overflow-hidden rounded-2xl border border-border bg-card text-left shadow-soft transition-transform hover:-translate-y-1">
                <img src={previews[product.id]?.[index]} alt={`Página de amostra ${index + 1} de ${product.title}`} loading="lazy" width={579} height={819} className="aspect-[210/297] w-full object-cover" />
                <span className="absolute bottom-3 right-3 grid h-10 w-10 place-items-center rounded-full bg-grafite text-creme opacity-90 transition-opacity group-hover:opacity-100"><ZoomIn className="h-5 w-5" aria-hidden /></span>
              </button>
            ))}
          </div>
          <div className="mt-8 text-center"><KitBuyButton label="QUERO O KIT COM OS 6 LIVROS" /></div>
        </div>
      </div>
      {zoom !== null && (
        <Modal onClose={() => setZoom(null)} label={`Prévia ${zoom + 1} de ${product.title}`}>
          <div className="flex items-center gap-3">
            <button type="button" aria-label="Prévia anterior" onClick={() => setZoom((zoom + SAMPLES_PER_BOOK - 1) % SAMPLES_PER_BOOK)} className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-border hover:bg-muted"><ChevronLeft /></button>
            <img src={previews[product.id]?.[zoom]} alt={`Página de amostra ${zoom + 1} de ${product.title}`} className="aspect-[210/297] min-w-0 flex-1 rounded-2xl border border-border object-contain" />
            <button type="button" aria-label="Próxima prévia" onClick={() => setZoom((zoom + 1) % SAMPLES_PER_BOOK)} className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-border hover:bg-muted"><ChevronRight /></button>
          </div>
        </Modal>
      )}
    </section>
  );
}

const faqs = [
  ["Os livros são físicos?", "Não. Todo o kit é digital em PDF. Nenhum livro impresso será enviado para o seu endereço."],
  ["Posso comprar só um livro?", "Não. Os 6 volumes são vendidos juntos, exclusivamente no kit completo Cafuné Brinca e Aprende."],
  ["Como recebo meu kit?", "Após a confirmação do pagamento, a Cakto disponibiliza o acesso aos arquivos digitais pelo método de entrega configurado para o produto."],
  ["Posso imprimir as atividades?", "Sim. Os materiais foram preparados para impressão em papel A4, em casa ou na escola, conforme as orientações de cada volume."],
  ["Para qual idade são indicados?", "A coleção apresenta atividades organizadas para crianças de 3 a 6 anos, distribuídas nos níveis Semente, Broto e Flor."],
  ["Os materiais são alinhados à BNCC?", "Sim. Os volumes indicam campos de experiência e habilidades relacionados à BNCC."],
  ["Como funciona o reembolso?", "Você pode solicitar reembolso em até 30 dias, conforme as condições da nossa política de entrega digital, cancelamento e reembolso."],
];

function Faq() {
  return (
    <section id="duvidas" className="scroll-mt-24 border-y border-border bg-card py-20 sm:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <SectionHeading eyebrow="Dúvidas frequentes" title="Tudo o que você precisa saber" sub="Se ainda ficar alguma dúvida, nosso atendimento está disponível pelo WhatsApp." />
        <div className="mt-10 space-y-3">
          {faqs.map(([question, answer]) => (
            <details key={question} className="group rounded-2xl border border-border bg-background px-5 py-4 open:shadow-soft sm:px-6">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-lg font-semibold">
                {question}<ChevronDown className="h-5 w-5 shrink-0 text-lavanda transition-transform group-open:rotate-180" aria-hidden />
              </summary>
              <p className="mt-3 pr-8 leading-relaxed text-muted-foreground">{answer}</p>
            </details>
          ))}
        </div>
        <div className="mt-8 text-center">
          <a href="https://wa.me/5511951042381" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 font-bold text-tiffany-profundo hover:underline"><MessageCircle className="h-5 w-5" aria-hidden />Falar com o atendimento no WhatsApp<ArrowRight className="h-4 w-4" aria-hidden /></a>
        </div>
      </div>
    </section>
  );
}

function FinalCta() {
  return (
    <section className="relative overflow-hidden bg-gradient-soft py-20 sm:py-24">
      <Heart className="absolute left-[8%] top-16 h-10 w-10 rotate-[-12deg] fill-rosa-bebe text-chiclete/40" aria-hidden />
      <Sparkles className="absolute bottom-20 right-[9%] h-12 w-12 text-lavanda/40" aria-hidden />
      <div className="relative mx-auto max-w-3xl px-4 text-center sm:px-6">
        <img src={logoV.url} alt="" className="mx-auto h-28 w-auto" loading="lazy" />
        <h2 className="mt-6 font-display text-4xl font-semibold leading-tight sm:text-5xl">O próximo aprendizado pode começar com uma brincadeira.</h2>
        <p className="mx-auto mt-4 max-w-xl text-lg leading-relaxed text-foreground/75">Leve os 6 livros do kit completo e crie momentos especiais de descoberta com a criança.</p>
        <p className="mt-6 font-display text-5xl font-semibold text-chiclete">{formatPrice(kit.price)}</p>
        <p className="mt-1 text-sm font-bold text-muted-foreground">Pagamento único · {totalPages} páginas · 6 PDFs</p>
        <KitBuyButton label="GARANTIR MEU KIT DIGITAL" className="mt-6 px-8 text-base" />
        <div className="mt-7 flex flex-wrap justify-center gap-x-6 gap-y-2 text-xs font-extrabold text-muted-foreground">
          <span className="inline-flex items-center gap-1.5"><FileText className="h-4 w-4" aria-hidden />100% digital</span>
          <span className="inline-flex items-center gap-1.5"><Clock3 className="h-4 w-4" aria-hidden />Acesso após a confirmação</span>
          <Link to="/reembolso" className="inline-flex items-center gap-1.5 hover:underline"><ShieldCheck className="h-4 w-4" aria-hidden />30 dias para reembolso</Link>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-background pb-24 pt-14 sm:pb-12">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-[1.4fr_0.8fr_0.8fr_1fr] lg:px-8">
        <div>
          <img src={logoH.url} alt="Cafuné de Cores" className="h-12 w-auto" loading="lazy" />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">Livros educativos digitais para transformar pequenos momentos em grandes descobertas.</p>
          <p className="mt-4 text-xs font-bold text-muted-foreground">Produtos 100% digitais em PDF.<br />Nenhum material físico é enviado.</p>
        </div>
        <div>
          <h2 className="font-display text-lg font-semibold">Explore</h2>
          <nav aria-label="Rodapé" className="mt-4 flex flex-col gap-2.5 text-sm font-semibold text-muted-foreground">
            <a href="#colecao" className="hover:text-lavanda">O que vem no kit</a>
            <a href="#para-quem" className="hover:text-lavanda">Para quem é</a>
            <a href="#por-dentro" className="hover:text-lavanda">Páginas de amostra</a>
            <a href="#duvidas" className="hover:text-lavanda">Dúvidas frequentes</a>
          </nav>
        </div>
        <div>
          <h2 className="font-display text-lg font-semibold">Atendimento</h2>
          <div className="mt-4 flex flex-col gap-2.5 text-sm font-semibold text-muted-foreground">
            <a href="https://wa.me/5511951042381" target="_blank" rel="noopener noreferrer" className="hover:text-lavanda">WhatsApp<br />+55 11 95104-2381</a>
            <Link to="/professoras" className="hover:text-lavanda">Para professores e educadores</Link>
          </div>
        </div>
        <div>
          <h2 className="font-display text-lg font-semibold">Informações legais</h2>
          <nav aria-label="Páginas legais" className="mt-4 flex flex-col gap-2.5 text-sm text-muted-foreground">
            <Link to="/privacidade" className="hover:text-lavanda">Política de privacidade</Link>
            <Link to="/termos" className="hover:text-lavanda">Termos de compra e uso</Link>
            <Link to="/reembolso" className="hover:text-lavanda">Entrega, cancelamento e reembolso</Link>
          </nav>
        </div>
      </div>
      <div className="mx-auto mt-12 flex max-w-7xl flex-col gap-2 border-t border-border px-4 pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <p>© {new Date().getFullYear()} Cafuné de Cores. Todos os direitos reservados.</p>
        <p>Checkout e entrega digital pela Cakto.</p>
      </div>
    </footer>
  );
}

function Modal({ children, onClose, label }: { children: React.ReactNode; onClose: () => void; label: string }) {
  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => event.key === "Escape" && onClose();
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [onClose]);
  return (
    <div role="dialog" aria-modal="true" aria-label={label} className="fixed inset-0 z-50 grid place-items-center bg-grafite/60 p-4" onClick={onClose}>
      <div className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-border bg-card p-6 shadow-soft sm:p-8" onClick={(event) => event.stopPropagation()}>
        <button type="button" onClick={onClose} aria-label="Fechar" className="absolute right-4 top-4 z-10 grid h-9 w-9 place-items-center rounded-full border border-border bg-card hover:bg-muted"><X className="h-5 w-5" /></button>
        {children}
      </div>
    </div>
  );
}
