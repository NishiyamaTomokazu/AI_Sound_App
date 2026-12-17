# UD-1_sound の通信 (comm 使用)

UD-1_sound（サウンド制御アプリ）の送受信は、comm ライブラリ（`js/comm/`）で行う。
`index.html` 1枚で、iPad では音声通信 FSK、Windows・ChromeOS の Chrome / Edge では USB HID を自動で選ぶ（`?comm=fsk` / `?comm=hid` で固定できる）。`ipad.html` は廃止。

## ファイル

| ファイル | 内容 |
|---|---|
| `js/comm/` | comm ライブラリ（hid.js に `CONFIG.filters` を追加） |
| `js/comm_init.js` | comm を読み込み、UD-1 用に設定して `window.comm` に置く（ES モジュール） |
| `js/ud1_comm.js` | 接続・転送・実行・送信済データ読み込み・ファイル保存の切り替え |

削除したもの: `ipad.html`, `js/webhid.js`, `js/sendSound.js`, `js/sendSound_o.js`。function.js の sendHID / runHID / sendHID_iPad / runHID_iPad / sendData と、function_inputdata.js の input_send_data は ud1_comm.js に移した。

## コマンド（UD-1 の今までのコマンドのまま）

| | HID | FSK (19バイトのパケット、残りは 0) |
|---|---|---|
| 接続確認 | `[252]` | `[253, 5]` |
| 音データ転送 | `[242, データ…]`（240 は付けない、70ms 間隔） | `[253, 3, 9+n, データ16バイト]`（n = 0,1,2…、パケット間 500ms） |
| 実行 | `[243]` | `[253, 4]` |
| 送信済データ読み出し | `[245]` | `[253, 6]` ※UD-1 側で新規対応が必要 |

- FSK は 500bps、0 = 1200Hz / 1 = 2200Hz（comm の `tx.mode = 'fsk'`）。UD-1 側に FSK 受信が必要。
- HID の接続先は VendorID 0x21CF、ProductID 0x0002 / 0x0008 / 0x000B。製品名に UD-1 / AM-1 を含まないデバイスは切断する。

## 送信済データ読み込みで UD-1 が返すデータ

HID・FSK 共通で、1データにつき2バイト `[データ, 補助]` の並び。230 から始まり、256 データ分（512バイト）。アプリは各組の1バイト目を取り出し、128〜255 番目を音データとしてブロックに戻す。

- HID: 各レポートの先頭2バイト（今までどおり）。待ち時間 8 秒。
- FSK: 同じ並びを 500bps FSK で1バイトずつ。512バイトで 10 秒以上かかるので、待ち時間は 30 秒。そろった時点で終わる。

## まだのこと

- 実機確認（iPad の FSK 送受信、UD-1 の FSK 受信と `[253, 6]` への応答、WebHID）。
- ES モジュールを使うので、file:// では動かない。GitHub Pages などの https か localhost で開く。