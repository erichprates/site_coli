import { PageIntro } from "@/components/sections/PageIntro";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <main className="min-h-[80svh]">
      <PageIntro label="Erro 404" lines={["Esta página", "não existe."]} lead="O endereço pode ter mudado. Volte para o início ou veja os empreendimentos.">
        <div className="flex flex-wrap gap-3">
          <Button href="/">Página inicial</Button>
          <Button href="/empreendimentos" variant="outline">
            Empreendimentos
          </Button>
        </div>
      </PageIntro>
    </main>
  );
}
