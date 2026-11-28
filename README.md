# homepage

shikiblooming のホームページのリポジトリです。
[Astro](https://astro.build)で作成した静的サイトを、GitHub Actionsで、GitHub Pagesに公開する構成です。

## 必要なツール

miseを使用してローカル管理しています。

```sh
mise trust   # 初回のみ実行
mise install
pnpm install
```

## コマンド

| コマンド              | 内容                                                       |
| :-------------------- | :--------------------------------------------------------- |
| `pnpm install`        | 依存パッケージをインストールする                           |
| `pnpm dev`            | 開発サーバーを `localhost:4321` で起動する                 |
| `pnpm build`          | 本番用のサイトを `./dist/` にビルドする                    |
| `pnpm preview`        | ビルドしたサイトを、デプロイ前に手元で確認する             |
| `pnpm astro ...`      | `astro add` や `astro check` などの CLI コマンドを実行する |
| `pnpm astro --help`   | Astro CLI のヘルプを表示する                               |

## 内容の編集

| 変えたいもの                              | 編集するファイル                                 |
| :---------------------------------------- | :----------------------------------------------- |
| 名前・自己紹介文・趣味・SNS              | `src/data/profile.ts`                            |
| サイト名・説明文・ヘッダーのメニュー      | `src/site.config.ts`                             |
| テーマカラー・余白などの見た目            | `src/styles/global.css`（`:root` の変数）        |
| フォント                                  | `astro.config.mjs` の `fonts`                    |
| トップページのセクションの並び順          | `src/pages/index.astro`                          |

- アバター画像は `src/assets/avatar.jpg`（正方形推奨）。差し替えるときはこのファイルを置き換える。ファビコンは `public/favicon.png` と `public/apple-touch-icon.png`。
- SNS の `service` に指定できる値は `src/data/types.ts` の `SocialService` を参照（アイコンは [Simple Icons](https://simpleicons.org/) を利用）。

## ディレクトリ構成

```text
src/
├── data/            # 表示する内容（profile.ts）と型（types.ts）
├── components/
│   ├── sections/    # トップページの各セクション（Hero / About / Hobbies / Links）
│   ├── Section.astro    # セクション見出しの共通枠
│   ├── Header.astro / Footer.astro
│   └── SocialIcon.astro
├── layouts/BaseLayout.astro  # 全ページ共通の <head>・ヘッダー・フッター
├── pages/           # ページ（index.astro / 404.astro）
├── styles/global.css
└── site.config.ts
```

## 今後ページを増やすとき

ポートフォリオや成果物など、件数が増えていく情報は [Content Collections](https://docs.astro.build/en/guides/content-collections/) で管理するのがおすすめです。

1. `src/content/works/*.md` のように 1 件 1 ファイルで書く
2. `src/content.config.ts` でコレクションとスキーマを定義する
3. `src/pages/works/index.astro`（一覧）と `src/pages/works/[id].astro`（詳細）を `BaseLayout` で作る
4. `src/site.config.ts` の `nav` に `{ label: 'Works', href: '/works' }` を追加する

トップページに「最近の成果物」を出したい場合は、`src/components/sections/` に新しいセクションを作り、`Section.astro` で囲んで `index.astro` に追加します。
