# ⚡ クイックスタートガイド

## 最速でアプリを起動する方法（3分）

### 前提条件
✅ Docker Desktop がインストールされていること

Docker未インストールの場合：
- Windows/Mac: https://www.docker.com/products/docker-desktop からダウンロード
- Linux: `sudo apt-get install docker.io docker-compose`

---

## 🚀 起動手順

### 1. ターミナル/コマンドプロンプトを開く

### 2. プロジェクトディレクトリに移動
```bash
cd football-app
```

### 3. Dockerコンテナを起動
```bash
docker compose up -d --build
```

### 4. 起動を待つ（初回は5-10分）
```bash
# ログを確認（Ctrl+Cで終了）
docker compose logs -f
```

以下のメッセージが表示されればOK:
```
✓ テーブルを作成しました
✓ リーグデータを投入しました
✓ データベースの初期化が完了しました！
```

### 5. ブラウザでアクセス

#### フロントエンド（メイン画面）
```
http://localhost
```

#### バックエンドAPI
```
http://localhost:8000
```

#### APIドキュメント
```
http://localhost:8000/docs
```

---

## 🛑 停止方法

```bash
docker compose down
```

---

## 🔄 再起動方法

```bash
docker compose restart
```

---

## 🧹 完全リセット（データベースも削除）

```bash
docker compose down -v
docker compose up -d --build
```

---

## ❓ うまく動かない場合

### ポートが使用中の場合
```bash
# docker-compose.ymlを編集してポートを変更
# 例: 80 → 8080
ports:
  - "8080:80"
```

### ログを確認
```bash
# すべてのログ
docker compose logs

# 特定のサービスのログ
docker compose logs frontend
docker compose logs backend
docker compose logs postgres
```

### コンテナの状態確認
```bash
docker compose ps
```

---

## 📱 動作確認チェックリスト

- [ ] http://localhost が表示される
- [ ] リーグボタンをクリックできる
- [ ] 順位表が切り替わる
- [ ] http://localhost:8000/docs でAPI仕様が見える
- [ ] http://localhost:8000/api/leagues でJSONが返る

すべてチェックできれば完璧です！ 🎉

---

## 📖 詳細なドキュメント

より詳しい情報は以下を参照：
- `DOCKER_SETUP_GUIDE.md` - 完全な手順とトラブルシューティング
- `README.md` - プロジェクト概要
- `backend/README.md` - バックエンド詳細

---

**わからないことがあれば、DOCKER_SETUP_GUIDE.mdの「トラブルシューティング」セクションを確認してください！**
