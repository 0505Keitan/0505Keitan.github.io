---
title: NFC研究
description: FeliCa・NFCとウォレット連携の研究開発。
tags:
  - NFC
  - FeliCa
  - TypeScript
  - Swift
image: /images/nfc.jpg
link: /works/itouch-platform
---

## 学生証の解析から

出発点は、学内イベントでの年齢確認の自動化でした。お酒を提供するイベントで未成年への提供を防ぐため、学生証で年齢判定できないか、というのが最初の課題です。

学生証は仕様が公開されていなかったため、まずカードそのものの解析から始めました。PythonのnfcpyとSONY RC-S380で読み取りを試みた結果、規格はFeliCa Lite-Sで、カード内に学籍番号が格納されていることを突き止めました。これにより、タッチするだけで学籍番号を取得し、生年月日と紐付けて年齢を自動判定する受付が実現しました。

<blockquote class="twitter-tweet"><p lang="ja" dir="ltr">初お披露目の学生証出席確認システム
いろいろカオス https://t.co/N9P2iVIdr2</p>&mdash; Keitan (@0505Keitan) <a href="https://x.com/0505Keitan/status/1662124053451395072?ref_src=twsrc%5Etfw">May 26, 2023</a></blockquote>
<script async src="https://platform.x.com/widgets.js" charset="utf-8"></script>


## iPhoneへの移行

初期のシステムはNFCリーダーとPCを使う構成で、装置が大きく受付に時間もかかることが実運用で課題になりました。解決策として、iPhoneのNFC読み取りへの移行を実験し、学生証の読み取りに成功。SquareのTap to Payと組み合わせ、受付から決済までをiPhone 1台で完結できる構成に進化させました。

学生証を持たない教職員・一般参加者には専用IDとQRコードを発行し、同じ受付フローで扱えるようにしています。

<blockquote class="twitter-tweet"><p lang="ja" dir="ltr">学生証出席システムをiPhoneアプリに移植し、学内イベントで実運用しました。

昨年開発した際はPCでの処理だったので1人1人に時間がかかっていましたが、iPhoneで学生証を読み取ることで大幅に時間を短縮することができました。
アプリ化したことでアプリがあればいくらでも並列処理ができます。 https://t.co/IkNgOvEyJw</p>&mdash; Keitan (@0505Keitan) <a href="https://x.com/0505Keitan/status/1783873553731051637?ref_src=twsrc%5Etfw">April 26, 2024</a></blockquote>
<script async src="https://platform.x.com/widgets.js" charset="utf-8"></script>


## 交通系ICとIDm

学外へ向けたイベントで実施したデジタルスタンプラリーでは、学生証に加えてSuica / PASMOなどの交通系ICも対象にしました。交通系ICには学籍番号のような共通IDがないため、カード固有の識別番号であるIDmをキーに採用しています。IDmは偽造可能性の観点からは決済用途には向きませんが、金銭の絡まないブース訪問記録という用途に限定し、採用する判断をしました。

バックエンドはこのタイミングでGoogleスプレッドシートからPostgreSQLへ移行し、参加者・ブース・スタンプ履歴をリレーションで管理する構成に刷新しました。

## ウォレットパスの実装

スタンプカードはApple Wallet / Google Walletのパスとして実装しました。

- Apple Wallet: Genericパスをpasskit-generatorで生成・署名して配信。更新はAPNsのプッシュ通知を起点に、デバイスがサーバへ新しいパスを取りに来る仕組み
- Google Wallet: genericClass / genericObjectをAPI経由で管理。更新は即時反映される一方、配信にはGoogleの事前承認が必要で、承認プロセスの遅さが実装上のハードルになった

運用して見えたのは、Wallet自体の認知度の低さです。エクスプレスカードとして登録された交通系ICはそのままかざすだけでは表示されず、参加者の多くが戸惑いました。技術以前に、利用者側のメンタルモデルの問題として記録しています。

## 実装

研究の実装として、受付・チェックインプラットフォーム [iTouch Platform](https://www.imaginationstud.io/services/iTouch-Platform) を開発・運用しています。