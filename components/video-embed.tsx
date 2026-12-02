"use client";

import { type ReactNode, useState } from "react";
import { Glyph } from "@/components/icons";

/**
 * A YouTube video that fills its (positioned) parent. Until it is played
 * only the poster passed as children is shown, so nothing is loaded from
 * YouTube, and no cookie is set, unless the visitor asks for the video.
 */
export function VideoEmbed({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  /** The poster: usually the article's photograph. */
  children?: ReactNode;
}) {
  const [playing, setPlaying] = useState(false);

  if (playing) {
    return (
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
        title={title}
        allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
        allowFullScreen
        className="absolute inset-0 size-full"
      />
    );
  }

  return (
    <button
      type="button"
      onClick={() => setPlaying(true)}
      aria-label={`Play video: ${title}`}
      className="group absolute inset-0 block size-full cursor-pointer text-white"
    >
      {children}
      <span className="absolute inset-0 bg-navy-900/35 transition-colors duration-300 group-hover:bg-navy-900/20" />
      <span className="absolute left-1/2 top-1/2 flex size-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-blue-900 transition-transform duration-300 ease-out group-hover:scale-105 lg:size-24">
        <Glyph name="play" size={26} className="translate-x-0.5" />
      </span>
      <span className="absolute bottom-0 left-0 bg-lilac-200 px-4 py-2.5 text-xs font-medium text-blue-900">
        Watch the video
      </span>
    </button>
  );
}
