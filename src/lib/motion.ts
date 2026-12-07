/** Padroes de animacao do site. Usar sempre estes valores. */
export const ease = {
  /** Saida longa e suave: entradas de texto e imagem. */
  out: [0.16, 1, 0.3, 1],
  /** Entrada e saida: cortinas, menus, mascaras. */
  inOut: [0.65, 0, 0.35, 1],
} as const;

export const duration = { fast: 0.3, base: 0.6, slow: 0.9, reveal: 1.1 } as const;
export const stagger = { lines: 0.09, items: 0.07 } as const;

/** Dispara um pouco antes de o elemento entrar por inteiro na tela, uma vez so. */
export const viewport = { once: true, margin: "0px 0px -10% 0px" } as const;
