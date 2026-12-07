import { FadeUp } from "@/components/motion/FadeUp";
import { Confirm } from "@/components/ui/Confirm";
import { Icon } from "@/components/ui/Icon";
import { SectionHeader } from "@/components/ui/SectionHeader";
import type { Pagina } from "@/content/paginas";
import { ContactSection } from "./ContactSection";
import { PageIntro } from "./PageIntro";

/** Layout das paginas enxutas: abertura, blocos com icone, passos e formulario. */
export function SimplePage({ page }: { page: Pagina }) {
  return (
    <main>
      <PageIntro {...page.intro} />
      <section className="container-page pb-[var(--spacing-section)] pt-10">
        <SectionHeader label={page.blocks.label} lines={page.blocks.lines} />
        <ul className="grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
          {page.blocks.items.map((item, i) => (
            <FadeUp as="li" key={item.title} delay={(i % 3) * 0.06} className="border-t border-line py-9">
              <Icon name={item.icon} className="size-14" />
              <h3 className="display mt-6 text-display-md text-azul">{item.title}</h3>
              <p className="mt-4 max-w-[36ch] text-body-lg text-mute">
                <Confirm text={item.text} />
              </p>
            </FadeUp>
          ))}
        </ul>
        {page.blocks.note && (
          <p className="mt-6 text-small">
            <Confirm text={page.blocks.note} />
          </p>
        )}
      </section>
      {page.steps && (
        <section className="bg-branco">
          <div className="container-page section">
            <SectionHeader label={page.steps.label} lines={page.steps.lines} />
            <ol className="grid gap-x-10 md:grid-cols-3">
              {page.steps.items.map((s, i) => (
                <FadeUp as="li" key={s.title} delay={i * 0.08} className="border-t border-line py-8">
                  <p className="display text-number font-light text-azul">{i + 1}</p>
                  <h3 className="mt-4 text-body-lg font-medium text-grafite">{s.title}</h3>
                  <p className="mt-2 max-w-[34ch] text-body-lg text-mute">
                    <Confirm text={s.text} />
                  </p>
                </FadeUp>
              ))}
            </ol>
          </div>
        </section>
      )}
      <ContactSection {...page.contact} origem={`${page.path}#contato`} />
    </main>
  );
}
