import { Counter } from "@/components/motion/Counter";
import { FadeUp } from "@/components/motion/FadeUp";

export type NumberItem = { value: number; prefix?: string; suffix?: string; label: string };

/** Provas de solidez: numeros grandes, em grade 2 x 2, que contam ao entrar na tela. */
export function Numbers({ items, tone = "light" }: { items: NumberItem[]; tone?: "light" | "dark" }) {
  const light = tone === "light";
  const line = light ? "border-line-light" : "border-line";
  return (
    <dl className={`grid grid-cols-1 border-t sm:grid-cols-2 ${line}`}>
      {items.map((n, i) => (
        <FadeUp key={n.label} delay={(i % 2) * 0.1} className={`flex flex-col-reverse justify-end gap-1 border-b py-8 md:py-12 ${i % 2 === 1 ? "sm:border-l sm:pl-10 lg:pl-16" : "sm:pr-6"} ${line}`}>
          <dt className={`text-body-lg ${light ? "text-branco/85" : "text-mute"}`}>{n.label}</dt>
          <dd className={`display whitespace-nowrap text-number font-light ${light ? "text-branco" : "text-azul"}`}>
            <Counter value={n.value} prefix={n.prefix} suffix={n.suffix} />
          </dd>
        </FadeUp>
      ))}
    </dl>
  );
}
