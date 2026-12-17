# [Ignite UI for Angular 10.2 新機能] IGX_INPUT_GROUP_TYPE の導入

すべての IgxInputGroup のタイプを、アプリケーション全体で一括して設定するサンプルです。
注入トークン `IGX_INPUT_GROUP_TYPE` に `box` を指定すると、個々の IgxInputGroup に `type` を書かなくても、すべての IgxInputGroup が box タイプで表示されます。

詳しい解説は、KB 記事「[[Ignite UI for Angular 10.2 新機能] IGX_INPUT_GROUP_TYPE の導入](https://kb.jp.infragistics.com/?p=4638)」を参照してください。

## ポイント

- [src/app/app.config.ts](src/app/app.config.ts): `providers` に `{ provide: IGX_INPUT_GROUP_TYPE, useValue: 'box' }` を登録して、IgxInputGroup のタイプを一括で box にしています。
- [src/app/home/home.html](src/app/home/home.html): `type` を指定していない 2 つの IgxInputGroup を配置しています。どちらも box タイプで表示されます。

## 実行方法

Node.js と npm が必要です。以下のコマンドで実行できます。

```powershell
npm ci
npm run dev
```

## ライセンス

このリポジトリは Unlicense で公開されています。詳細は [LICENSE](LICENSE) を参照してください。
