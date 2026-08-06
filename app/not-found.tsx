import type { Metadata } from "next";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Monogram } from "@/components/brand/Monogram";
import { img, BLUR } from "@/lib/images";

export const metadata: Metadata = {
  title: "Página não encontrada",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="grain relative flex min-h-[100svh] items-center overflow-hidden bg-ink">
      <Image
        src={img.bathDark}
        alt=""
        fill
        sizes="100vw"
        placeholder="blur"
        blurDataURL={BLUR}
        className="object-cover opacity-25"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/80 to-ink/60" />

      <div className="relative z-10 w-full px-[var(--shell)] py-24">
        <Monogram className="mb-10 h-9 w-9 text-chalk/70" />
        <p className="eyebrow mb-6 flex items-center gap-3">
          <span className="h-px w-8 bg-brass" />
          Erro 404
        </p>
        <h1 className="h-display max-w-[16ch] text-[clamp(2.4rem,8vw,6rem)] text-chalk">
          Esse vão não existe.
        </h1>
        <p className="copy mt-7 max-w-[46ch] text-[15px] md:text-lg">
          A página que você procurou foi movida ou nunca chegou a ser
          instalada. Volte ao início ou veja os projetos já entregues.
        </p>
        <div className="mt-11 flex flex-col gap-3 sm:flex-row sm:gap-5">
          <Button href="/" variant="solid" size="lg" className="w-full sm:w-auto">
            Voltar ao início
          </Button>
          <Button href="/projetos" variant="outline" size="lg" className="w-full sm:w-auto">
            Ver projetos
          </Button>
        </div>
      </div>
    </section>
  );
}
