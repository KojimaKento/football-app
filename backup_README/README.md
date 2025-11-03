# Football Standings 🐳

Docker + PostgreSQL + React + TypeScript + FastAPIで構築されたサッカー順位表アプリケーション

## 🌟 特徴

✅ **完全Dockerベース** - ワンコマンドで起動  
✅ **PostgreSQLデータベース** - 本格的なデータ永続化  
✅ **FastAPI + React** - モダンなフルスタック構成  
✅ **型安全** - TypeScript & Pydantic  
✅ **自動ドキュメント** - Swagger UI対応  
✅ **5つのリーグ対応** - プレミア、ラ・リーガ、ブンデス、セリエA、リーグ・アン

## 🚀 クイックスタート

```bash
# 1. プロジェクトディレクトリに移動
cd football-app

# 2. Dockerコンテナを起動
docker compose up -d --build

# 3. ブラウザでアクセス
# http://localhost
```

詳細は `QUICKSTART.md` を参照してください。

## 📋 システム構成

```
┌─────────────────────────────────────┐
│      Docker Environment             │
│                                     │
│  Frontend (React + TypeScript)     │
│  ↓                                  │
│  Backend (FastAPI + Python)        │
│  ↓                                  │
│  Database (PostgreSQL)             │
└─────────────────────────────────────┘
```

## 🛠 技術スタック

### フロントエンド
- React 18
- TypeScript
- Vite
- Nginx

### バックエンド
- FastAPI
- SQLAlchemy
- Pydantic
- Python 3.11

### データベース
- PostgreSQL 16

### インフラ
- Docker
- Docker Compose

## 📚 ドキュメント

- **[QUICKSTART.md](QUICKSTART.md)** - 3分で起動する方法
- **[DOCKER_SETUP_GUIDE.md](DOCKER_SETUP_GUIDE.md)** - 完全なセットアップガイド
- **[backend/README.md](backend/README.md)** - バックエンド詳細

## 🎯 主な機能

- 5つの主要リーグの順位表表示
- リアルタイムリーグ切り替え
- 上位チーム・降格圏のハイライト表示
- レスポンシブデザイン
- RESTful API
- 自動生成APIドキュメント

## 🌐 アクセスURL

| サービス | URL | 説明 |
|---------|-----|------|
| フロントエンド | http://localhost | メイン画面 |
| バックエンドAPI | http://localhost:8000 | API |
| APIドキュメント | http://localhost:8000/docs | Swagger UI |
| ReDoc | http://localhost:8000/redoc | 別形式のドキュメント |

## 🔧 開発コマンド

```bash
# コンテナの起動
docker compose up -d

# コンテナの停止
docker compose down

# ログの確認
docker compose logs -f

# データベースの完全リセット
docker compose down -v
docker compose up -d --build
```

## 🗄 データベーススキーマ

### leagues テーブル
- id (主キー)
- name
- country
- flag
- season

### teams テーブル
- id (主キー)
- name
- league_id (外部キー)
- rank
- played
- won, drawn, lost
- goals_for, goals_against
- goal_difference
- points

## 🎨 スクリーンショット

アプリケーションはダークスポーツテーマで、以下の機能を持っています：
- リーグボタンによる切り替え
- 順位に応じたカラーコーディング
- ホバー効果とアニメーション
- レスポンシブ対応

## 🔐 環境変数

`.env.example`をコピーして`.env`を作成し、必要に応じて編集してください。

```bash
cp .env.example .env
```

## 🚢 デプロイ

Docker Composeを使用しているため、以下のプラットフォームに簡単にデプロイできます：
- AWS ECS
- Google Cloud Run
- Azure Container Instances
- DigitalOcean App Platform

## 🤝 コントリビューション

プルリクエスト歓迎！

## 📝 ライセンス

MIT License

## 👨‍💻 作成者

Football Standings App

---

**バージョン**: 2.0.0 (Docker + PostgreSQL対応)  
**最終更新**: 2025年10月13日
