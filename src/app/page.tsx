import { ExpandSection } from "@/components/motion/ExpandSection";
import { Counter } from "@/components/motion/Counter";
import { FadeUp } from "@/components/motion/FadeUp";
import { IntroCurtain } from "@/components/motion/IntroCurtain";
import { ParallaxImage } from "@/components/motion/Parallax";
import { RevealLines } from "@/components/motion/RevealLines";
import { ScrubText } from "@/components/motion/ScrubText";
import { EmpreendimentoCard } from "@/components/sections/EmpreendimentoCard";
import { HeroVideo } from "@/components/sections/HeroVideo";
import { Numbers } from "@/components/sections/Numbers";
import { ObrasCarousel } from "@/components/sections/ObrasCarousel";
import { PhotoSlides } from "@/components/sections/PhotoSlides";
import { ArrowLink, Button } from "@/components/ui/Button";
import { CoMark } from "@/components/ui/CoPattern";
import { SimpleIcon } from "@/components/ui/SimpleIcon";
import { Picture, RenderTag } from "@/components/ui/Picture";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { empreendimentos } from "@/content/empreendimentos";
import { home } from "@/content/home";
import { obras } from "@/content/obras";

export default function Home() {
  return (
    <main>
      <IntroCurtain />
      <HeroVideo {...home.hero} />

      {/* Manifesto curto: a frase em destaque, o numero grande e o apoio ao lado */}
      <section className="container-page section">
        <p className="label mb-8 text-azul">{home.manifesto.label}</p>
        <ScrubText as="h2" text={home.manifesto.headline} className="display max-w-[15ch] text-display-xl font-light leading-[1.02] text-azul" />
        <div className="mt-14 grid gap-8 border-t border-line pt-10 md:mt-24 md:grid-cols-12 md:items-end md:gap-6 md:pt-14">
          <p aria-hidden className="display whitespace-nowrap text-[clamp(6.5rem,21vw,22rem)] font-light leading-[0.78] text-bronze md:col-span-7">
            <Counter value={home.manifesto.number.value} prefix={home.manifesto.number.prefix} />
          </p>
          <FadeUp className="md:col-span-4 md:col-start-9 md:pb-[1.5vw]">
            <p className="lead text-azul">{home.manifesto.support}</p>
            <ArrowLink href={home.manifesto.link.href} className="mt-8 text-azul">
              {home.manifesto.link.label}
            </ArrowLink>
          </FadeUp>
        </div>
      </section>

      {/* Empreendimentos a venda */}
      <section className="container-page pb-[var(--spacing-section)]" aria-labelledby="h-empreendimentos">
        <SectionHeader
          label={home.empreendimentos.label}
          highlight
          lines={home.empreendimentos.lines}
          note={home.empreendimentos.note}
        />
        <div className="grid gap-6 lg:grid-cols-3">
          {empreendimentos.map((e, i) => (
            <EmpreendimentoCard key={e.slug} item={e} index={i} />
          ))}
        </div>
        <FadeUp className="mt-14 flex flex-col items-start gap-6 border-t border-line pt-8 md:mt-20 md:flex-row md:items-center md:justify-between md:pt-10">
          <p className="lead max-w-[30ch] text-azul">{home.empreendimentos.cta.text}</p>
          <Button href={home.empreendimentos.cta.href} variant="bronze" size="lg">
            {home.empreendimentos.cta.label}
          </Button>
        </FadeUp>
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
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <FadeUp className="lg:col-span-5">
            <PhotoSlides images={home.padrao.images} sizes="(min-width: 1024px) 40vw, 100vw" className="aspect-[4/3] rounded-card bg-pedra-escura lg:aspect-auto lg:h-full lg:min-h-[26rem]" />
          </FadeUp>
          <div className="flex flex-col lg:col-span-7">
            <ul className="grid gap-x-12 border-t border-line sm:grid-cols-2">
              {home.padrao.pillars.map((p, i) => (
                <FadeUp as="li" key={p.title} delay={(i % 2) * 0.06} className="border-b border-line py-7 md:py-8">
                  <SimpleIcon name={p.icon} className="size-7 text-bronze" />
                  <h3 className="display mt-4 text-[1.375rem] leading-[1.15] text-azul md:text-[1.5rem]">{p.title}</h3>
                  <p className="mt-2.5 max-w-[38ch] text-body text-mute">{p.text}</p>
                </FadeUp>
              ))}
            </ul>
            <FadeUp className="mt-8">
              <ArrowLink href={home.padrao.link.href} className="text-azul">
                {home.padrao.link.label}
              </ArrowLink>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* Obras entregues: vem logo depois do padrao construtivo, no mesmo fundo, entao so tem respiro embaixo. */}
      <section className="container-page overflow-x-clip pb-[var(--spacing-section)]">
        <SectionHeader
          label={home.obras.label}
          lines={home.obras.lines}
          note={home.obras.note}
          action={<Button href={home.obras.action.href}>{home.obras.action.label}</Button>}
        />
        <ObrasCarousel items={obras} />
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
    </main>
  );
}
