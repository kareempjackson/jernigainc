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

/**
 * Like `focalPoint`, but centres the hotspot in the frame instead of only
 * leaning towards it: a face a third of the way across a wide photo ends up
 * in the middle of a narrow card. `frame` is the frame's width / height.
 * The photo's own size is read from its Sanity address ("…-800x554.png").
 */
export function focalCenter(
  src: string | undefined,
  frame: number,
  fallback = "50% 50%",
) {
  const x = src?.match(/[?&]fp-x=([\d.]+)/)?.[1];
  const y = src?.match(/[?&]fp-y=([\d.]+)/)?.[1];
  const size = src?.match(/-(\d+)x(\d+)\.\w+(?:\?|$)/);
  if (!x || !y || !size) return focalPoint(src, fallback);
  const photo = Number(size[1]) / Number(size[2]);
  // The share of the photo's width and height that the frame shows.
  const seenX = Math.min(1, frame / photo);
  const seenY = Math.min(1, photo / frame);
  const place = (focus: number, seen: number) =>
    seen >= 1
      ? 50
      : Math.round(
          Math.min(1, Math.max(0, (focus - seen / 2) / (1 - seen))) * 100,
        );
  return `${place(Number(x), seenX)}% ${place(Number(y), seenY)}%`;
}
