# 📋 ステップバイステップ起動手順

## この手順通りに進めれば、確実にアプリケーションが起動します！

---

## ✅ 事前準備

### Step 0: Docker Desktopのインストール確認

#### Windowsの場合
1. スタートメニューから「Docker Desktop」を検索
2. 見つからない場合は https://www.docker.com/products/docker-desktop からダウンロード＆インストール
3. インストール後、PCを再起動

#### Macの場合
1. Launchpadから「Docker」を検索
2. 見つからない場合は https://www.docker.com/products/docker-desktop からダウンロード＆インストール
3. インストール後、Dockerアイコンが上部メニューバーに表示されることを確認

#### Linuxの場合
```bash
sudo apt-get update
sudo apt-get install docker.io docker-compose
sudo usermod -aG docker $USER
# ログアウト/ログインして再度ログイン
```

### 確認コマンド
```bash
docker --version
docker compose version
```

両方のコマンドでバージョンが表示されればOK！

---

## 🚀 アプリケーション起動手順

### Step 1: ターミナル/コマンドプロンプトを開く

#### Windowsの場合
- `Win + R` → `cmd` と入力 → Enter
- または、スタートメニュー → 「コマンドプロンプト」

#### Macの場合
- `Cmd + Space` → `terminal` と入力 → Enter

#### Linuxの場合
- `Ctrl + Alt + T`

---

### Step 2: プロジェクトディレクトリに移動

```bash
# ダウンロードした場所に移動（例）
cd Downloads/football-app

# または、デスクトップに置いた場合
cd Desktop/football-app
```

**確認**: `ls` または `dir` コマンドで以下のファイルが見えればOK
- docker-compose.yml
- Dockerfile
- README.md

---

### Step 3: Dockerコンテナをビルド＆起動

```bash
docker compose up -d --build
```

#### 何が起こるか？
1. フロントエンドのDockerイメージをビルド（2-3分）
2. バックエンドのDockerイメージをビルド（2-3分）
3. PostgreSQLデータベースをダウンロード（1-2分）
4. 3つのコンテナを起動
5. データベースを自動初期化

**初回は合計5-10分かかります。2回目以降は30秒程度です。**

---

### Step 4: 起動状態の確認

```bash
docker compose ps
```

#### 正常な出力例
```
NAME                  STATE    PORTS
football_frontend     Up       0.0.0.0:80->80/tcp
football_backend      Up       0.0.0.0:8000->8000/tcp
football_postgres     Up       0.0.0.0:5432->5432/tcp
```

すべて「Up」になっていればOK！

---

### Step 5: データベース初期化の確認

```bash
docker compose logs backend
```

#### 成功メッセージの確認
以下のメッセージが表示されていればOK:
```
✓ テーブルを作成しました
✓ リーグデータを投入しました
✓ 45チームのデータを投入しました
✓ データベースの初期化が完了しました！
```

**注意**: エラーメッセージが表示される場合は、このドキュメントの最後の「トラブルシューティング」を参照

---

### Step 6: ブラウザでアクセス

#### メインアプリケーション
1. ブラウザ（Chrome、Firefox、Edgeなど）を開く
2. アドレスバーに以下を入力:
```
http://localhost
```

#### 表示されるべき内容
- ⚽ FOOTBALL LIVE のロゴ
- リーグ選択ボタン（プレミアリーグ、ラ・リーガなど）
- 順位表（マンチェスター・シティが1位など）

#### APIドキュメント
```
http://localhost:8000/docs
```
Swagger UIが表示されればOK！

---

## 🎉 成功！

以下がすべて確認できれば、アプリケーションは正常に動作しています：

- [ ] http://localhost でフロントエンドが表示される
- [ ] リーグボタンをクリックできる
- [ ] リーグを切り替えると順位表が変わる
- [ ] http://localhost:8000/docs でAPIドキュメントが見える

---

## 🛑 アプリケーションの停止方法

### 一時停止（データは保持）
```bash
docker compose down
```

