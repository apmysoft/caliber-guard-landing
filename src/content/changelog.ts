import data from './changelog.json';
import type { FeatureSlug } from './features';

export interface ChangelogPoint {
  titulo: string;
  texto: string;
  /** Página de la función que amplía esta novedad. */
  funcion?: FeatureSlug;
}

export interface ChangelogEntry {
  version: string;
  date: string;
  /** Fecha de publicación en Google Play; falta en las versiones próximas. */
  isoDate?: string;
  /** Resumen de una línea para la portada. */
  description: string;
  puntos: ChangelogPoint[];
}

const entries = data as ChangelogEntry[];

/** Versiones publicadas, de la más reciente a la más antigua. */
export const released = entries.filter((e) => e.isoDate).reverse();

/** Versiones anunciadas que aún no están en Google Play. */
export const upcoming = entries.filter((e) => !e.isoDate);

/**
 * Ancla de cada versión en /novedades/: «v1.3.2» → «v1-3-2».
 * La app enlaza a estas anclas desde versiones ya publicadas: no cambiar el formato.
 */
export const versionAnchor = (version: string) => version.toLowerCase().replace(/\./g, '-');

export const NOVEDADES_PATH = '/novedades/';
