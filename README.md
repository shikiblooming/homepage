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
