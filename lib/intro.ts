/**
 * Sincroniza a abertura do site com a animação do Hero.
 *
 * A leitura acontece uma única vez, no carregamento do módulo — antes de
 * qualquer efeito — para que Preloader e Hero enxerguem exatamente o
 * mesmo estado e não briguem pelo mesmo sessionStorage.
 */
function detect() {
  if (typeof window === "undefined") return false;
  try {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return false;
    return sessionStorage.getItem("fer:intro") === null;
  } catch {
    return false;
  }
}

export const isFirstVisit = detect();

/** Atraso base do Hero: espera a cortina subir na primeira visita. */
export const introDelay = isFirstVisit ? 1.75 : 0.12;
