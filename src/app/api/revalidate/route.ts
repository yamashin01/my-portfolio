import { createHmac, timingSafeEqual } from "node:crypto";
import { revalidateTag } from "next/cache";
import { POSTS_TAG } from "@/lib/content";

/**
 * microCMS の Webhook（カスタム通知）を受けて、記事のキャッシュを更新します。
 * microCMS 側でシークレットを設定し、同じ値を MICROCMS_WEBHOOK_SECRET に入れてください。
 * 署名（x-microcms-signature）は、リクエスト本文の HMAC-SHA256（16進数）です。
 */
export async function POST(request: Request) {
  const secret = process.env.MICROCMS_WEBHOOK_SECRET;
  if (!secret) {
    return Response.json(
      { message: "MICROCMS_WEBHOOK_SECRET is not set" },
      { status: 500 },
    );
  }

  const body = await request.text();
  const signature = request.headers.get("x-microcms-signature") ?? "";
  const expected = createHmac("sha256", secret).update(body).digest("hex");

  const a = Buffer.from(signature);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !timingSafeEqual(a, b)) {
    return Response.json({ message: "Invalid signature" }, { status: 401 });
  }

  revalidateTag(POSTS_TAG, "max");
  return Response.json({ revalidated: true });
}
