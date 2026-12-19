<div align="center">
<h1>パスキー・Autofill・各社ログイン対応</h1>
<p><strong>Google / Microsoft / Apple のログイン、Android標準のパスワード管理、パスキーに対応</strong></p>
<p>MediaCompass — Android arm64 ブラウザ・メディア管理アプリ</p>
</div>

---

## MediaCompass-APK

MediaCompassのAndroid arm64向けAPK配布リポジトリです。ブラウザ、ローカルメディア管理、保存、再生を1つのアプリで扱います。

## ログイン・認証

MediaCompassはサイトごとのパスワードを独自保存せず、Android標準の認証基盤を利用します。

- パスワードの手入力
- Android Autofill経由のGoogle Password Manager、Microsoft、その他の対応パスワード管理アプリ
- WebView WebAuthentication APIからAndroid Credential Managerへ委譲するパスキー
- Google、Microsoft、Apple、OpenAI、LINE、Yahoo、X、TikTok、Kakao、Facebookの公式Webログイン
- パスワード、パスキー秘密鍵、カード情報、ワンタイムコードをMediaCompass自身が保存しない設計

### パスキーの条件

Google Password Managerで第三者サイトのパスキーを扱うには、Googleの特権ブラウザ承認が必要です。承認前はWebView側でパスキー連携が無効になる場合があります。Microsoftや他のパスワード管理アプリは、各社のAndroid Credential Manager対応と許可条件に従います。

Apple純正パスワードアプリはAndroid向けのAutofill・パスキープロバイダーを提供していないため直接の自動入力対象ではありませんが、「Appleでサインイン」のWeb認証には対応します。

## セキュリティ

- 通常WebViewと認証用小窓へ共通の安全設定を適用
- HTTPページでは自動入力を止めて警告し、HTTPSへ戻ると再有効化
- ローカルファイル参照とfile URL間アクセスを禁止
- 混在コンテンツを禁止
- Safe Browsingを有効化
- SSL証明書エラーを常に拒否
- ローカルネットワーク用ブリッジはWebViewごとのトークンと最上位フレーム限定
- アプリロックと隠しフォルダはPBKDF2-HMAC-SHA256。旧形式は解除成功時に自動移行
- Androidバックアップ無効
- 更新APKのサイズとSHA-256を検証
- 正式release署名
- ページ再開用の入力保存はAES-GCMで暗号化し、パスワード、ワンタイムコード、カード情報、決済・認証ページ、隠し欄を除外
- リリース版ではWebViewのリモートデバッグを無効化

## リリース

[最新Release](https://github.com/mushamusha8181/MediaCompass-APK/releases/latest)からarm64 APKを取得できます。パッケージ名は `mushamusha.mediacompass` です。

## 法務

- [プライバシーポリシー](https://mushamusha8181.github.io/mediacompass-legal/privacy.html)
- [利用規約](https://mushamusha8181.github.io/mediacompass-legal/terms.html)