"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { site, whatsappLink } from "@/lib/site";
import { products } from "@/lib/products";
import { cn, EASE } from "@/lib/utils";

type Form = {
  nome: string;
  email: string;
  telefone: string;
  cidade: string;
  tipo: string;
  prazo: string;
  produtos: string[];
  mensagem: string;
};

const EMPTY: Form = {
  nome: "",
  email: "",
  telefone: "",
  cidade: "",
  tipo: "Residencial",
  prazo: "Nos próximos 30 dias",
  produtos: [],
  mensagem: "",
};

const TIPOS = ["Residencial", "Comercial", "Corporativo", "Retrofit"];
const PRAZOS = [
  "Nos próximos 30 dias",
  "Em 1 a 3 meses",
  "Em 3 a 6 meses",
  "Ainda estudando",
];

function Field({
  label,
  children,
  hint,
  className,
}: {
  label: string;
  children: React.ReactNode;
  hint?: string;
  className?: string;
}) {
  return (
    <label className={cn("block", className)}>
      <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-silver">
        {label}
      </span>
      <span className="mt-3 block">{children}</span>
      {hint && (
        <span className="mt-2 block font-mono text-[9.5px] uppercase tracking-[0.14em] text-silver/50">
          {hint}
        </span>
      )}
    </label>
  );
}

const inputCls =
  "w-full border-b border-chalk/15 bg-transparent px-0 py-3.5 text-[15px] text-chalk outline-none transition-colors duration-500 placeholder:text-silver/40 focus:border-brass";

