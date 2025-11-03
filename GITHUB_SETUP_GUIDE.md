# 🐙 GitHub完全セットアップガイド

このガイドでは、Football StandingsプロジェクトをGitHubに公開する方法を説明します。

---

## 📋 前提条件

- [x] Gitがインストールされている
- [x] GitHubアカウントを持っている

### Gitのインストール確認

```bash
git --version
# Git version 2.x.x が表示されればOK
```

---

## 🚀 GitHubへの公開手順

### Step 1: GitHubで新しいリポジトリを作成

1. https://github.com にログイン
2. 右上の「+」→「New repository」をクリック
3. 以下を入力：
   - **Repository name**: `football-app`
   - **Description**: `Docker + PostgreSQL + React + TypeScript + FastAPI サッカー順位表アプリ`
   - **Public** または **Private** を選択
   - **Add README**, **.gitignore**, **license** は**チェックしない**（既に存在するため）
4. 「Create repository」をクリック

### Step 2: ローカルリポジトリの初期化

```bash
# プロジェクトディレクトリに移動
cd football-app

# Gitリポジトリを初期化
git init

# すべてのファイルをステージング
git add .

# 初回コミット
git commit -m "Initial commit: Docker + PostgreSQL + React + FastAPI"
```

### Step 3: GitHubリポジトリと接続

```bash
# GitHubリポジトリをリモートとして追加（YOUR_USERNAMEを自分のユーザー名に置き換え）
git remote add origin https://github.com/KojimaKento/football-app.git

# メインブランチの名前を確認・変更
git branch -M main

# GitHubにプッシュ
git push -u origin main
```

---

## 🔐 GitHub Secretsの設定（CI/CD用）

GitHub Actionsで自動デプロイを有効にするには、以下のSecretsを設定してください。

### Step 1: Docker Hubアカウントの準備

1. https://hub.docker.com でアカウントを作成
2. アクセストークンを生成

### Step 2: GitHub Secretsを追加

1. GitHubリポジトリページで「Settings」をクリック
2. 左サイドバーの「Secrets and variables」→「Actions」をクリック
3. 「New repository secret」をクリックして以下を追加：

| Secret名 | 値 |
|---------|---|
| `DOCKER_USERNAME` | Docker Hubのユーザー名 |
| `DOCKER_PASSWORD` | Docker Hubのアクセストークン |

---

## 📝 追加・更新したファイル一覧

GitHubを利用するために、以下のファイルを追加・更新しました：

### 追加ファイル（8個）

1. **README_GITHUB.md**
   - GitHubのプロジェクトトップページ用README
   - バッジ、スクリーンショット、リンク付き
   - 現在の`README.md`をこれに置き換えてください

2. **CONTRIBUTING.md**
   - コントリビューションガイド
   - コミットメッセージ規約
   - プルリクエストの作成方法

3. **LICENSE**
   - MITライセンス
   - 著作権情報

4. **.github/workflows/ci-cd.yml**
   - GitHub Actions設定
   - 自動テスト・ビルド・デプロイ

5. **.github/ISSUE_TEMPLATE/bug_report.md**
   - バグ報告用テンプレート

6. **.github/ISSUE_TEMPLATE/feature_request.md**
   - 機能リクエスト用テンプレート

7. **.github/pull_request_template.md**
   - プルリクエスト用テンプレート

8. **GITHUB_SETUP_GUIDE.md**（このファイル）
   - GitHub完全セットアップガイド

### 更新ファイル（1個）

1. **.gitignore**
   - PostgreSQLデータディレクトリ追加
   - テストカバレッジディレクトリ追加

---

## 📂 ディレクトリ構造（GitHub用ファイル追加後）

```
football-app/
├── .github/
│   ├── workflows/
│   │   └── ci-cd.yml              ✨ 自動テスト・デプロイ
│   ├── ISSUE_TEMPLATE/
│   │   ├── bug_report.md          ✨ バグ報告テンプレート
│   │   └── feature_request.md     ✨ 機能リクエストテンプレート
│   └── pull_request_template.md   ✨ PRテンプレート
├── src/
├── backend/
├── README_GITHUB.md                ✨ GitHub用README（新）
├── README.md                       （既存のまま）
├── CONTRIBUTING.md                 ✨ コントリビューションガイド
├── LICENSE                         ✨ ライセンス
├── GITHUB_SETUP_GUIDE.md          ✨ このファイル
├── .gitignore                      ✅ 更新済み
└── (その他のファイル)
```

---

## 🔄 README.mdの置き換え

GitHub用の詳細なREADMEに置き換えます：

```bash
# 既存のREADME.mdをバックアップ
mv README.md README_ORIGINAL.md

# GitHub用READMEをREADME.mdにリネーム
mv README_GITHUB.md README.md

# コミット
git add .
git commit -m "docs: update README for GitHub"
git push
```

