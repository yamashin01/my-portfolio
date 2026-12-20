"use client";

import type { ImageLoaderProps } from "next/image";

/**
 * next/image のカスタムローダー。
 * microCMS の画像は microCMS の画像API（?w=&q=&fm=webp）で縮小・変換するため、
 * Vercel の画像最適化（無料枠に上限あり）を使いません。
 * それ以外の画像（public/ 内など）は、そのまま表示します。
 */
export default function imageLoader({ src, width, quality }: ImageLoaderProps) {
  if (src.startsWith("https://images.microcms-assets.io/")) {
    const url = new URL(src);
    url.searchParams.set("w", String(width));
    url.searchParams.set("q", String(quality ?? 75));
    url.searchParams.set("fm", "webp");
    return url.toString();
  }
  return src;
}