export function QuoteForm() {
  const [form, setForm] = useState<Form>(EMPTY);
  const [touched, setTouched] = useState(false);

  const set = <K extends keyof Form>(k: K, v: Form[K]) =>
    setForm((f) => ({ ...f, [k]: v }));

  const toggleProduto = (name: string) =>
    setForm((f) => ({
      ...f,
      produtos: f.produtos.includes(name)
        ? f.produtos.filter((p) => p !== name)
        : [...f.produtos, name],
    }));

  const valid =
    form.nome.trim().length > 1 &&
    /\S+@\S+\.\S+/.test(form.email) &&
    form.telefone.replace(/\D/g, "").length >= 10;

  const buildMessage = () =>
    [
      `Olá, FER ALUMÍNIOS! Gostaria de um orçamento.`,
      ``,
      `Nome: ${form.nome}`,
      `E-mail: ${form.email}`,
      `Telefone: ${form.telefone}`,
      form.cidade && `Cidade: ${form.cidade}`,
      `Tipo de projeto: ${form.tipo}`,
      `Previsão de início: ${form.prazo}`,
      form.produtos.length && `Interesse: ${form.produtos.join(", ")}`,
      ``,
      form.mensagem && `Detalhes: ${form.mensagem}`,
    ]
      .filter(Boolean)
      .join("\n");

  const submit = (canal: "whatsapp" | "email") => {
    setTouched(true);
    if (!valid) return;
    const msg = buildMessage();
    if (canal === "whatsapp") {
      window.open(whatsappLink(msg), "_blank", "noopener,noreferrer");
    } else {
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(
        `Orçamento — ${form.nome}`,
      )}&body=${encodeURIComponent(msg)}`;
    }
  };

  const showError = touched && !valid;

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        submit("whatsapp");
      }}
      noValidate
      className="space-y-10"
    >
      <Reveal kind="up">
        <div className="grid gap-8 sm:grid-cols-2">
          <Field label="Nome completo *">
            <input
              type="text"
              required
              autoComplete="name"
              value={form.nome}
              onChange={(e) => set("nome", e.target.value)}
              placeholder="Como podemos te chamar"
              className={inputCls}
            />
          </Field>

          <Field label="E-mail *">
            <input
              type="email"
              required
              autoComplete="email"
              inputMode="email"
              value={form.email}
              onChange={(e) => set("email", e.target.value)}
              placeholder="voce@email.com"
              className={inputCls}
            />
          </Field>

          <Field label="Telefone / WhatsApp *">
            <input
              type="tel"
              required
              autoComplete="tel"
              inputMode="tel"
              value={form.telefone}
              onChange={(e) => set("telefone", e.target.value)}
              placeholder="(11) 90000-0000"
              className={inputCls}
            />
          </Field>

          <Field label="Cidade da obra">
            <input
              type="text"
              autoComplete="address-level2"
              value={form.cidade}
              onChange={(e) => set("cidade", e.target.value)}
              placeholder="São Paulo — SP"
              className={inputCls}
            />
          </Field>
        </div>
      </Reveal>

      {/* Tipo */}
      <Reveal kind="up" delay={0.06}>
        <fieldset>
          <legend className="font-mono text-[10px] uppercase tracking-[0.18em] text-silver">
            Tipo de projeto
          </legend>
          <div className="mt-4 flex flex-wrap gap-2">
            {TIPOS.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => set("tipo", t)}
                className={cn(
                  "rounded-full border px-5 py-2.5 font-mono text-[10px] uppercase tracking-[0.14em] transition-all duration-500",
                  form.tipo === t
                    ? "border-brass bg-brass text-ink"
                    : "border-chalk/12 text-mist/80 hover:border-chalk/35 hover:text-chalk",
                )}
              >
                {t}
              </button>
            ))}
          </div>
        </fieldset>
      </Reveal>

      {/* Produtos */}
      <Reveal kind="up" delay={0.1}>
        <fieldset>
          <legend className="font-mono text-[10px] uppercase tracking-[0.18em] text-silver">
            O que você precisa
          </legend>
          <div className="mt-4 flex flex-wrap gap-2">
            {products.map((p) => {
              const on = form.produtos.includes(p.name);
              return (
                <button
                  key={p.slug}
                  type="button"
                  aria-pressed={on}
                  onClick={() => toggleProduto(p.name)}
                  className={cn(
                    "rounded-full border px-5 py-2.5 font-mono text-[10px] uppercase tracking-[0.14em] transition-all duration-500",
                    on
                      ? "border-chalk bg-chalk text-ink"
                      : "border-chalk/12 text-mist/80 hover:border-chalk/35 hover:text-chalk",
                  )}
                >
                  {p.name}
                </button>
              );
            })}
          </div>
        </fieldset>
      </Reveal>

      {/* Prazo */}
      <Reveal kind="up" delay={0.14}>
        <Field label="Previsão de início">
          <select
            value={form.prazo}
            onChange={(e) => set("prazo", e.target.value)}
            className={cn(inputCls, "appearance-none cursor-pointer")}
          >
            {PRAZOS.map((p) => (
              <option key={p} value={p} className="bg-graphite text-chalk">
                {p}
              </option>
            ))}
          </select>
        </Field>
      </Reveal>

      {/* Mensagem */}
      <Reveal kind="up" delay={0.18}>
        <Field
          label="Detalhes do projeto"
          hint="Medidas aproximadas, quantidade de vãos, referências — o que tiver"
        >
          <textarea
            rows={4}
            value={form.mensagem}
            onChange={(e) => set("mensagem", e.target.value)}
            placeholder="Conte um pouco sobre a obra"
            className={cn(inputCls, "resize-none")}
          />
        </Field>
      </Reveal>

      {showError && (
        <motion.p
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: EASE }}
          className="font-mono text-[10px] uppercase tracking-[0.16em] text-brass"
        >
          Preencha nome, e-mail e telefone para continuar.
        </motion.p>
      )}

      <Reveal kind="up" delay={0.22}>
        <div className="flex flex-col gap-4 border-t border-chalk/[0.08] pt-9 sm:flex-row sm:items-center">
          <Button type="submit" variant="solid" size="lg" className="w-full sm:w-auto">
            Enviar pelo WhatsApp
          </Button>
          <Button
            type="button"
            variant="outline"
            size="lg"
            arrow={false}
            onClick={() => submit("email")}
            className="w-full sm:w-auto"
          >
            Enviar por e-mail
          </Button>
        </div>
        <p className="mt-6 max-w-[52ch] font-mono text-[9.5px] uppercase leading-relaxed tracking-[0.14em] text-silver/50">
          Seus dados vão direto para a equipe comercial da FER e não são
          compartilhados com terceiros.
        </p>
      </Reveal>
    </form>
  );
}
