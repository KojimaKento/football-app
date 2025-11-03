# Football Standings - Docker完全セットアップガイド 🐳

Docker + PostgreSQLで構築されたサッカー順位表アプリケーション

## 📋 システム構成

このアプリケーションは3つのDockerコンテナで構成されています：

1. **Frontend (React + TypeScript)** - ポート80
2. **Backend (FastAPI + Python)** - ポート8000
3. **Database (PostgreSQL)** - ポート5432

```
┌─────────────────────────────────────────────┐
│         Docker Environment                   │
│                                              │
│  ┌──────────────┐  ┌─────────────────┐     │
│  │   Frontend   │  │    Backend      │     │
│  │   (Nginx)    │◄─┤   (FastAPI)     │     │
│  │   Port: 80   │  │   Port: 8000    │     │
│  └──────────────┘  └────────┬────────┘     │
│                              │               │
│                              ▼               │
│                    ┌────────────────┐       │
│                    │   PostgreSQL   │       │
│                    │   Port: 5432   │       │
│                    └────────────────┘       │
└─────────────────────────────────────────────┘
```

## 🚀 クイックスタート（3ステップ）

### 必要な環境
- Docker Desktop (最新版)
- Docker Compose (最新版)

### Step 1: Dockerのインストール確認

```bash
# Dockerのバージョン確認
docker --version
# 出力例: Docker version 24.0.0, build xxx

# Docker Composeのバージョン確認
docker compose version
# 出力例: Docker Compose version v2.20.0
```

### Step 2: アプリケーションの起動

```bash
# プロジェクトディレクトリに移動
cd football-app

# すべてのコンテナをビルド＆起動（初回は5-10分かかります）
docker compose up --build

# バックグラウンドで起動する場合
docker compose up -d --build
```

### Step 3: ブラウザでアクセス

✅ **フロントエンド**: http://localhost  
✅ **バックエンドAPI**: http://localhost:8000  
✅ **APIドキュメント**: http://localhost:8000/docs

## 📖 詳細な起動手順

### 1. 初回セットアップ

```bash
# 1. プロジェクトディレクトリに移動
cd football-app

# 2. 環境変数ファイルをコピー（オプション）
cp .env.example .env

# 3. Dockerイメージのビルド
docker compose build

# 4. コンテナの起動
docker compose up -d

# 5. ログの確認
docker compose logs -f
```

### 2. 起動確認

```bash
# すべてのコンテナが起動しているか確認
docker compose ps

# 出力例:
# NAME                  STATUS              PORTS
# football_frontend     Up 2 minutes        0.0.0.0:80->80/tcp
# football_backend      Up 2 minutes        0.0.0.0:8000->8000/tcp
# football_postgres     Up 2 minutes        0.0.0.0:5432->5432/tcp
```

### 3. データベースの初期化確認

```bash
# バックエンドのログを確認（自動的にデータベースが初期化されます）
docker compose logs backend

# 以下のようなメッセージが表示されればOK:
# ✓ テーブルを作成しました
# ✓ リーグデータを投入しました
# ✓ 45チームのデータを投入しました
# ✓ データベースの初期化が完了しました！
```

## 🎯 使用方法

### Webアプリケーションの確認

1. ブラウザで http://localhost を開く
2. リーグボタンをクリックして各リーグの順位表を表示
3. 上位チームは緑、降格圏は赤でハイライト表示

### APIの動作確認

#### 方法1: Swagger UIを使用（推奨）

1. http://localhost:8000/docs にアクセス
2. 各エンドポイントを試してみる
3. 「Try it out」ボタンで実際にAPIをテスト

#### 方法2: curlコマンドを使用

```bash
# リーグ一覧を取得
curl http://localhost:8000/api/leagues

# プレミアリーグの順位表を取得
curl http://localhost:8000/api/leagues/premier/standings

# ヘルスチェック
curl http://localhost:8000/health
```

#### 方法3: ブラウザで直接アクセス

```
http://localhost:8000/api/leagues
http://localhost:8000/api/leagues/premier/standings
```

## 🛠 Docker コマンド集

### 基本操作

```bash
# コンテナの起動
docker compose up -d

# コンテナの停止
docker compose down

# コンテナの再起動
docker compose restart

# ログの確認
docker compose logs -f

# 特定のサービスのログ
docker compose logs -f backend
docker compose logs -f frontend
docker compose logs -f postgres
```

### トラブルシューティング

```bash
# すべてのコンテナとボリュームを削除（完全リセット）
docker compose down -v

# 再ビルド（キャッシュなし）
docker compose build --no-cache

# 特定のサービスのみ再起動
docker compose restart backend

# コンテナ内に入る
docker compose exec backend bash
docker compose exec postgres psql -U football_user -d football_db
```

### データベース操作

```bash
# PostgreSQLに接続
docker compose exec postgres psql -U football_user -d football_db

# データベース内で実行できるコマンド例:
# \dt              # テーブル一覧
# \d teams         # teamsテーブルの構造
# SELECT * FROM leagues;  # リーグ一覧
# SELECT * FROM teams WHERE league_id = 'premier';  # プレミアリーグのチーム
# \q               # 終了
```

### データベースの再初期化

```bash
# 1. データを削除
docker compose down -v

# 2. 再起動（自動的に初期化される）
docker compose up -d

# 3. ログで確認
docker compose logs backend
```

## 📁 プロジェクト構造