### 完全停止＆データ削除
```bash
docker compose down -v
```

---

## 🔄 再起動方法

### 通常の再起動
```bash
docker compose restart
```

### 完全に作り直す（問題がある場合）
```bash
docker compose down -v
docker compose up -d --build
```

---

## 🐛 トラブルシューティング

### 問題1: 「ポートが既に使用されています」エラー

**エラーメッセージ例**:
```
Error response from daemon: Ports are not available: bind: An attempt was made to access a socket in a way forbidden by its access permissions.
```

**原因**: ポート80または8000が他のアプリケーションで使用中

**解決策A**: 他のアプリケーションを停止
```bash
# Windowsの場合、管理者権限でコマンドプロンプトを開き
netstat -ano | findstr :80
# 表示されたPIDを確認し、タスクマネージャーで終了

# Macの場合
lsof -i :80
# 表示されたプロセスを終了
```

**解決策B**: ポートを変更
`docker-compose.yml`を編集:
```yaml
frontend:
  ports:
    - "8080:80"  # 80の代わりに8080を使用
```
その後、http://localhost:8080 でアクセス

---

### 問題2: 「データベースに接続できません」エラー

**症状**: バックエンドのログに接続エラー

**解決策**:
```bash
# PostgreSQLが起動しているか確認
docker compose ps postgres

# 起動していない場合
docker compose restart postgres

# 完全リセット
docker compose down -v
docker compose up -d --build
```

---

### 問題3: フロントエンドが真っ白

**解決策**:
```bash
# ブラウザのキャッシュをクリア
# Ctrl + Shift + R (Windows/Linux)
# Cmd + Shift + R (Mac)

# それでもダメな場合、フロントエンドを再ビルド
docker compose build --no-cache frontend
docker compose restart frontend
```

---

### 問題4: 「docker: command not found」

**原因**: Dockerがインストールされていないか、パスが通っていない

**解決策**:
1. Docker Desktopが起動していることを確認
2. 再起動してみる
3. それでもダメなら、Dockerを再インストール

---

### 問題5: コンテナが「Exited」状態

```bash
# ログを確認
docker compose logs

# 特定のコンテナのログ
docker compose logs backend

# エラー内容に応じて対処
```

---

## 📞 それでも解決しない場合

1. すべてのコンテナとボリュームを削除
```bash
docker compose down -v
docker system prune -a
```

2. 再起動
```bash
docker compose up -d --build
```

3. ログを全部確認
```bash
docker compose logs > logs.txt
```

この`logs.txt`ファイルを確認し、エラーメッセージを特定してください。

---

## 📚 参考コマンド集

```bash
# コンテナの状態確認
docker compose ps

# すべてのログを見る
docker compose logs

# 特定のサービスのログ
docker compose logs frontend
docker compose logs backend
docker compose logs postgres

# コンテナ内に入る
docker compose exec backend bash
docker compose exec postgres psql -U football_user -d football_db

# リソース使用状況
docker stats

# すべてのDockerリソースを削除（注意！）
docker system prune -a --volumes
```

---

## ✅ 動作確認チェックリスト

起動後、以下をすべて確認してください：

- [ ] `docker compose ps` で全コンテナが「Up」
- [ ] http://localhost が表示される
- [ ] 「プレミアリーグ」ボタンをクリックできる
- [ ] 「ラ・リーガ」に切り替えると順位表が変わる
- [ ] マンチェスター・シティが1位に表示される
- [ ] http://localhost:8000 でAPIのルートが見える
- [ ] http://localhost:8000/docs でSwagger UIが表示される
- [ ] http://localhost:8000/api/leagues でJSONが返る

**すべてチェックできれば完璧です！** 🎉

---

**わからないことがあれば**:
1. `DOCKER_SETUP_GUIDE.md` の詳細ガイドを確認
2. `QUICKSTART.md` のシンプルな手順を再確認
3. Docker Desktopのログを確認

頑張ってください！ 💪
