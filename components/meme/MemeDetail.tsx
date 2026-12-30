"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { isTemplate, memeKind, type Meme } from "@/lib/types";
import { MemeArt } from "./MemeArt";
import { DownloadButton } from "./DownloadButton";
import { CaptionStudio } from "./CaptionStudio";
import { useFavorites } from "@/lib/favorites";
import { useAppState } from "@/components/providers/AppState";

interface Props {
  meme: Meme;
}

const SOURCE_NAMES = { giphy: "giphy", reddit: "reddit", seventv: "7tv", noto: "noto emoji" } as const;

function kindLabel(meme: Meme): string {
  if (meme.source === "imgflip" || meme.source === "memegen") return "caption template";
  const noun = memeKind(meme) === "stickers" ? "sticker" : meme.type === "gif" ? "gif" : "image";
  return `${noun} from ${SOURCE_NAMES[meme.source]}`;
}

export function MemeDetail({ meme }: Props) {
  const { has, toggle } = useFavorites();
  const { pushToast } = useAppState();
  const fav = has(meme.id);
  const template = isTemplate(meme);
  const canCaption = meme.type === "image";
  const [captioning, setCaptioning] = useState(template);

  const captionSource = {
    url: meme.media.url,
    slug: meme.slug,
    width: meme.media.width,
    height: meme.media.height,
    boxCount: meme.media.boxCount ?? 2,
    credit: meme.media.credit,
    creditUrl: meme.media.creditUrl,
  };

  return (
    <div className="flex flex-col gap-6">
      <header>
        <span className="inline-block brutal-border bg-acid px-2 py-0.5 font-mono text-[11px] font-bold uppercase tracking-widest text-bg">
          {kindLabel(meme)}
        </span>
        <h1 className="mt-2 font-display text-4xl leading-none md:text-5xl">{meme.title}</h1>
        <p className="mt-2 max-w-prose text-fg-dim">{meme.blurb}</p>
        <p className="mt-1 font-mono text-[11px] uppercase tracking-widest text-fg-dim">
          via{" "}
          <a
            href={meme.media.creditUrl}
            target="_blank"
            rel="noreferrer noopener"
            className="underline hover:text-acid"
          >
            {meme.media.credit}
          </a>
        </p>
      </header>

      {captioning ? (
        <>
          <CaptionStudio source={captionSource} />
          {!template && (
            <button
              onClick={() => setCaptioning(false)}
              className="self-start font-mono text-xs uppercase tracking-widest text-fg-dim hover:text-fg"
            >
              ◄ back to the image
            </button>
          )}
        </>
      ) : (
        <div className="grid gap-6 md:grid-cols-[1.1fr_1fr]">
          <motion.div
            initial={{ opacity: 0, scale: 0.96, rotate: -1 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 200, damping: 22 }}
            className="brutal-border brutal-shadow bg-surface"
          >
            <MemeArt meme={meme} live priority className="aspect-square w-full" />
          </motion.div>

          <div className="flex flex-col gap-4">
            <div className="flex flex-wrap gap-1.5">
              {meme.tags.map((t) => (
                <Link
                  key={t}
                  href={`/?tag=${t}`}
                  scroll={false}
                  className="border-[2px] border-line px-2 py-0.5 font-mono text-[11px] uppercase tracking-wider text-fg-dim hover:bg-fg hover:text-bg"
                >
                  #{t}
                </Link>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <DownloadButton meme={meme} size="lg" />
              {canCaption && (
                <button
                  onClick={() => setCaptioning(true)}
                  className="brutal-border bg-volt px-4 py-3 font-mono text-sm font-bold uppercase tracking-widest text-bg transition-transform hover:-translate-y-0.5"
                >
                  Caption this
                </button>
              )}
              <button
                onClick={() => {
                  toggle(meme);
                  pushToast(fav ? "unfavorited" : "favorited");
                }}
                aria-pressed={fav}
                className="brutal-border bg-surface px-4 py-3 font-mono text-sm font-bold uppercase tracking-widest transition-transform hover:-translate-y-0.5"
              >
                {fav ? "🥜 saved" : "🤍 save"}
              </button>
            </div>
          </div>
        </div>
      )}

      <Link
        href="/"
        scroll={false}
        className="font-mono text-xs uppercase tracking-widest text-fg-dim hover:text-fg"
      >
        ◄ back to the gallery
      </Link>
    </div>
  );
}
