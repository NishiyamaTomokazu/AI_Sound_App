// ud1_comm.js
// UD-1 との通信 (接続・転送・実行・送信済データ読み込み)。
// 通信路は comm ライブラリ (js/comm/) が端末に合わせて自動で選ぶ。
//   iPad / iPhone            → 音声通信 FSK (500bps, 1200/2200Hz)
//   Windows・ChromeOS の Chrome / Edge → USB HID
// 動作確認では URL に ?comm=fsk / ?comm=hid を付けると方式を固定できる。
//
// 送るバイト列は今までの UD-1 のコマンドのまま (comm の既定の 240 ヘッダーなどは使わない)。

const UD1_CMD = {
	hid: {
		transfer: 242,	// 音データ転送 [242, データ…]
		run: 243,		// 音実行 [243]
		readback: 245,	// 送信済データの読み出し [245]
	},
	fsk: {
		mode: 253,		// iPadモード
		transfer: 3,	// 音データ転送 [253, 3, ブロック番号, データ16バイト]
		run: 4,			// 音実行 [253, 4]
		readback: 6,	// 送信済データの読み出し [253, 6]  ※UD-1 側で新しく対応が必要
		firstBlock: 9,	// 音データの最初のブロック番号 (9, 10, 11, …)
		chunk: 16,		// 1パケットに入れるデータのバイト数
	},
};

// 送信済データ読み込みの待ち時間 (ms)。データがそろえば早めに終わる
const READBACK_TIMEOUT = { hid: 8000, fsk: 30000 };
const READBACK_ENTRIES = 256;	// 読み出すデータの数 (音データは 128〜255 番目)

const UD1_NAMES = ['UD-1', 'AM-1'];
let commBusy = false;

function getComm() {
	if (!window.comm) {
		alert("通信の準備ができていません。ページを再読み込みしてください。");
		return null;
	}
	return window.comm;
}

// UD-1 に送れる状態か
function commReady() {
	const comm = window.comm;
	if (!comm || !comm.connected) return false;
	if (comm.mode === 'fsk') return true;
	return UD1_NAMES.some((n) => (comm.productName || '').indexOf(n) != -1);
}

function setConnectionLabel(connected) {
	const comm = window.comm;
	let label = "接続されていません";
	if (connected && comm) {
		label = comm.mode === 'fsk' ? "接続中（音声通信）" : "接続中（" + comm.productName + "）";
	}
	document.querySelector("#setuzokujotai").innerHTML = label;
}

// 転送中・実行中の表示 ('tenso' / 'jikko' / null)
function showProStatus(kind) {
	document.getElementById("tenso_status").style.display = kind == 'tenso' ? "block" : "none";
	document.getElementById("jikko_status").style.display = kind == 'jikko' ? "block" : "none";
}

window.addEventListener('comm-ready', function () {
	const comm = window.comm;
	comm.addEventListener('status', (e) => setConnectionLabel(e.detail.connected));
	// マイコンから何か届いたら、転送中・実行中の表示を消す (旧 webhid.js と同じ)
	comm.addEventListener('byte', () => { if (!commBusy) showProStatus(null); });
});

const commWait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/***********************************
 * 接続処理
 ***********************************/
async function commConnect() {
	const comm = getComm();
	if (!comm) return;

	const ok = await comm.connect();	// クリック操作の中で呼ぶ
	if (!ok) {
		const err = comm.lastError ? "\n(" + comm.lastError.message + ")" : "";
		if (comm.mode === 'fsk') {
			alert("音声通信を開始できませんでした。マイクの使用を許可してください。" + err);
		} else {
			alert("デバイスに接続できませんでした。" + err);
		}
		return;
	}
	if (!commReady()) {
		alert("UD-1 ではないデバイスが選ばれました。（" + comm.productName + "）");
		await comm.disconnect();
		return;
	}
	setConnectionLabel(true);
	await commWait(200);
	await comm.sendHello();		// HID: [252] (緑のLED点灯) / FSK: [253, 5]
}

/***********************************
 * 転送するデータを作る (失敗したら null)
 ***********************************/
function buildSoundData() {
	//文字プログラムに変換
	outputProData();
	//転送データに変換
	changeSendData();

	//改行コードを\nに統一
	var textpro = document.getElementById('proText').value.replace(/\r\n|\r/g, "\n");
	if (textpro.split('\n').indexOf("start") == -1) {
		alert("開始命令がありません。");
		return null;
	}

	var text = document.getElementById('sendText').value.replace(/\r\n|\r/g, "\n");
	var lines = text.split('\n');
	if (lines.length > 120) {
		alert("データ転送量が超えています。");
		return null;
	}

	var data = new Array();
	for (var i = 0; i < lines.length; i++) {
		if (lines[i] == "") { break; }
		data.push(Number(lines[i]));
	}
	return data;
}

