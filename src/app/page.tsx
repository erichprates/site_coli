import { ExpandSection } from "@/components/motion/ExpandSection";
import { FadeUp } from "@/components/motion/FadeUp";
import { IntroCurtain } from "@/components/motion/IntroCurtain";
import { ParallaxImage } from "@/components/motion/Parallax";
import { RevealImage } from "@/components/motion/RevealImage";
import { RevealLines } from "@/components/motion/RevealLines";
import { ScrubText } from "@/components/motion/ScrubText";
import { ContactSection } from "@/components/sections/ContactSection";
import { EmpreendimentoCard } from "@/components/sections/EmpreendimentoCard";
import { HeroVideo } from "@/components/sections/HeroVideo";
import { Numbers } from "@/components/sections/Numbers";
import { ObrasCarousel } from "@/components/sections/ObrasCarousel";
import { ArrowLink, Button } from "@/components/ui/Button";
import { CoMark } from "@/components/ui/CoPattern";
import { Icon } from "@/components/ui/Icon";
import { Picture, RenderTag } from "@/components/ui/Picture";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { empreendimentos } from "@/content/empreendimentos";
import { home } from "@/content/home";
import { vitrine } from "@/content/obras";

export default function Home() {
  const [destaque, ...demais] = empreendimentos;
  return (
    <main>
      <IntroCurtain />
      <HeroVideo {...home.hero} />

      {/* Manifesto curto */}
      <section className="container-page section">
        <p className="label mb-8 text-azul">{home.manifesto.label}</p>
        <ScrubText as="h2" text={home.manifesto.text} className="display max-w-[24ch] text-display-lg font-light leading-[1.08] text-azul" />
        <FadeUp className="mt-10">
          <ArrowLink href={home.manifesto.link.href} className="text-azul">
            {home.manifesto.link.label}
          </ArrowLink>
        </FadeUp>
      </section>

      {/* Empreendimentos a venda */}
      <section className="container-page pb-[var(--spacing-section)]" aria-labelledby="h-empreendimentos">
        <SectionHeader
          label={home.empreendimentos.label}
          lines={home.empreendimentos.lines}
          note={home.empreendimentos.note}
          action={<ArrowLink href={home.empreendimentos.action.href} className="text-azul">{home.empreendimentos.action.label}</ArrowLink>}
        />
        <div className="grid gap-x-6 gap-y-14 lg:grid-cols-2 lg:gap-y-20">
          <div className="lg:col-span-2">
            <EmpreendimentoCard item={destaque} layout="wide" />
          </div>
          {demais.map((e, i) => (
            <EmpreendimentoCard key={e.slug} item={e} index={i} />
          ))}
        </div>
      </section>

      {/* Prova de solidez */}
      <ExpandSection className="bg-azul text-branco">
        <CoMark className="absolute -right-[10%] top-[6%] w-[70%] max-w-[64rem] text-azul-claro" />
        <section className="container-page section relative">
          <div className="grid gap-10 md:grid-cols-[1.4fr_1fr] md:items-end">
            <div>
              <p className="label mb-6 text-branco/80">{home.solidez.label}</p>
              <RevealLines lines={home.solidez.lines} className="display text-display-xl font-light" />
            </div>
            <FadeUp delay={0.15} className="md:justify-self-end">
              <p className="lead max-w-[26ch] text-branco/90">{home.solidez.text}</p>
            </FadeUp>
          </div>
          <div className="mt-14 md:mt-24">
            <Numbers items={home.solidez.numbers} />
          </div>
          <FadeUp className="mt-12">
            <Button href={home.solidez.link.href} variant="branco" size="lg">
              {home.solidez.link.label}
            </Button>
          </FadeUp>
        </section>
      </ExpandSection>

      {/* Padrao construtivo */}
      <section className="container-page section">
        <SectionHeader label={home.padrao.label} lines={home.padrao.lines} note={home.padrao.note} />
        <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <RevealImage className="aspect-[4/5] rounded-card bg-pedra-escura lg:sticky lg:top-28 lg:aspect-auto lg:h-[calc(100svh-9rem)] lg:max-h-[46rem]">
            <Picture image={home.padrao.image} fill sizes="(min-width: 1024px) 60vw, 200vw" />
            <RenderTag />
          </RevealImage>
          <div>
            <ul>
              {home.padrao.pillars.map((p, i) => (
                <FadeUp as="li" key={p.title} delay={i * 0.06} className="grid grid-cols-[auto_1fr] gap-x-6 border-b border-line py-9 first:border-t md:gap-x-9 md:py-11">
                  <Icon name={p.icon} className="size-14 md:size-16" />
                  <div>
                    <h3 className="display text-display-md text-azul">{p.title}</h3>
                    <p className="mt-4 max-w-[42ch] text-body-lg text-mute">{p.text}</p>
                  </div>
                </FadeUp>
              ))}
            </ul>
            <FadeUp className="mt-10">
              <ArrowLink href={home.padrao.link.href} className="text-azul">
                {home.padrao.link.label}
              </ArrowLink>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* Regioes */}
      <section className="bg-branco">
        <div className="container-page section">
          <SectionHeader label={home.regioes.label} lines={home.regioes.lines} note={home.regioes.note} />
          <div className="grid gap-x-6 gap-y-16 md:grid-cols-2">
            {home.regioes.items.map((r, i) => (
              <article key={r.name} className={i === 1 ? "md:mt-28" : ""}>
                <RevealImage className="aspect-[5/4] rounded-card bg-pedra-escura" delay={i * 0.1}>
                  <Picture image={r.image} fill sizes="(min-width: 768px) 60vw, 130vw" />
                  {r.image.render && <RenderTag />}
                </RevealImage>
                <FadeUp delay={0.1}>
                  <p className="label mt-7 text-bronze-texto">{r.cities}</p>
                  <h3 className="display mt-3 text-display-lg font-light text-azul">{r.name}</h3>
                  <p className="mt-5 max-w-[40ch] text-body-lg text-mute">{r.text}</p>
                  <div className="mt-6">
                    <ArrowLink href={r.link.href} className="text-azul">
                      {r.link.label}
                    </ArrowLink>
                  </div>
                </FadeUp>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Obras entregues */}
      <section className="container-page section overflow-x-clip">
        <SectionHeader
          label={home.obras.label}
          lines={home.obras.lines}
          note={home.obras.note}
          action={<ArrowLink href={home.obras.action.href} className="text-azul">{home.obras.action.label}</ArrowLink>}
        />
        <ObrasCarousel items={vitrine} />
      </section>

      {/* Investir */}
      <section className="relative isolate overflow-hidden text-branco">
        <ParallaxImage className="!absolute inset-0 -z-10">
          <Picture image={home.investir.image} fill sizes="130vw" />
        </ParallaxImage>
        <div aria-hidden className="absolute inset-0 -z-10 bg-noite/60" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-noite/80 via-noite/30 to-transparent" />
        <div className="container-page flex min-h-[92svh] flex-col justify-end py-[var(--spacing-section)]">
          <p className="label mb-6 text-branco/85">{home.investir.label}</p>
          <RevealLines lines={home.investir.lines} className="display text-display-xl font-light" />
          <FadeUp delay={0.15}>
            <p className="lead mt-8 max-w-[36ch] text-branco/90">{home.investir.text}</p>
            <div className="mt-9">
              <Button href={home.investir.link.href} variant="branco" size="lg">
                {home.investir.link.label}
              </Button>
            </div>
          </FadeUp>
        </div>
        <RenderTag />
      </section>

      <ContactSection lines={home.contato.lines} text={home.contato.text} origem="/#contato" />
    </main>
  );
}
