<p align="center"><img src="docs/cover.png" alt="Landing Builder: Build pages from blocks and manage CMS collections." width="100%"></p>

# Landing Builder

**Build pages from blocks and manage CMS collections.** Open-source, self-hosted alternative to Webflow.

ブロックを並べてページを作り、CMSも管理できるアプリです。Webflowの代わりに、自分の環境で動かせるオープンソースです。

[![CI](https://github.com/postcabinets-jp/landing-builder/actions/workflows/ci.yml/badge.svg)](https://github.com/postcabinets-jp/landing-builder/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-111111)](LICENSE)
![TypeScript](https://img.shields.io/badge/TypeScript-111111?logo=typescript&logoColor=white)
![Next.js](https://img.shields.io/badge/Next.js-111111?logo=nextdotjs&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-111111?logo=supabase&logoColor=white)

[English](#english) · [日本語](#日本語)

## English

> **Early stage.** This app has not had a security review. Try it, fork it, and build on it, but don't store real customer data in it yet.

### What it does

- **Sites** — create and delete sites
- **Pages** — create and manage site pages
- **Editor** — save page blocks
- **Collections** — create CMS collections
- **CMS items** — create and publish items

### Not built yet

- **Form submissions** — there is a list screen, but no endpoint to receive entries
- **Media uploads** — the upload control is not connected

### Run it locally

You need Node.js 22 and a [Supabase](https://supabase.com) project.

1. Clone and install.

   ```bash
   git clone https://github.com/postcabinets-jp/landing-builder.git
   cd landing-builder
   npm install
   ```

2. Run the migration in the Supabase SQL editor.

   - `supabase/migrations/20260701000001_initial_schema.sql`

3. Create `.env.local`.

   ```bash
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
   NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co

   # optional / 任意
   NEXT_PUBLIC_APP_URL=http://localhost:3000
   SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
   ```

4. Start the app and open http://localhost:3000.

   ```bash
   npm run dev
   ```

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fpostcabinets-jp%2Flanding-builder&env=NEXT_PUBLIC_SUPABASE_ANON_KEY,NEXT_PUBLIC_SUPABASE_URL&project-name=landing-builder)

### Stack and tests

Next.js 16 · React 19 · TypeScript 5 · Supabase · Tailwind CSS 4 · Zod 4

`npm test` runs unit tests for input validation. There are no end-to-end tests yet.

## 日本語

> **開発の初期段階です。** セキュリティの専門的な確認は受けていません。試用や改造は自由ですが、実際の顧客データはまだ入れないでください。

### できること

- **サイト**: サイトを作成・削除
- **ページ**: サイトのページを作成・管理
- **エディタ**: ページのブロックを保存
- **コレクション**: CMSのコレクションを作成
- **CMS項目**: 項目を作成・公開

### まだできないこと

- **フォームの受付**: 一覧画面はありますが、送信を受け取る処理がありません
- **画像などのアップロード**: ボタンはありますが、動きません

### 手元で動かす

Node.js 22と[Supabase](https://supabase.com)のプロジェクトが必要です。

1. コードを取得して、必要なパッケージを入れます。

   ```bash
   git clone https://github.com/postcabinets-jp/landing-builder.git
   cd landing-builder
   npm install
   ```

2. SupabaseのSQLエディタで、次のファイルを実行します。

   - `supabase/migrations/20260701000001_initial_schema.sql`

3. 上の英語の手順3と同じ内容で`.env.local`を作ります。

4. `npm run dev`で起動し、http://localhost:3000 を開きます。

`npm test`で入力チェックの単体テストが動きます。画面を通したテストはまだありません。

## License

[MIT](LICENSE)

---

Built by [POSTCABINETS](https://post-cabinets.com) in Osaka, Japan. More projects: [github.com/postcabinets-jp](https://github.com/postcabinets-jp)
