// comm_init.js  (ES モジュール)
// comm ライブラリを読み込み、UD-1 用に設定して window.comm に置く。
// 画面の処理 (js/ud1_comm.js などの通常のスクリプト) からは window.comm を使う。

import { comm, isIOS } from './comm/comm.js';
import { CONFIG as HID_CONFIG } from './comm/hid.js';

// UD-1 の WebHID 設定 (旧 webhid.js と同じ)
HID_CONFIG.filters = [
	{ vendorId: 0x21CF, productId: 0x0002 },
	{ vendorId: 0x21CF, productId: 0x0008 },
	{ vendorId: 0x21CF, productId: 0x000B },
];
HID_CONFIG.byteIntervalMs = 70;	// 1バイトごとの待ち時間 (旧 webhid.js と同じ 70ms)

window.comm = comm;
window.commIsIOS = isIOS;
window.dispatchEvent(new Event('comm-ready'));
