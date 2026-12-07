import { ICONS, type IconName } from "./icon-data";

/** Icone de linha da marca (kit Coli). Decorativo: o texto ao lado diz o que e. */
export function Icon({ name, className = "size-12" }: { name: IconName; className?: string }) {
  return <svg aria-hidden viewBox="0 0 120 120" className={className} dangerouslySetInnerHTML={{ __html: ICONS[name] }} />;
}
