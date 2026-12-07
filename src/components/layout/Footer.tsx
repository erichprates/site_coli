import Link from "next/link";
import { CoMark } from "@/components/ui/CoPattern";
import { Confirm } from "@/components/ui/Confirm";
import { Logo } from "@/components/ui/Logo";
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from "@/components/ui/SocialIcons";
import { empreendimentos } from "@/content/empreendimentos";
import { mainNav, secondaryNav, site } from "@/content/site";

const socialIcons = { Instagram: InstagramIcon, Facebook: FacebookIcon } as const;

const linkClass = "inline-block py-1 underline-offset-4 hover:underline";

/** Rodape de todas as paginas: Grupo Coli, CRECI, redes, privacidade. */
export function Footer() {
  const institucional = [...mainNav.slice(2), ...secondaryNav].filter((item) => item.href !== "/privacidade");
  return (
    <footer className="relative overflow-hidden bg-azul text-branco">
      <CoMark className="absolute -bottom-[12%] -right-[8%] w-[78%] max-w-[70rem] text-azul-claro" />
      <div className="container-page relative pb-8 pt-12 md:pb-10 md:pt-[clamp(4.5rem,9vw,8rem)]">
        <div className="grid gap-10 lg:grid-cols-[1.3fr_2fr] lg:gap-14">
          <div>
            <Logo className="h-14 w-auto md:h-24" title="Coli" />
            <p className="display mt-5 text-[1.375rem] font-light leading-tight md:mt-10 md:max-w-[12ch] md:text-display-md">{site.slogan}</p>

            <ul className="mt-7 flex flex-wrap items-center gap-2 min-[360px]:gap-3 md:mt-10">
              <li>
                <a
                  href={`https://wa.me/${site.whatsapp.number}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`WhatsApp ${site.whatsapp.display}`}
                  className="flex h-11 items-center gap-2 whitespace-nowrap rounded-full border border-branco/35 pl-3.5 pr-4 text-small font-medium min-[360px]:h-12 min-[360px]:gap-2.5 min-[360px]:pl-4 min-[360px]:pr-5 min-[360px]:text-body transition-colors hover:bg-branco hover:text-azul"
                >
                  <WhatsAppIcon className="size-5 shrink-0" />
                  {site.whatsapp.display}
                </a>
              </li>
              {site.social.map((s) => {
                const SocialIcon = socialIcons[s.label];
                return (
                  <li key={s.href}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${s.label} ${s.handle}`}
                      className="flex size-11 items-center justify-center rounded-full border min-[360px]:size-12 border-branco/35 transition-colors hover:bg-branco hover:text-azul"
                    >
                      <SocialIcon className="size-5" />
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="grid grid-cols-2 gap-x-6 border-t border-line-light pt-8 text-small md:text-body lg:border-t-0 lg:pt-0">
            <nav aria-label="Empreendimentos">
              <h2 className="label mb-3 text-branco/75 md:mb-5">Empreendimentos</h2>
              <ul className="md:space-y-1">
                {empreendimentos.map((e) => (
                  <li key={e.slug}>
                    <Link href={`/empreendimentos/${e.slug}`} className={linkClass}>
                      {e.name}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link href="/obras-entregues" className={linkClass}>
                    Obras entregues
                  </Link>
                </li>
              </ul>
            </nav>
            <nav aria-label="Institucional">
              <h2 className="label mb-3 text-branco/75 md:mb-5">A Coli</h2>
              <ul className="md:space-y-1">
                {institucional.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className={linkClass}>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>

        {/* No celular a ultima linha deixa livre o canto do botao fixo de WhatsApp. */}
        <div className="mt-8 flex flex-col gap-3 border-t border-line-light pt-6 text-[0.8125rem] text-branco/85 md:mt-20 md:flex-row md:items-center md:justify-between md:gap-4 md:pt-7 md:text-small">
          <p className="flex flex-wrap items-center gap-x-2 gap-y-2">
            <span>
              {site.group} · {site.legalName}
            </span>
            <span className="whitespace-nowrap">
              <Confirm text={site.creci} />
            </span>
          </p>
          <p className="flex flex-wrap gap-x-5 gap-y-1 pr-20 md:pr-24">
            <Link href="/privacidade" className="py-1 underline-offset-4 hover:underline">
              Privacidade e cookies
            </Link>
            <span className="py-1">© {new Date().getFullYear()} Coli</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
