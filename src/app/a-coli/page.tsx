import type { Metadata } from "next";
import { Counter } from "@/components/motion/Counter";
import { ExpandSection } from "@/components/motion/ExpandSection";
import { FadeUp } from "@/components/motion/FadeUp";
import { ParallaxImage } from "@/components/motion/Parallax";
import { RevealLines } from "@/components/motion/RevealLines";
import { PhotoSlides } from "@/components/sections/PhotoSlides";
import { Button } from "@/components/ui/Button";
import { Confirm } from "@/components/ui/Confirm";
import { Icon } from "@/components/ui/Icon";
import { Picture } from "@/components/ui/Picture";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { coli } from "@/content/coli";
import { home } from "@/content/home";
import { JsonLd, breadcrumbLd, pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "A Coli: história, padrão construtivo e valores",
  description: "Mais de 40 anos construindo no Vale do Paraíba e no Litoral Norte de São Paulo. Conheça a trajetória, o padrão construtivo e os valores da Coli.",
  path: "/a-coli",
});

export default function AColi() {
  return (
    <main>
      <JsonLd data={breadcrumbLd([["Início", "/"], ["A Coli", "/a-coli"]])} />

      {/* Abertura: chamada de um lado, foto do outro, e os numeros logo abaixo. */}
      <section className="container-page pt-[clamp(7rem,15svh,9.5rem)]">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-end lg:gap-16">
          <div className="lg:pb-4">
            <p className="rise label mb-6 text-azul">{coli.intro.label}</p>
            <RevealLines as="h1" lines={coli.intro.lines} className="display whitespace-nowrap text-[clamp(2.6rem,5.4vw,5.75rem)] font-light leading-[1.02] text-azul" onLoad delay={0.1} />
            <p className="rise lead mt-8 max-w-[30ch]" style={{ ["--rise-delay" as string]: "0.35s" }}>
              {coli.intro.lead}
            </p>
          </div>
          <div className="rise" style={{ ["--rise-delay" as string]: "0.25s" }}>
            <ParallaxImage className="aspect-[4/3] rounded-card bg-pedra-escura lg:aspect-auto lg:h-[min(62svh,40rem)]" amount={7}>
              <Picture image={coli.image} fill eager sizes="(min-width: 1024px) 55vw, 100vw" />
            </ParallaxImage>
          </div>
        </div>

        <dl className="mt-10 grid grid-cols-2 border-t border-line md:mt-14 lg:grid-cols-4">
          {home.solidez.numbers.map((n, i) => (
            <FadeUp key={n.label} delay={i * 0.07} className={`flex flex-col-reverse justify-end gap-1 border-b border-line py-6 md:py-8 ${i % 2 === 1 ? "border-l pl-5 md:pl-8" : "pr-4"} ${i === 2 ? "lg:border-l lg:pl-8" : ""}`}>
              <dt className="text-small text-mute md:text-body">{n.label}</dt>
              <dd className="display whitespace-nowrap text-[clamp(2rem,4.2vw,4rem)] font-light leading-[1.05] text-azul">
                <Counter value={n.value} prefix={n.prefix} suffix={n.suffix} />
              </dd>
            </FadeUp>
          ))}
        </dl>
      </section>

      {/* Manifesto: texto corrido ao lado das fotos, em vez de uma frase por tela. */}
      <section className="container-page py-[clamp(4.5rem,9vw,8rem)]">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start lg:gap-20">
          <FadeUp className="lg:sticky lg:top-28">
            <PhotoSlides images={coli.manifestoFotos} sizes="(min-width: 1024px) 40vw, 100vw" className="aspect-[4/3] rounded-card bg-pedra-escura lg:aspect-[4/5]" />
          </FadeUp>
          <div>
            <p className="label mb-6 text-azul">Manifesto</p>
            <RevealLines lines={["Há 42 anos, a Coli constrói.", "Prédios que seguem de pé, firmes."]} className="display text-display-md font-light text-azul" />
            <FadeUp delay={0.1} className="mt-8 max-w-[54ch] space-y-4 text-body-lg text-grafite">
              {coli.manifesto.slice(1).map((p) => (
                <p key={p}>{p}</p>
              ))}
            </FadeUp>
            <RevealLines lines={coli.manifestoEnd} className="display mt-10 text-display-lg text-azul" />
          </div>
        </div>
      </section>

      {/* Trajetoria: a chamada e os marcos. As obras, uma a uma, estao na pagina Obras entregues. */}
      <ExpandSection className="bg-azul text-branco">
        <section className="container-page relative py-[clamp(4.5rem,9vw,8rem)]">
          <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-end lg:gap-20">
            <div>
              <p className="label mb-6 text-branco/80">Trajetória</p>
              <RevealLines lines={["Quatro décadas,", "obra a obra."]} className="display text-display-xl font-light" />
            </div>
            <FadeUp delay={0.1}>
              <p className="max-w-[44ch] text-body-lg text-branco/90">
                Do Residencial Regina, entregue em Ubatuba em 1989, às seis torres do Renaissance, em Taubaté. São mais de 30 empreendimentos em sete cidades do Litoral Norte, do Vale do Paraíba e do Sul de Minas.
              </p>
              <div className="mt-8">
                <Button href="/obras-entregues" variant="branco" size="lg">
                  Ver as obras entregues, ano a ano
                </Button>
              </div>
            </FadeUp>
          </div>

          <ol className="mt-14 border-b border-branco/20 md:mt-20">
            {coli.trajetoria.map((t, i) => (
              <FadeUp as="li" key={t.year} delay={(i % 4) * 0.05} blur={false} className="grid gap-x-10 gap-y-1 border-t border-branco/20 py-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,1.3fr)] md:items-baseline md:py-7">
                <p className="display whitespace-nowrap text-[clamp(1.75rem,3vw,2.75rem)] font-light leading-[1.05]">{t.year}</p>
                <h3 className="display mt-2 text-[clamp(1.15rem,1.5vw,1.5rem)] md:mt-0">{t.title}</h3>
                <p className="text-body text-branco/85">{t.text}</p>
              </FadeUp>
            ))}
          </ol>
        </section>
      </ExpandSection>

      {/* Como construimos */}
      <section id="como-construimos" className="container-page scroll-mt-20 py-[clamp(4.5rem,9vw,8rem)]">
        <SectionHeader {...coli.construimos} />
        <ul className="grid gap-4 sm:grid-cols-2 md:gap-5 lg:grid-cols-3">
          {coli.construimos.items.map((item, i) => (
            <FadeUp as="li" key={item.title} delay={(i % 3) * 0.06} className="flex gap-5 rounded-card bg-branco p-6 md:p-8">
              <Icon name={item.icon} className="size-14 shrink-0" />
              <div>
                <h3 className="display text-[clamp(1.35rem,1.8vw,1.75rem)] text-azul">{item.title}</h3>
                <p className="mt-2 text-body text-mute">
                  <Confirm text={item.text} />
                </p>
              </div>
            </FadeUp>
          ))}
        </ul>
      </section>

      {/* Proposito e valores: um card com foto para cada valor. */}
      <section className="bg-branco">
        <div className="container-page py-[clamp(4.5rem,9vw,8rem)]">
          <SectionHeader label={coli.proposito.label} lines={["Construir lugares", "onde a vida fica."]} note="Seis valores que guiam a Coli, do canteiro de obras ao atendimento depois das chaves." />
          <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4 xl:grid-cols-6">
            {coli.valores.map((v, i) => (
              <FadeUp as="li" key={v.title} delay={(i % 6) * 0.05} className="group relative isolate flex aspect-[3/4] flex-col justify-end overflow-hidden rounded-card bg-noite p-4 text-branco md:p-5">
                <Picture image={v.image} fill sizes="(min-width: 1280px) 17vw, (min-width: 768px) 33vw, 50vw" className="-z-10" imgClassName="transition-transform duration-[1800ms] ease-out-expo group-hover:scale-[1.07]" />
                <span aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-noite/95 via-noite/45 to-noite/15" />
                <h3 className="display text-[clamp(1.15rem,1.5vw,1.5rem)] font-light">{v.title}</h3>
                <p className="mt-1.5 text-balance text-small leading-snug text-branco/90">{v.text}</p>
              </FadeUp>
            ))}
          </ul>
        </div>
      </section>

      {/* Responsabilidade */}
      <section className="container-page py-[clamp(4.5rem,9vw,8rem)]">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-20">
          <ParallaxImage className="aspect-[4/3] rounded-card bg-pedra-escura lg:aspect-[5/4]" amount={7}>
            <Picture image={coli.responsabilidade.image} fill sizes="(min-width: 1024px) 50vw, 100vw" />
          </ParallaxImage>
          <div>
            <p className="label mb-6 text-azul">{coli.responsabilidade.label}</p>
            <RevealLines lines={coli.responsabilidade.lines} className="display text-display-lg font-light text-azul" />
            <FadeUp delay={0.1} className="mt-8 max-w-[48ch] space-y-4 text-body-lg text-grafite">
              {coli.responsabilidade.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </FadeUp>
          </div>
        </div>
      </section>
    </main>
  );
}
