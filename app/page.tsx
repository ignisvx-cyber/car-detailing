"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowDown, ArrowRight, Check, ChevronRight, Clock3, Droplets, Gauge,
  Layers3, MapPin, Menu, MessageCircle, ShieldCheck, Sparkles, SprayCan, WandSparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger,
} from "@/components/ui/dialog";
import {
  Sheet, SheetClose, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger,
} from "@/components/ui/sheet";

const services = [
  { index: "01", icon: Sparkles, title: "Polimento técnico", copy: "Correção de micro-riscos, marcas e opacidade com leitura precisa da pintura.", meta: "Correção + acabamento" },
  { index: "02", icon: ShieldCheck, title: "Vitrificação", copy: "Proteção cerâmica, brilho profundo e manutenção mais simples no dia a dia.", meta: "Proteção prolongada" },
  { index: "03", icon: SprayCan, title: "Higienização interna", copy: "Limpeza profunda de bancos, teto, carpetes, couro e áreas de difícil acesso.", meta: "Interior renovado" },
  { index: "04", icon: Droplets, title: "Lavagem detail", copy: "Método seguro, ferramentas específicas e acabamento minucioso em cada superfície.", meta: "Cuidado completo" },
  { index: "05", icon: Layers3, title: "Proteção de pintura", copy: "Selantes e revestimentos escolhidos para o uso, estado e rotina do veículo.", meta: "Brilho protegido" },
  { index: "06", icon: WandSparkles, title: "Restauração de faróis", copy: "Recuperação de transparência, aparência e proteção contra nova oxidação.", meta: "Visibilidade + estética" },
];

const symptoms = [
  { label: "Pintura sem brilho", result: "Polimento técnico" },
  { label: "Riscos leves", result: "Correção de pintura" },
  { label: "Interior manchado", result: "Higienização interna" },
  { label: "Quero proteção", result: "Vitrificação cerâmica" },
  { label: "Faróis amarelados", result: "Restauração de faróis" },
  { label: "Quero o pacote completo", result: "Detailing Full Spec" },
];

const navItems = [
  ["Serviços", "#servicos"], ["Resultado", "#resultado"],
  ["Método", "#metodo"], ["Diagnóstico", "#diagnostico"],
];

function BrandMark({ compact = false }: { compact?: boolean }) {
  return (
    <a href="#topo" className="brand" aria-label="Apex Detail Studio — início">
      <span className="brand-mark" aria-hidden="true"><i /><i /></span>
      {!compact && <span className="brand-copy"><strong>APEX</strong><small>DETAIL STUDIO</small></span>}
    </a>
  );
}

