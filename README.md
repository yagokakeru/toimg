## Getting Started

このプロジェクトでは`pnpm`を使います。

### リポジトリをクローンして、依存関係をインストール
```bash
git clone https://github.com/yagokakeru/toimg.git
cd toimg
pnpm i
```

### .envファイルを用意
microCMSの型ファイルを生成するときに`.env`でないと生成できない。

```bash
NEXT_PUBLIC_APP_ENV=development

NEXT_PUBLIC_AD_FORMAT=
NEXT_PUBLIC_AD_CLIENT=

# 本番環境のみ設定する。ローカルでは空のままにする
GMT_ID=

MICROCMS_API_KEY=
MICROCMS_API_INFO_API_KEY=
MICROCMS_SERVICE_DOMAIN=

NEXT_PUBLIC_SendGrid_API_KEY=
```

### 開発サーバーを起動

```bash
pnpm dev
```

[http://localhost:3000](http://localhost:3000) をブラウザで開いて確認する。

## ブランチ運用と環境

| 環境 | URL | ブランチ |
|---|---|---|
| 本番環境 | https://toimg.kakechimaru.com/ | `main` |
| テスト環境 | https://staging.toimg.kakechimaru.com/ | `dev` |
| PRプレビュー | PRごとにVercelが自動で発行 | 作業ブランチ |

テスト環境とPRプレビューの閲覧にはVercelへのログインが必要です。検索エンジンには登録されず（noindex）、GTMも読み込まれません。広告は表示確認のため読み込みます。

サイトの更新は`dev`からブランチを切って作業してください。  
`main`へのマージはテスト環境での検証が終わってからマージしてください。