---

## ✅ GitHub機能の有効化

### 1. GitHub Actionsの有効化

リポジトリページの「Actions」タブで自動的に有効化されます。

### 2. Issuesの有効化

「Settings」→「General」→「Features」で「Issues」にチェック。

### 3. Discussionsの有効化（オプション）

「Settings」→「General」→「Features」で「Discussions」にチェック。

### 4. Wikiの有効化（オプション）

「Settings」→「General」→「Features」で「Wikis」にチェック。

---

## 🏷️ タグとリリース

### バージョンタグの作成

```bash
# v1.0.0としてタグ付け
git tag -a v1.0.0 -m "Version 1.0.0: Initial release"

# タグをプッシュ
git push origin v1.0.0
```

### GitHubでリリースを作成

1. GitHubリポジトリページで「Releases」をクリック
2. 「Create a new release」をクリック
3. タグを選択（v1.0.0）
4. リリースノートを記入
5. 「Publish release」をクリック

---

## 🌿 ブランチ戦略

### 推奨ブランチ構成

```
main          # 本番環境（安定版）
├── develop   # 開発版
├── feature/* # 新機能開発
├── fix/*     # バグ修正
└── docs/*    # ドキュメント更新
```

### developブランチの作成

```bash
# developブランチを作成
git checkout -b develop

# GitHubにプッシュ
git push -u origin develop
```

### 保護ルールの設定（推奨）

1. 「Settings」→「Branches」をクリック
2. 「Add rule」をクリック
3. Branch name pattern: `main`
4. 以下をチェック：
   - ✅ Require pull request reviews before merging
   - ✅ Require status checks to pass before merging
   - ✅ Include administrators
5. 「Create」をクリック

---

## 🔔 通知設定

### Webhookの設定（Slack通知など）

1. 「Settings」→「Webhooks」をクリック
2. 「Add webhook」をクリック
3. Payload URLを入力
4. イベントを選択

---

## 📊 GitHub Insights

リポジトリの「Insights」タブで以下を確認できます：

- **Pulse**: 最近のアクティビティ
- **Contributors**: コントリビューター一覧
- **Traffic**: ページビューとクローン数
- **Commits**: コミット履歴グラフ

---

## 🎯 GitHub Actionsワークフロー

`.github/workflows/ci-cd.yml`で以下が自動実行されます：

### プルリクエスト・プッシュ時
1. ✅ フロントエンドのリント・テスト・ビルド
2. ✅ バックエンドのリント・テスト
3. ✅ Dockerイメージのビルドテスト
4. ✅ Docker Composeの起動テスト

### mainブランチへのマージ時
1. ✅ 上記すべて
2. ✅ Docker Hubへのイメージプッシュ

---

## 🛡️ セキュリティ

### Dependabotの有効化

1. 「Settings」→「Security」→「Code security and analysis」
2. 「Dependabot alerts」を有効化
3. 「Dependabot security updates」を有効化

### Code scanningの有効化

1. 「Security」タブ→「Code scanning」
2. 「Set up code scanning」をクリック
3. 「CodeQL Analysis」を選択

---

## 📈 GitHub Projectsの活用

タスク管理にGitHub Projectsを使用できます：

1. 「Projects」タブ→「New project」
2. テンプレートを選択（例: Kanban board）
3. Issueをプロジェクトに追加

---

## 🎨 READMEバッジの追加

`README.md`に以下のバッジを追加できます：

```markdown
[![CI/CD](https://github.com/KojimaKento/football-app/actions/workflows/ci-cd.yml/badge.svg)](https://github.com/KojimaKento/football-app/actions)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Docker](https://img.shields.io/badge/Docker-Ready-blue?logo=docker)](https://www.docker.com/)
```

---

## 📞 サポート

問題が発生した場合：

1. [GitHub Docs](https://docs.github.com)を確認
2. リポジトリでIssueを作成
3. [GitHub Community](https://github.community/)で質問

---

## ✅ チェックリスト

GitHubへの公開前に確認：

- [ ] すべてのファイルが最新
- [ ] .gitignoreが正しく設定されている
- [ ] 機密情報（パスワードなど）が含まれていない
- [ ] README.mdが詳細
- [ ] LICENSEファイルがある
- [ ] .github/ディレクトリが設定されている
- [ ] リポジトリが作成されている
- [ ] 初回プッシュが完了している
- [ ] GitHub Actionsが動作している（初回プッシュ後）

---

## 🎉 完了！

これでGitHub上でプロジェクトを管理できるようになりました！

### 次のステップ

1. `README_GITHUB.md`を`README.md`に置き換え
2. 初回プッシュを実行
3. GitHub Actionsの動作を確認
4. 必要に応じてSecretsを設定
5. チーム開発を開始！

---

**Happy Coding! 🚀**