function QuoteDialog({ children }: { children: React.ReactNode }) {
  const [sent, setSent] = useState(false);
  return (
    <Dialog onOpenChange={(open) => !open && setSent(false)}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="quote-dialog">
        <DialogHeader>
          <span className="eyebrow">SIMULAÇÃO DE CONTATO</span>
          <DialogTitle>Solicite uma avaliação</DialogTitle>
          <DialogDescription>Neste modelo, a solicitação seria enviada diretamente ao WhatsApp da empresa.</DialogDescription>
        </DialogHeader>
        {sent ? (
          <div className="quote-success"><span><Check /></span><div><strong>Fluxo demonstrado.</strong><p>A versão final pode receber o número, horários e serviços reais do cliente.</p></div></div>
        ) : (
          <form className="quote-form" onSubmit={(event) => { event.preventDefault(); setSent(true); }}>
            <label>Seu nome<input required placeholder="Como podemos te chamar?" /></label>
            <div className="quote-grid">
              <label>Veículo<select defaultValue=""><option value="" disabled>Selecione</option><option>Hatch / Sedan</option><option>SUV / Picape</option><option>Esportivo</option></select></label>
              <label>Interesse<select defaultValue=""><option value="" disabled>Selecione</option><option>Lavagem detail</option><option>Polimento</option><option>Vitrificação</option><option>Higienização</option></select></label>
            </div>
            <Button className="button-primary w-full" size="lg" type="submit">CONTINUAR PARA O WHATSAPP <ArrowRight /></Button>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}

function BeforeAfter() {
  const [position, setPosition] = useState(48);
  return (
    <div className="compare" style={{ "--split": `${position}%` } as React.CSSProperties}>
      <img src="/images/correction.webp" alt="Pintura automotiva com acabamento corrigido" />
      <div className="compare-before" aria-hidden="true"><img src="/images/correction.webp" alt="" /></div>
      <span className="compare-label before-label">ANTES</span><span className="compare-label after-label">DEPOIS</span>
      <div className="compare-line" aria-hidden="true"><span><ChevronRight /></span></div>
      <input aria-label="Comparar antes e depois" type="range" min="12" max="88" value={position} onChange={(event) => setPosition(Number(event.target.value))} />
    </div>
  );
}

export default function Home() {
  const [selectedSymptom, setSelectedSymptom] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const heroRef = useRef<HTMLElement>(null);
  const recommendation = useMemo(() => symptoms[selectedSymptom], [selectedSymptom]);

  useEffect(() => {
    const updateScroll = () => {
      const available = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(available > 0 ? (window.scrollY / available) * 100 : 0);
    };
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add("is-visible")),
      { threshold: 0.12 },
    );
    document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));
    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", updateScroll);
    };
  }, []);

  const moveHeroLight = (event: React.PointerEvent<HTMLElement>) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--pointer-x", `${event.clientX - bounds.left}px`);
    event.currentTarget.style.setProperty("--pointer-y", `${event.clientY - bounds.top}px`);
  };

  return (
    <main id="topo">
      <div className="scroll-progress" style={{ width: `${scrollProgress}%` }} aria-hidden="true" />
      <div className="demo-ribbon"><span>PROJETO DEMONSTRATIVO</span><p>Uma experiência criada pela Ignis Soluções Digitais.</p></div>

      <header className="site-header">
        <div className="shell header-inner">
          <BrandMark />
          <nav className="desktop-nav" aria-label="Navegação principal">{navItems.map(([label, href]) => <a key={href} href={href}>{label}</a>)}</nav>
          <div className="header-actions">
            <QuoteDialog><Button className="header-cta">AGENDAR AVALIAÇÃO <ArrowRight /></Button></QuoteDialog>
            <Sheet>
              <SheetTrigger asChild><Button className="menu-button" size="icon" aria-label="Abrir menu"><Menu /></Button></SheetTrigger>
              <SheetContent className="mobile-sheet">
                <SheetHeader><SheetTitle><BrandMark /></SheetTitle><SheetDescription>Navegue pela experiência Apex.</SheetDescription></SheetHeader>
                <nav aria-label="Menu móvel">{navItems.map(([label, href], index) => <SheetClose asChild key={href}><a href={href}><span>0{index + 1}</span>{label}<ArrowRight /></a></SheetClose>)}</nav>
                <div className="sheet-note">MODELO EXCLUSIVO • IGNIS</div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>

      <section ref={heroRef} className="hero" onPointerMove={moveHeroLight}>
        <img className="hero-image" src="/images/hero-apex.webp" alt="Automóvel preto em estúdio premium de detalhamento" />
        <div className="hero-noise" />
        <div className="hero-pointer-light" aria-hidden="true" />
        <div className="hero-scanner" aria-hidden="true"><i /></div>
        <div className="hero-sigil" aria-hidden="true"><span>APEX / 01</span><i /></div>
        <div className="hero-rail" aria-hidden="true"><span>PRECISION</span><i /><span>PROTECTION</span><i /><span>PERFORMANCE</span></div>
        <div className="shell hero-inner">
          <div className="hero-copy">
            <span className="eyebrow"><i /> PRECISÃO EM CADA DETALHE</span>
            <h1>O BRILHO<br />NÃO É O FIM.<br /><em>É O PADRÃO.</em></h1>
            <p>Detailing de alta precisão para quem não aceita o comum. Técnica, proteção e acabamento levados ao limite.</p>
            <div className="hero-actions">
              <QuoteDialog><Button className="button-primary" size="lg">QUERO CUIDAR DO MEU CARRO <ArrowRight /></Button></QuoteDialog>
              <Button asChild className="button-ghost" variant="ghost" size="lg"><a href="#resultado">VER TRANSFORMAÇÃO <ArrowDown /></a></Button>
            </div>
          </div>
          <div className="hero-spec"><div><span>01</span><p>AVALIAÇÃO<br />TÉCNICA</p></div><div><span>02</span><p>PROCESSO<br />CONTROLADO</p></div><div><span>03</span><p>RESULTADO<br />INSPECIONADO</p></div></div>
        </div>
        <div className="hero-scroll"><span>SCROLL TO EXPLORE</span><i /></div>
      </section>

      <div className="precision-ticker" aria-hidden="true"><div>
        <span>PAINT CORRECTION</span><i /> <span>CERAMIC PROTECTION</span><i /> <span>INTERIOR DETAILING</span><i /> <span>PRECISION FINISH</span><i />
        <span>PAINT CORRECTION</span><i /> <span>CERAMIC PROTECTION</span><i /> <span>INTERIOR DETAILING</span><i /> <span>PRECISION FINISH</span><i />
      </div></div>

      <section className="manifesto"><div className="shell manifesto-grid reveal">
        <div className="section-code">/ APEX STANDARD</div>
        <div><p className="manifesto-kicker">NÃO É UMA LAVAGEM.</p><h2>É UM PROCESSO DE<br /><span>RESTAURAÇÃO VISUAL.</span></h2></div>
        <p className="manifesto-copy">Cada superfície pede uma leitura diferente. Nosso método combina produtos profissionais, ferramentas específicas e decisões técnicas para revelar o melhor estado do veículo — sem atalhos.</p>
      </div></section>

      <section id="servicos" className="services-section section-pad"><div className="shell">
        <div className="section-heading reveal"><div><span className="eyebrow">/ TRATAMENTOS</span><h2>SERVIÇOS DE<br />ALTA PERFORMANCE</h2></div><p>Escolha o cuidado ideal ou comece por uma avaliação técnica. O tratamento certo depende do estado real do veículo.</p></div>
        <div className="service-grid reveal">{services.map((service) => { const Icon = service.icon; return <article key={service.index} className="service-card"><span className="service-ghost">{service.index}</span><div className="service-top"><span>{service.index}</span><Icon /></div><h3>{service.title}</h3><p>{service.copy}</p><div className="service-meta"><i />{service.meta}<ArrowRight /></div></article>; })}</div>
      </div></section>

      <section id="resultado" className="result-section section-pad"><div className="shell result-grid reveal">
        <div className="result-copy"><span className="eyebrow">/ RESULTADO VISÍVEL</span><h2>ARRASTE.<br />COMPARE.<br /><em>ENTENDA.</em></h2><p>O acabamento fala por si. Arraste a linha sobre a imagem para simular a diferença entre uma pintura opaca e uma superfície tecnicamente corrigida.</p><div className="result-note"><Gauge /><span><strong>Controle de acabamento</strong>Leitura sob iluminação técnica</span></div></div>
        <div className="compare-wrap"><BeforeAfter /><div className="compare-caption"><span>SIMULAÇÃO VISUAL INTERATIVA</span><p>Deslize para comparar</p></div></div>
      </div></section>

      <section className="interior-feature">
        <img src="/images/interior-detail.webp" alt="Detalhamento premium de interior automotivo" /><div className="interior-overlay" />
        <div className="shell interior-content reveal"><span className="big-index">03</span><div><span className="eyebrow">/ DETAILING INTERNO</span><h2>POR DENTRO,<br />O MESMO PADRÃO.</h2><p>Higienização técnica, tratamento de couro e acabamento preciso nas áreas que quase ninguém vê.</p><a href="#diagnostico">ENCONTRAR O TRATAMENTO IDEAL <ArrowRight /></a></div></div>
      </section>

      <section id="metodo" className="method-section section-pad"><div className="shell reveal">
        <div className="section-heading compact-heading"><div><span className="eyebrow">/ NOSSO MÉTODO</span><h2>DA LEITURA À ENTREGA</h2></div><p>Um fluxo claro para transformar cuidado em resultado previsível.</p></div>
        <div className="method-line">{[["01", "Inspeção", "Estado da pintura, interior e necessidades reais."], ["02", "Estratégia", "Tratamento, produtos e etapas definidos para o veículo."], ["03", "Execução", "Processo controlado, sem pressa e sem improviso."], ["04", "Entrega", "Revisão final e orientação de manutenção."]].map(([index, title, text]) => <article key={index}><span>{index}</span><i /><h3>{title}</h3><p>{text}</p></article>)}</div>
      </div></section>

      <section id="diagnostico" className="diagnostic-section section-pad"><div className="shell diagnostic-grid reveal">
        <div className="diagnostic-intro"><span className="eyebrow">/ DIAGNÓSTICO RÁPIDO</span><h2>O QUE SEU<br />CARRO PRECISA?</h2><p>Selecione o principal incômodo e veja uma indicação inicial de tratamento.</p><small>* Recurso demonstrativo. A avaliação presencial define o processo correto.</small></div>
        <div className="diagnostic-panel"><p className="panel-label">SELECIONE UMA OPÇÃO</p><div className="symptom-grid">{symptoms.map((symptom, index) => <button key={symptom.label} className={selectedSymptom === index ? "active" : ""} onClick={() => setSelectedSymptom(index)}><span>{String(index + 1).padStart(2, "0")}</span>{symptom.label}<Check /></button>)}</div><div className="recommendation"><div><span>RECOMENDAÇÃO INICIAL</span><strong>{recommendation.result}</strong></div><QuoteDialog><Button className="button-primary">SOLICITAR AVALIAÇÃO <ArrowRight /></Button></QuoteDialog></div></div>
      </div></section>

      <section className="final-cta"><div className="final-grid" aria-hidden="true" /><div className="shell final-inner reveal"><div><span className="eyebrow">/ PRONTO PARA ELEVAR O PADRÃO?</span><h2>SEU CARRO.<br /><em>NO MELHOR ESTADO.</em></h2></div><div className="final-action"><p>Comece com uma avaliação e descubra o tratamento certo para o seu veículo.</p><QuoteDialog><Button className="button-light" size="lg"><MessageCircle /> FALAR COM UM ESPECIALISTA</Button></QuoteDialog></div></div></section>

      <footer><div className="shell footer-top"><div className="footer-brand"><BrandMark /><p>Detailing de alta precisão.<br />Modelo demonstrativo de presença digital.</p></div><div className="footer-col"><span>NAVEGAÇÃO</span>{navItems.map(([label, href]) => <a key={href} href={href}>{label}</a>)}</div><div className="footer-col"><span>CONTATO DEMO</span><p><MapPin /> Juiz de Fora — MG</p><p><Clock3 /> Seg — Sáb / 08h às 18h</p></div></div><div className="shell footer-bottom"><p>APEX DETAIL STUDIO © 2026</p><p>Projeto demonstrativo desenvolvido por <strong>IGNIS SOLUÇÕES DIGITAIS</strong></p></div></footer>

      <QuoteDialog><Button className="mobile-whatsapp" aria-label="Abrir simulação de orçamento"><MessageCircle /><span>ORÇAMENTO</span></Button></QuoteDialog>
    </main>
  );
}
