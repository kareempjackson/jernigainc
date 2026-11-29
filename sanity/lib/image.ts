import {
  createImageUrlBuilder,
  type SanityImageSource,
} from "@sanity/image-url";
import { dataset, projectId } from "../env";

const builder = createImageUrlBuilder({ projectId, dataset });

/** URL builder for a Sanity image field, e.g. `urlFor(photo).width(800).url()`. */
export function urlFor(source: SanityImageSource) {
  return builder.image(source);
}

/**
 * Where a cropping frame should keep its eye on a photo, as a CSS
 * `object-position`. Reads the hotspot an editor set in the Studio (carried
 * in the image address as fp-x / fp-y); `fallback` applies when none is set.
 */
export function focalPoint(src: string | undefined, fallback = "50% 50%") {
  const x = src?.match(/[?&]fp-x=([\d.]+)/)?.[1];
  const y = src?.match(/[?&]fp-y=([\d.]+)/)?.[1];
  if (!x || !y) return fallback;
  return `${Number(x) * 100}% ${Number(y) * 100}%`;
}
