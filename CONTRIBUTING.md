# Contributing to Football Standings

まず、このプロジェクトへの貢献を検討していただきありがとうございます！

## 行動規範

このプロジェクトに参加することで、[行動規範](CODE_OF_CONDUCT.md)を遵守することに同意したものとみなされます。

## どのように貢献できますか？

### バグ報告

バグを見つけた場合は、以下の情報を含めてIssueを作成してください：

- **明確なタイトル**と説明
- **再現手順**（できるだけ詳細に）
- **期待される動作**と**実際の動作**
- **スクリーンショット**（該当する場合）
- **環境情報**（OS、Dockerバージョンなど）

### 機能提案

新機能の提案は大歓迎です！Issueを作成して、以下を含めてください：

- 機能の説明
- なぜこの機能が必要か
- 可能であれば、実装のアイデア

### プルリクエスト

1. **フォーク**してブランチを作成
   ```bash
   git checkout -b feature/amazing-feature
   ```

2. **変更をコミット**
   ```bash
   git commit -m 'feat: add amazing feature'
   ```

3. **プッシュ**
   ```bash
   git push origin feature/amazing-feature
   ```

4. **プルリクエスト**を作成

## 開発ガイドライン

### コミットメッセージ

[Conventional Commits](https://www.conventionalcommits.org/)形式を使用してください：

- `feat:` 新機能
- `fix:` バグ修正
- `docs:` ドキュメント変更
- `style:` コードフォーマット
- `refactor:` リファクタリング
- `test:` テスト追加
- `chore:` ビルド・設定変更

例：
```
feat: add user authentication
fix: resolve database connection issue
docs: update installation guide
```

### コードスタイル

#### TypeScript/React
- ESLintの設定に従う
- コンポーネントは関数コンポーネントで記述
- 型は明示的に定義

#### Python
- PEP 8に従う
- 型ヒントを使用
- doctringを記述

### テスト

変更には必ずテストを含めてください：

```bash
# フロントエンド
npm run test

# バックエンド
cd backend
pytest
```

### ドキュメント

コードの変更にはドキュメントの更新も含めてください。

## ブランチ戦略

- `main` - 安定版
- `develop` - 開発版
- `feature/*` - 新機能
- `fix/*` - バグ修正
- `docs/*` - ドキュメント

## レビュープロセス

1. プルリクエストは自動的にCI/CDでテストされます
2. メンテナーがコードレビューを行います
3. 必要に応じて修正をお願いします
4. 承認後、マージされます

## 質問がある場合

- Issueで質問を作成
- [Discussions](https://github.com/KojimaKento/football-app/discussions)で議論

## ライセンス

コントリビュートすることで、あなたの貢献がMITライセンスの下でライセンスされることに同意したものとみなされます。
