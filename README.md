# my-portfolio

yamashin01 のポートフォリオサイトです。[portfolio-starter](https://github.com/Singuralitylabs/portfolio-starter) を元に、Works・About・Contact を追加しています。

- Next.js 16（App Router、TypeScript、Tailwind CSS）
- microCMS（記事の管理）
- Vercel（公開）

microCMS を設定しなくても、サンプル記事ですぐに動きます。

## 構成

```
src/
├── app/                    画面（トップ、Works、Blog、About、Contact、sitemap）
│   └── api/revalidate/     microCMS の Webhook を受けてキャッシュを更新
├── config/site.ts          サイト名・自己紹介・スキル・経歴・連絡先（まずここを書き換える）
├── components/             部品
└── lib/content/            記事の取得処理（ここだけが取得元を知っている）
    ├── index.ts            画面から呼ぶ関数（getPosts / getWorks など）
    ├── types.ts            Post・Work 型と ContentSource インターフェース
    └── sources/
        ├── microcms.ts     microCMS から取得
        └── mock.ts         サンプルの記事と制作実績
```

### 取得元の差し替え

画面は `@/lib/content` の関数だけを使います。取得元を変えるときは、`sources/` に `ContentSource` を実装したファイルを足し、`index.ts` の `getSource()` で選ぶようにします。フェーズ2で自作の管理画面（DB）に切り替えるときも、画面側は変えずに済みます。

環境変数 `CONTENT_SOURCE` で `microcms` / `mock` を明示できます。空のときは、microCMS の環境変数があれば microCMS、なければサンプル記事を使います。

## 1. 準備（最初の1回だけ）

| 必要なもの | Mac | Windows |
| --- | --- | --- |
| Node.js（LTS。`.nvmrc` は 26） | [公式サイト](https://nodejs.org/ja/download)のインストーラー | [公式サイト](https://nodejs.org/ja/download)のインストーラー |
| Git | ターミナルで `xcode-select --install` | [Git for Windows](https://gitforwindows.org/) |
| エディタ | [VS Code](https://code.visualstudio.com/) など | 同左 |
| アカウント | GitHub、Vercel（Hobby）、microCMS（Hobby） | 同左 |

コマンドは、Mac は「ターミナル」、Windows は「PowerShell」で実行します。インストール後に次を実行し、バージョンが表示されれば OK です。

```bash
node -v
git --version
```

## 2. 自分のリポジトリを作る

1. このリポジトリの GitHub ページで **Use this template** → **Create a new repository** を押します。
2. Owner は自分の個人アカウントにします（各自のアカウントで開発・公開します）。
3. 作ったリポジトリを手元に clone して、依存パッケージを入れます。

```bash
git clone https://github.com/<自分のユーザー名>/<リポジトリ名>.git
cd <リポジトリ名>
npm install
```

## 3. 手元で動かす

```bash
npm run dev
```

ブラウザで http://localhost:3000 を開きます。サンプル記事が表示されれば成功です。止めるときは `Ctrl + C` です（Mac も同じ）。

次に `src/config/site.ts` を自分の情報に書き換えます。公開してよい情報だけを書いてください。

## 4. microCMS を設定する

1. [microCMS](https://microcms.io/) でサービスを作ります（Hobby プラン）。
2. **API を作成** で、次の内容の API を作ります。
   - API 名: ブログ、エンドポイント: `blogs`、型: **リスト形式**
   - フィールド（フィールド ID / 種類）

     | フィールド ID | 種類 | 必須 |
     | --- | --- | --- |
     | `title` | テキストフィールド | はい |
     | `description` | テキストエリア | いいえ |
     | `content` | リッチエディタ | はい |
     | `eyecatch` | 画像 | いいえ |
3. 同じように、制作実績の API を作ります。
   - API 名: 制作実績、エンドポイント: `works`、型: **リスト形式**

     | フィールド ID | 種類 | 必須 |
     | --- | --- | --- |
     | `title` | テキストフィールド | はい |
     | `summary` | テキストエリア | はい |
     | `content` | リッチエディタ | いいえ |
     | `thumbnail` | 画像 | いいえ |
     | `techStack` | テキストフィールド（カンマ区切り。例: `Next.js, microCMS`） | いいえ |
     | `siteUrl` | テキストフィールド | いいえ |
     | `repositoryUrl` | テキストフィールド | いいえ |
4. 記事と制作実績を1つずつ作って公開します。
5. 環境変数のファイルを作ります。

   Mac:
   ```bash
   cp .env.example .env.local
   ```
   Windows（PowerShell）:
   ```powershell
   Copy-Item .env.example .env.local
   ```
6. `.env.local` に値を入れます。
   - `MICROCMS_SERVICE_DOMAIN`: 管理画面の URL `https://xxxx.microcms.io` の `xxxx`
   - `MICROCMS_API_KEY`: 「API キー管理」のキー（GET 権限だけで足ります）
7. `npm run dev` をやり直し、microCMS の記事と制作実績が表示されることを確かめます。

`.env.local` は Git に含まれません。API キーをコードや GitHub に書かないでください。

## 5. Vercel で公開する

1. [Vercel](https://vercel.com/) に GitHub でログインし、**Add New → Project** で自分のリポジトリを Import します。
2. **Environment Variables** に `MICROCMS_SERVICE_DOMAIN`、`MICROCMS_API_KEY`、`MICROCMS_WEBHOOK_SECRET`（任意の長いランダム文字列）、`NEXT_PUBLIC_SITE_URL`（公開URL）を入れて **Deploy** します。
3. 以降は `main` に push すると本番に、Pull Request を作るとプレビュー環境に自動で公開されます。

## 6. 記事の更新を反映する（Webhook）

ページは1時間キャッシュされます。記事を公開したらすぐ反映したいときは、microCMS の Webhook を設定します。

1. microCMS の API 設定 → **Webhook** → **カスタム通知** を追加します（`blogs` と `works` の両方に設定します）。
2. URL: `https://<自分のサイト>.vercel.app/api/revalidate`
3. シークレット: Vercel に入れた `MICROCMS_WEBHOOK_SECRET` と同じ値
4. 通知のタイミングで、コンテンツの公開・更新・削除を選びます。

## よく使うコマンド

| コマンド | 内容 |
| --- | --- |
| `npm run dev` | 開発サーバーを起動 |
| `npm run build` | 本番用にビルド |
| `npm run lint` | ESLint でチェック |
| `npm run typecheck` | 型チェック |

GitHub Actions（`.github/workflows/ci.yml`）で、Pull Request ごとに lint・型チェック・ビルドを実行します。依存パッケージの更新は Dependabot が月1回 Pull Request を作ります。

## 画像について

microCMS の画像は、microCMS の画像API（`?w=` `&fm=webp`）で縮小・変換して表示します（`src/lib/image-loader.ts`）。Vercel の画像最適化は使わないので、Vercel 側の無料枠を消費しません。

## 無料枠について

各サービスの無料枠（microCMS の転送量、Vercel Hobby の上限など）は、チームのインフラ仕様書を確認してください。最新の条件は公式の料金ページが正です。

- [microCMS 料金プラン](https://microcms.io/pricing)
- [Vercel の料金と制限](https://vercel.com/docs/plans/hobby)

## 参考

- [Next.js ドキュメント](https://nextjs.org/docs)（`node_modules/next/dist/docs/` にも同梱）
- [microCMS ドキュメント](https://document.microcms.io/)
- [microcms-js-sdk](https://github.com/microcmsio/microcms-js-sdk)
