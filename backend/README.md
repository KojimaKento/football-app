# Football Standings API (Backend)

FastAPIを使用したサッカー順位表のバックエンドAPI

## なぜFastAPIなのか？

### FastAPIの主な利点

1. **圧倒的な速度**
   - Starlette + Pydanticベースで、NodeJS並みの高速処理
   - 非同期処理(async/await)のネイティブサポート

2. **自動ドキュメント生成**
   - Swagger UI: `http://localhost:8000/docs`
   - ReDoc: `http://localhost:8000/redoc`
   - APIの仕様が自動的に生成される

3. **型安全性とバリデーション**
   - Pydanticによる自動データバリデーション
   - TypeScriptのようなPythonの型ヒントを活用
   - 入力データの自動検証

4. **モダンなPython**
   - Python 3.7+の最新機能を活用
   - 直感的で書きやすいコード

5. **プロダクション対応**
   - Uber, Netflix, Microsoftなどが採用
   - スケーラブルで保守しやすい

### 他のフレームワークとの比較

| 特徴 | FastAPI | Flask | Django |
|------|---------|-------|--------|
| 速度 | ⚡⚡⚡ | ⚡ | ⚡ |
| 非同期 | ✅ | ❌ | 部分的 |
| 自動ドキュメント | ✅ | ❌ | ❌ |
| 型安全 | ✅ | ❌ | 部分的 |
| 学習曲線 | 易しい | 易しい | 難しい |
| 規模 | 小〜大 | 小〜中 | 中〜大 |

## セットアップ

### 必要な環境
- Python 3.11以上
- pip

### インストール

```bash
# 仮想環境の作成（推奨）
python -m venv venv

# 仮想環境の有効化
# Windows
venv\Scripts\activate
# macOS/Linux
source venv/bin/activate

# 依存関係のインストール
pip install -r requirements.txt
```

### 起動

```bash
# 開発サーバーの起動
python main.py

# または
uvicorn main:app --reload
```

サーバーは `http://localhost:8000` で起動します。

### API ドキュメント

起動後、以下のURLにアクセス：
- Swagger UI: http://localhost:8000/docs
- ReDoc: http://localhost:8000/redoc

## API エンドポイント

### リーグ一覧取得
```
GET /api/leagues
```

### リーグ順位表取得
```
GET /api/leagues/{league_id}/standings
```

パラメータ:
- `league_id`: premier, laliga, bundesliga, seriea, ligue1

### チーム情報取得
```
GET /api/teams/{team_id}
```

### ヘルスチェック
```
GET /health
```

## フロントエンドとの連携

### CORS設定
`main.py`で以下のポートを許可しています：
- http://localhost:5173 (Viteのデフォルト)
- http://localhost:3000 (Create React Appのデフォルト)

### フロントエンドからの使用例

```typescript
// React + TypeScript
const fetchLeagues = async () => {
  const response = await fetch('http://localhost:8000/api/leagues');
  const leagues = await response.json();
  return leagues;
};

const fetchStandings = async (leagueId: string) => {
  const response = await fetch(
    `http://localhost:8000/api/leagues/${leagueId}/standings`
  );
  const standings = await response.json();
  return standings;
};
```

## プロジェクト構造

```
backend/
├── main.py              # メインアプリケーション
├── requirements.txt     # Python依存関係
└── README.md
```

### 今後の拡張案

```
backend/
├── app/
│   ├── __init__.py
│   ├── main.py
│   ├── models/         # データモデル
│   ├── schemas/        # Pydanticスキーマ
│   ├── routers/        # APIルーター
│   ├── services/       # ビジネスロジック
│   └── database.py     # DB接続
├── tests/              # テストコード
├── alembic/            # DBマイグレーション
└── requirements.txt
```

## データベース統合（将来的な実装）

### PostgreSQL + SQLAlchemy

```python
from sqlalchemy import create_engine, Column, Integer, String
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker

DATABASE_URL = "postgresql://user:password@localhost/football_db"

engine = create_engine(DATABASE_URL)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()

class Team(Base):
    __tablename__ = "teams"
    
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, index=True)
    league_id = Column(String)
    points = Column(Integer)
```

## テスト

```bash
# テストの実行
pytest

# カバレッジ付き
pytest --cov=app tests/
```

## デプロイ

### Docker

```dockerfile
FROM python:3.11-slim

WORKDIR /app

COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY . .

CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]
```

### クラウドプラットフォーム
- **Render**: 無料プランあり、簡単デプロイ
- **Railway**: 高速デプロイ
- **AWS Lambda**: サーバーレス
- **Google Cloud Run**: コンテナベース

## パフォーマンス

FastAPIは以下のベンチマークで優れた結果を出しています：
- リクエスト/秒: ~25,000-30,000
- レスポンスタイム: ~1-5ms
- 同時接続: 数千〜数万

## まとめ

FastAPIは以下の理由でこのプロジェクトに最適です：

✅ 高速で効率的なAPI
✅ 自動ドキュメント生成
✅ 型安全性とバリデーション
✅ モダンなPython機能
✅ プロダクションレディ
✅ 学習コストが低い

小規模プロジェクトから大規模アプリケーションまで対応できる、バランスの取れたフレームワークです。
