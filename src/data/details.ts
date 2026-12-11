import type { L } from '../i18n';

/**
 * Detalle técnico de un proyecto (arquitectura, decisiones, desarrollo).
 * Cada proyecto vive en src/data/details/<slug>.ts y exporta `default` de este tipo.
 */
export type ProjectDetail = {
  /** El problema real, en 2-4 frases */
  problem: L;
  /** 3-4 cifras verificadas; v corto ("19/19", "8,7 M") */
  metrics?: { v: string; l: L }[];
  /** Arquitectura como cadena de capas/componentes, de arriba (usuario) hacia abajo (datos/infra) */
  architecture: {
    intro: L;
    layers: { name: string | L; detail: L; tech?: string[] }[];
  };
  /** Diagramas reales (webp en public/media/<slug>/), fondo claro */
  diagrams?: { src: string; alt: L }[];
  /** Decisiones de diseño con su porqué */
  decisions: { title: L; why: L }[];
  /** Cómo se construyó: equipo, commits, pruebas, CI, despliegue */
  development?: { k: L; v: L }[];
  /** Lo aprendido o lo que haría distinto (opcional, honesto) */
  lessons?: L[];
};

const mods = import.meta.glob<{ default: ProjectDetail }>('./details/*.ts', { eager: true });
export const details: Record<string, ProjectDetail> = Object.fromEntries(
  Object.entries(mods).map(([path, mod]) => [path.split('/').pop()!.replace(/\.ts$/, ''), mod.default]),
);
