"use client";

import { canvasToFile, tweetIntent } from "@/lib/shareCard";

export function ShareButtons({
  tweet,
  makeCanvas,
  filename,
}: {
  tweet: string;
  makeCanvas: () => HTMLCanvasElement;
  filename: string;
}) {
  const post = () => {
    window.open(tweetIntent(tweet), "_blank", "noopener,noreferrer");
  };

  const share = async () => {
    const file = await canvasToFile(makeCanvas(), filename);
    const nav = navigator as Navigator & {
      share?: (data: ShareData & { files?: File[] }) => Promise<void>;
      canShare?: (data: { files: File[] }) => boolean;
    };
    if (nav.share && nav.canShare?.({ files: [file] })) {
      try {
        await nav.share({ files: [file], text: tweet });
        return;
      } catch {
        /* fall through to download */
      }
    }
    const url = URL.createObjectURL(file);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="grid w-full grid-cols-2 gap-2">
      <button type="button" className="btn-primary h-12 rounded-none text-sm" onClick={post}>
        Post on X
      </button>
      <button type="button" className="btn-ghost h-12 rounded-none text-sm" onClick={() => void share()}>
        Share / Save Card
      </button>
    </div>
  );
}