/***********************************
 * 転送
 ***********************************/
async function commSend() {
	//プログラムの自動保存
	autosave();
	if (commBusy) return;
	if (!commReady()) {
		alert("デバイスが接続されておりません");
		return;
	}
	var data = buildSoundData();
	if (data == null) return;

	const comm = window.comm;
	commBusy = true;
	showProStatus('tenso');
	try {
		if (comm.mode === 'hid') {
			await comm.send([UD1_CMD.hid.transfer].concat(data), { noHeader: true });
		} else {
			// 16バイトずつ [253, 3, ブロック番号] を付けた19バイトのパケットにして送る。
			// パケットとパケットの間は comm が 500ms 空ける
			const c = UD1_CMD.fsk;
			const blcnt = Math.ceil(data.length / c.chunk);
			for (var i = 0; i < blcnt; i++) {
				const packet = [c.mode, c.transfer, c.firstBlock + i].concat(data.slice(i * c.chunk, (i + 1) * c.chunk));
				await comm.send(packet);
			}
		}
	} catch (e) {
		console.error(e);
		alert("転送に失敗しました。\n(" + e.message + ")");
	} finally {
		commBusy = false;
		showProStatus(null);
	}
}

/***********************************
 * 実行
 ***********************************/
async function commRun() {
	if (commBusy) return;
	if (!commReady()) {
		alert("デバイスが接続されておりません");
		return;
	}
	const comm = window.comm;
	showProStatus('jikko');
	if (comm.mode === 'hid') {
		await comm.send([UD1_CMD.hid.run], { noHeader: true });
	} else {
		await comm.send([UD1_CMD.fsk.mode, UD1_CMD.fsk.run]);
	}
}

/***********************************
 * 送信済データ読み込み
 *   UD-1 に読み出しコマンドを送り、届いたデータから音データ (128〜255 番目) を取り出して
 *   ブロックに戻す。
 *   受け取るデータの並び (HID・FSK 共通):
 *     [データ1, 補助1, データ2, 補助2, …]  … 1データにつき2バイト。230 から始まる
 *     HID はレポートの先頭2バイト、FSK は同じ並びを1バイトずつ送ってもらう
 ***********************************/
async function input_send_data() {
	if (commBusy) return;
	if (!commReady()) {
		alert("デバイスが接続されておりません");
		return;
	}
	const comm = window.comm;
	const received = new Array();
	let proData = null;		// 230 から始まる部分
	let done;
	const finished = new Promise((resolve) => { done = resolve; });

	const collect = (bytes) => {
		received.push(...bytes);
		if (proData == null) {
			const start = received.indexOf(230);
			if (start == -1) return;
			proData = received.slice(start);
		} else {
			proData.push(...bytes);
		}
		if (proData.length >= READBACK_ENTRIES * 2) done();
	};
	const onReport = (e) => collect(e.detail.data.slice(0, 2));
	const onByte = (e) => collect([e.detail.value]);

	commBusy = true;
	showProStatus(null);
	if (comm.mode === 'hid') {
		comm.addEventListener('report', onReport);
	} else {
		comm.addEventListener('byte', onByte);
	}
	const timer = setTimeout(done, READBACK_TIMEOUT[comm.mode]);
	try {
		if (comm.mode === 'hid') {
			await comm.send([UD1_CMD.hid.readback], { noHeader: true });
		} else {
			await comm.send([UD1_CMD.fsk.mode, UD1_CMD.fsk.readback]);
		}
		await finished;
	} finally {
		clearTimeout(timer);
		comm.removeEventListener('report', onReport);
		comm.removeEventListener('byte', onByte);
		commBusy = false;
	}

	if (proData == null) {
		alert("データを受け取れませんでした。");
		return;
	}
	//取得した2バイトデータから1バイト目だけを取得
	let resultList = new Array();
	for (var i = 0; i < proData.length; i += 2) {
		resultList.push(proData[i]);
	}
	//全データから音データ128バイトを取得
	let soundList = resultList.slice(128, 256);
	if (soundList.length == 0) {
		alert("データを最後まで受け取れませんでした。");
		return;
	}
	//吸い取ったデータをtextareaに
	document.form6.textarea5.value = soundList.join('\n');
	//読み込み処理
	read_data();
}

/***********************************
 * ファイルへ保存 (iPad は共有シートから保存)
 ***********************************/
function saveFile(event) {
	if (window.commIsIOS) {
		downloadCode_ipad(event);
	} else {
		event.preventDefault();
		downloadCode();
	}
}
