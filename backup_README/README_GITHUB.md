# ⚽ Football Standings

[![Docker](https://img.shields.io/badge/Docker-Ready-blue?logo=docker)](https://www.docker.com/)
[![React](https://img.shields.io/badge/React-18-61dafb?logo=react)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.6-3178c6?logo=typescript)](https://www.typescriptlang.org/)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.115-009688?logo=fastapi)](https://fastapi.tiangolo.com/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16-336791?logo=postgresql)](https://www.postgresql.org/)

Docker + PostgreSQL + React + TypeScript + FastAPIで構築されたサッカー順位表アプリケーション

![Screenshot](docs/images/screenshot.png)

## 🌟 特徴

✅ **完全Dockerベース** - ワンコマンドで起動  
✅ **PostgreSQLデータベース** - 本格的なデータ永続化  
✅ **FastAPI + React** - モダンなフルスタック構成  
✅ **型安全** - TypeScript & Pydantic  
✅ **自動ドキュメント** - Swagger UI対応  
✅ **5つのリーグ対応** - プレミア、ラ・リーガ、ブンデス、セリエA、リーグ・アン

## 🚀 クイックスタート

```bash
# リポジトリのクローン
git clone https://github.com/KojimaKento/football-app.git
cd football-app

# Docker起動
docker compose up -d --build

# ブラウザでアクセス
open http://localhost
```

詳細は [QUICKSTART.md](QUICKSTART.md) を参照してください。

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

## 📖 ドキュメント

- **[QUICKSTART.md](QUICKSTART.md)** - 3分で起動する方法
- **[DOCKER_SETUP_GUIDE.md](DOCKER_SETUP_GUIDE.md)** - 完全なセットアップガイド
- **[START_HERE.md](START_HERE.md)** - ステップバイステップの詳細手順
- **[backend/README.md](backend/README.md)** - バックエンド詳細

## 🔧 開発

### ローカル開発環境

```bash
# フロントエンド
cd football-app
npm install
npm run dev

# バックエンド
cd backend
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
uvicorn main:app --reload
```

### テスト

```bash
# フロントエンド
npm run test

# バックエンド
cd backend
pytest
```

## 🗂 プロジェクト構造

```
football-app/
├── src/                 # React + TypeScript
├── backend/             # FastAPI + PostgreSQL
├── docker-compose.yml   # Docker設定
└── docs/                # ドキュメント
```

## 🤝 コントリビューション

プルリクエスト歓迎！以下の手順でコントリビュートできます：

1. このリポジトリをフォーク
2. フィーチャーブランチを作成 (`git checkout -b feature/AmazingFeature`)
3. 変更をコミット (`git commit -m 'Add some AmazingFeature'`)
4. ブランチにプッシュ (`git push origin feature/AmazingFeature`)
5. プルリクエストを作成

詳細は [CONTRIBUTING.md](CONTRIBUTING.md) を参照してください。

## 📝 ライセンス

このプロジェクトは MIT ライセンスの下で公開されています - 詳細は [LICENSE](LICENSE) ファイルを参照してください。

## 👥 作者

Your Name - [@your_twitter](https://twitter.com/your_twitter)

プロジェクトリンク: [https://github.com/KojimaKento/football-app](https://github.com/KojimaKento/football-app)

## 🙏 謝辞

- [FastAPI](https://fastapi.tiangolo.com/)
- [React](https://reactjs.org/)
- [PostgreSQL](https://www.postgresql.org/)
- [Docker](https://www.docker.com/)

---

**Star ⭐ をつけていただけると嬉しいです！**