```
football-app/
├── docker-compose.yml       # Docker Compose設定
├── Dockerfile               # フロントエンド用Dockerfile
├── nginx.conf              # Nginx設定
├── .dockerignore           # Docker除外ファイル
├── .env.example            # 環境変数サンプル
│
├── src/                    # フロントエンドソース
│   ├── components/
│   ├── types.ts
│   ├── leagueData.ts
│   └── App.tsx
│
└── backend/                # バックエンドソース
    ├── Dockerfile          # バックエンド用Dockerfile
    ├── main.py             # FastAPIアプリ
    ├── database.py         # DB設定
    ├── models.py           # DBモデル
    ├── schemas.py          # Pydanticスキーマ
    ├── init_db.py          # DB初期化スクリプト
    └── requirements.txt    # Python依存関係
```

## 🔧 環境変数

`.env`ファイルで以下の設定をカスタマイズできます：

```bash
# データベース
POSTGRES_USER=football_user
POSTGRES_PASSWORD=football_pass
POSTGRES_DB=football_db

# バックエンド
DATABASE_URL=postgresql://football_user:football_pass@postgres:5432/football_db

# フロントエンド
VITE_API_URL=http://localhost:8000
```

## 🐛 トラブルシューティング

### 問題1: ポートが既に使用されている

**エラー**: `Error: bind: address already in use`

**解決策**:
```bash
# 使用中のポートを確認
# Windowsの場合
netstat -ano | findstr :80
netstat -ano | findstr :8000

# Mac/Linuxの場合
lsof -i :80
lsof -i :8000

# または、docker-compose.ymlでポートを変更
# ports:
#   - "8080:80"  # 80の代わりに8080を使用
```

### 問題2: データベース接続エラー

**エラー**: `could not connect to server`

**解決策**:
```bash
# PostgreSQLコンテナが起動しているか確認
docker compose ps postgres

# PostgreSQLのログを確認
docker compose logs postgres

# ヘルスチェック
docker compose exec postgres pg_isready -U football_user -d football_db
```

### 問題3: フロントエンドが表示されない

**解決策**:
```bash
# フロントエンドのログを確認
docker compose logs frontend

# ブラウザのキャッシュをクリア
# Ctrl + Shift + R (Windows/Linux)
# Cmd + Shift + R (Mac)

# コンテナを再ビルド
docker compose down
docker compose build --no-cache frontend
docker compose up -d
```

### 問題4: バックエンドAPIが動かない

**解決策**:
```bash
# バックエンドのログを確認
docker compose logs backend

# データベースが初期化されているか確認
docker compose exec backend python -c "from database import engine; print(engine.table_names())"

# データベースを再初期化
docker compose exec backend python init_db.py
```

## 📊 データベーススキーマ

### Leagues テーブル
```sql
CREATE TABLE leagues (
    id VARCHAR PRIMARY KEY,
    name VARCHAR NOT NULL,
    country VARCHAR NOT NULL,
    flag VARCHAR NOT NULL,
    season VARCHAR DEFAULT '2024/25'
);
```

### Teams テーブル
```sql
CREATE TABLE teams (
    id SERIAL PRIMARY KEY,
    name VARCHAR NOT NULL,
    league_id VARCHAR REFERENCES leagues(id),
    rank INTEGER NOT NULL,
    played INTEGER DEFAULT 0,
    won INTEGER DEFAULT 0,
    drawn INTEGER DEFAULT 0,
    lost INTEGER DEFAULT 0,
    goals_for INTEGER DEFAULT 0,
    goals_against INTEGER DEFAULT 0,
    goal_difference INTEGER DEFAULT 0,
    points INTEGER DEFAULT 0
);
```

## 🚢 本番環境へのデプロイ

### Docker Hubにプッシュ

```bash
# イメージのビルド
docker compose build

# Docker Hubにログイン
docker login

# イメージのタグ付け
docker tag football-standings-frontend:latest yourusername/football-frontend:latest
docker tag football-standings-backend:latest yourusername/football-backend:latest

# プッシュ
docker push yourusername/football-frontend:latest
docker push yourusername/football-backend:latest
```

### クラウドプラットフォームでのデプロイ

- **AWS ECS**: Fargate + RDS PostgreSQL
- **Google Cloud Run**: Cloud SQL PostgreSQL
- **Azure**: Container Instances + Azure Database for PostgreSQL
- **DigitalOcean**: App Platform + Managed PostgreSQL

## 🔒 セキュリティ

本番環境では以下の対策を実施してください：

```bash
# 1. 強力なパスワードを設定
POSTGRES_PASSWORD=複雑なランダム文字列

# 2. CORS設定を厳格化（main.py）
allow_origins=["https://yourdomain.com"]

# 3. SSL/TLS証明書の設定（Nginx）
# 4. 環境変数を.envファイルに移動し、.gitignoreに追加
# 5. データベースのバックアップ設定
```

## 📈 パフォーマンス最適化

```bash
# PostgreSQLのチューニング
docker compose exec postgres psql -U football_user -d football_db -c "
    ALTER SYSTEM SET shared_buffers = '256MB';
    ALTER SYSTEM SET effective_cache_size = '1GB';
"

# インデックスの追加
docker compose exec postgres psql -U football_user -d football_db -c "
    CREATE INDEX idx_teams_league_rank ON teams(league_id, rank);
"
```

## 🎓 次のステップ

- [ ] ユーザー認証機能の追加
- [ ] リアルタイム更新（WebSocket）
- [ ] 管理画面の作成
- [ ] データのCSVエクスポート
- [ ] 試合スケジュール機能
- [ ] チーム詳細ページ
- [ ] モバイルアプリ版の作成

## 📚 参考リソース

- [Docker Documentation](https://docs.docker.com/)
- [FastAPI Documentation](https://fastapi.tiangolo.com/)
- [PostgreSQL Documentation](https://www.postgresql.org/docs/)
- [React Documentation](https://react.dev/)

---

**作成日**: 2025年10月13日  
**バージョン**: 2.0.0 (Docker + PostgreSQL対応)

質問がある場合は、お気軽にお問い合わせください！ 🚀
