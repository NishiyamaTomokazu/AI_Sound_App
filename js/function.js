//プログラム出力
function outputProData() {
	Blockly.JavaScript.INFINITE_LOOP_TRAP = null;
	let code = Blockly.JavaScript.workspaceToCode(workspace);
	document.form2.textarea1.value=code;
}
//転送データ出力
function changeSendData() {
    document.form3.textarea2.value=getSenddata();    
}
//転送データに変換
function getSenddata(){
    //改行コードを\nに統一
    var text  = document.getElementById('proText').value.replace(/\r\n|\r/g, "\n");
    var lines = text.split( '\n' );
	
	var in_link = false;//ledlink命令でtrue 空白行でfalse
    var linkArray = new Array("201","201","201","201","201","201","201","201","201","201","201","201","201");
	var melotempo = "2";
	for ( var i = 0; i < lines.length; i++ ) {
		// 空行があれば終了
        if (in_link == true){
		  if ( lines[i] == '' || i == lines.length - 1) {
              break;
		  }
        }
		//start命令でフラグをたて分析開始
		if (in_link == false){
			if (lines[i] == "ledlink"){
				in_link = true;				
			}
			else{
				continue;
			}
		}
		if (in_link == true && lines[i].indexOf('link_do') != -1){
			for ( var j = 0; j < 13; j++ ) {
				var para1 = strSplit(lines[i], j+1, " ");
				linkArray[j] = get_colorlinkNo(para1);
			}
		}
		if (in_link == true && lines[i].indexOf('melody_speed') != -1){
			melotempo = strSplit(lines[i], 1, " ");
		}
		
	}
    var outArray = new Array();
	var in_pro = false;//start命令でtrue 空白行でfalse
    for ( var i = 0; i < lines.length; i++ ) {
        lines[i] = lines[i].trim();
		      
        // 空行があれば終了
        if (in_pro == true){
		  if ( lines[i] == '' || i == lines.length - 1) {
              outArray.push( "250\n");  
              break;
		  }
        }
		//start命令でフラグをたて分析開始
		if (in_pro == false){
			if (lines[i] == "start"){
				in_pro = true;				
			}
			else{
				continue;
			}
		}
        if (lines[i] == "start"){
            //outArray.push( "242\n");  
			outArray.push( "1\n");//音番号を暫定でいれる
			for ( var j = 0; j < 13; j++ ) {
				outArray.push(linkArray[j] + "\n");
			}
			outArray.push( "192\n");//リンクあり	
			
			outArray.push( melotempo + "\n");//テンポ
        }
        else if (lines[i] == "end"){
            outArray.push( "250\n");  
            break;
        }
		else{
			outArray.push(lines[i] + "\n");  
		}
    }
    return outArray.join('');
}

//消費メモリ表示
function disp_memory(){
	//文字プログラムに変換
    outputProData();
    //転送データに変換
    changeSendData();
	//改行コードを\nに統一
	var text  = document.getElementById('sendText').value.replace(/\r\n|\r/g, "\n");
	var lines = text.split( '\n' );    
	alert("消費メモリ数は" + (lines.length - 17).toString() + "/102 です");
}
function get_colorlinkNo(color){
    if (color == "red"){return "194";}
    else if  (color == "green"){return "195";}
    else if  (color == "blue"){return "196";}
    else if  (color == "yellow"){return "197";}
    else if  (color == "purple"){return "198";}
    else if  (color == "lightblue"){return "199";}
    else if  (color == "white"){return "200";}
    else {return "201";}
}
//色からRGB値を取得
function get_colordata(color){
    if (color == "Red"){return "255 0 0 ";}
    else if  (color == "Green"){return "0 255 0 ";}
    else if  (color == "Blue"){return "0 0 255 ";}
    else if  (color == "Yellow"){return "255 255 0 ";}
    else if  (color == "Purple"){return "255 0 255 ";}
    else if  (color == "LighrBlue"){return "0 255 255 ";}
    else if  (color == "White"){return "255 255 255 ";}
    else if  (color == "Off"){return "0 0 0 ";}
}

function Change_4Byte(RGB_T_Para){   
    var All_C_data = "0";
    for ( var i = 0; i < 3; i++ ) {
        var C_par = Color_Data(strSplit(RGB_T_Para, i, " "));        
        var Binary = C_par.toString(2);          
        var cnt = "";
        for ( var j = 0; j < 6 - Binary.length; j++ ) {
            cnt += "0";
        }        
        Binary = cnt + Binary;
        All_C_data = All_C_data + Binary;
    }
    var Binarytime = strSplit(RGB_T_Para, 3, " ");
    Binarytime = Number(Binarytime).toString(2);
    var cnt = "";
    for ( var j = 0; j < 7 - Binarytime.length; j++ ) {
        cnt += "0"
    }   
    Binarytime =  cnt+ Binarytime;
    All_C_data = All_C_data + Binarytime;
    All_C_data += "000000";
    
    return All_C_data;
}

function Color_Data(No){
    var xy = (No * 100 / 255) / 12;
    var vis= Math.ceil(Math.pow(xy, 2)) ;
    if ( vis > 63 ) {
        return 63;
    }
    else{
        return vis;
    }
}
//文字列を分解（str：文字列 , no：何番目を取得するか）
function strSplit(str, no, kugiri){
    var strArray = str.split(kugiri);
    return strArray[no];
}
//textareaの内容を配列にセット
function splitByLine() {
    //改行コードを\nに統一
    var text  = document.getElementById('proText').value.replace(/\r\n|\r/g, "\n");
    var lines = text.split( '\n' );
    var outArray = new Array();

    for ( var i = 0; i < lines.length; i++ ) {
        // 空行があれば終了
        if ( lines[i] == '' ) {
            break;
        }
        //lines[i] = lines[i].replace(",","");
        outArray.push( lines[i] +"\n");
    }
    return outArray;
}
//ローカルストレージへプログラムの自動保存
function autosave(){
	var xml = Blockly.Xml.workspaceToDom(workspace);
	var text = Blockly.Xml.domToText(xml);
	localStorage.setItem("sound_mainpro",  text);
}
function autosavefile_read(){
	var ABC = localStorage.getItem( "sound_mainpro" ); // なかったらnullが返る
	if ( ABC ){
		var xml = Blockly.Xml.textToDom(window.localStorage["sound_mainpro"]);
		if (xml != ""){
			workspace.clear();
			Blockly.Xml.domToWorkspace(xml, workspace);
			soundImg();
		}
	}
	else{
	  //最初に表示するブロック
	  Blockly.Xml.domToWorkspace(document.getElementById('startBlocks'), workspace);
	}
}

// ビジーwaitを使う方法
function sleep(waitMsec) {
  var startMsec = new Date();
 
  // 指定ミリ秒間だけループさせる（CPUは常にビジー状態）
  while (new Date() - startMsec < waitMsec);
}
//レポート内容を文字列化（保存時使用）
function report_txt(){
	var r_st = "REPORT" + "\n";
	r_st += "nen=" + document.getElementById('print_nen').value + "\n";
	r_st += "kumi=" + document.getElementById('print_kumi').value + "\n";
	r_st += "ban=" + document.getElementById('print_ban').value + "\n";
	r_st += "name=" + document.getElementById('print_name').value + "\n";
	r_st += "title=" + document.getElementById('print_title').value + "\n";
	r_st += "koso=" + document.getElementById('print-text-koso').value.replace(/\r\n|\r|\n/g, '<br>') + "\n";
	r_st += "siyo=" + document.getElementById('print-text-siyo').value.replace(/\r\n|\r|\n/g, '<br>') + "\n";
	r_st += "kuhu=" + document.getElementById('print-text-kuhu').value.replace(/\r\n|\r|\n/g, '<br>') + "\n";
	r_st += "kanso=" + document.getElementById('print-text-kanso').value.replace(/\r\n|\r|\n/g, '<br>') + "\n";
	return r_st;
}
//ファイルへ保存
function downloadCode() {
    //文字プログラムに変換
    outputProData();
    //転送データに変換
    changeSendData();
	//改行コードを-に統一
    var s_text  = document.getElementById('sendText').value.replace(/\r\n|\r|\n/g, '-');
	
	var xml = Blockly.Xml.workspaceToDom(workspace);
	var text = Blockly.Xml.domToText(xml);
	text = text + "\n" + report_txt() + "SEND=" + s_text;
	//console.log(text);
	var result = prompt("ファイル名を入力してください");
	if (result == null){return;}
	
	const a = document.createElement('a');
	a.href = URL.createObjectURL(new Blob([text], {type: 'text/plain'}));
	a.download = result + ".udsd";
	a.style.display = 'none';
	document.body.appendChild(a);
	a.click();
	document.body.removeChild(a);
}
//ファイルへ保存(iPad用)
async function downloadCode_ipad(event) {
    //文字プログラムに変換
    outputProData();
    //転送データに変換
    changeSendData();
	//改行コードを-に統一
    var s_text  = document.getElementById('sendText').value.replace(/\r\n|\r|\n/g, '-');
	
	var xml = Blockly.Xml.workspaceToDom(workspace);
	var text = Blockly.Xml.domToText(xml);
	text = text + "\n" + report_txt() + "SEND=" + s_text;
	//console.log(text);
	// デフォルト動作（#への遷移）を停止
	event.preventDefault();

	const result = prompt("ファイル名を入力してください");
	if (!result) return;

	const filename = result + ".udsd";

	const blob = new Blob([text], { type: "application/octet-stream" });
	const file = new File([blob], filename, { type: blob.type });

	try {
	// iOS最新版で最も安定する保存方法（共有 → ファイルに保存）
	if (navigator.canShare && navigator.canShare({ files: [file] })) {
	  await navigator.share({
		files: [file],
		title: filename
	  });
	  return;
	}
	} catch (e) {
	// 共有キャンセル時はフォールバック
	}

	// フォールバック（旧来方式）
	const url = URL.createObjectURL(blob);
	const a = document.createElement("a");
	a.href = url;
	a.download = filename;
	document.body.appendChild(a);
	a.click();

	setTimeout(() => {
	URL.revokeObjectURL(url);
	a.remove();
	}, 1000);
}

//ファイルから読み込み
function uploadCode(datast) {
	var readdata ="";
	if (datast.indexOf("REPORT") != -1){
		readdata = datast.substring(0, datast.indexOf("REPORT"));
	}
	else{
		readdata = datast.substring(0, datast.indexOf("SEND="));	
	}
	//console.log(readdata);
	var xml = Blockly.Xml.textToDom(readdata);
	workspace.clear();
	Blockly.Xml.domToWorkspace(xml, workspace);

	soundImg();
	
	if (datast.indexOf("REPORT") != -1){
		var text = datast.replace(/\r\n|\r/g, "\n");		
        var lines = text.split( '\n' );
		var flag = false;
		for  (var i = 0; i < lines.length; i++) {
			if (lines[i] == "REPORT"){
				flag = true;
				continue;
			}
			if (lines[i].indexOf("SEND=") != -1){
				flag = false;
				return;
			}
			if (flag) {
				var shosai = lines[i].split('=');
				if (lines[i].indexOf("nen=") != -1){
					document.getElementById('print_nen').value = shosai[1];
				}
				else if (lines[i].indexOf("kumi=") != -1){
					document.getElementById('print_kumi').value = shosai[1];
				}
				else if (lines[i].indexOf("ban=") != -1){
					document.getElementById('print_ban').value = shosai[1];
				}
				else if (lines[i].indexOf("name=") != -1){
					document.getElementById('print_name').value = shosai[1];
				}
				else if (lines[i].indexOf("title=") != -1){
					document.getElementById('print_title').value = shosai[1];
				}
				else if (lines[i].indexOf("koso=") != -1){
					document.getElementById('print-text-koso').value = shosai[1].replace(/<br>/g, '\n');
				}
				else if (lines[i].indexOf("siyo=") != -1){
					document.getElementById('print-text-siyo').value = shosai[1].replace(/<br>/g, '\n');
				}
				else if (lines[i].indexOf("kuhu=") != -1){
					document.getElementById('print-text-kuhu').value = shosai[1].replace(/<br>/g, '\n');
				}
				else if (lines[i].indexOf("kanso=") != -1){
					document.getElementById('print-text-kanso').value = shosai[1].replace(/<br>/g, '\n');
					return;
				}
			}
		}
	}
	
}
//プログラムの印刷
function printBlock() {
	//idを取得
	let textkoso = document.getElementById('print-text-koso').value.replace(/\r\n|\r|\n/g, '<br>');
	if (textkoso == ""){textkoso = "<br><br><br><br><br>"}
	let koso = document.getElementById('print-koso');
	koso.innerHTML = textkoso;
	let textsiyo = document.getElementById('print-text-siyo').value.replace(/\r\n|\r|\n/g, '<br>');
	if (textsiyo == ""){textsiyo = "<br><br><br><br><br>"}
	let siyo = document.getElementById('print-siyo');
	siyo.innerHTML = textsiyo;
	let textkuhu = document.getElementById('print-text-kuhu').value.replace(/\r\n|\r|\n/g, '<br>');
	if (textkuhu == ""){textkuhu = "<br><br><br><br><br>"}
	let kuhu = document.getElementById('print-kuhu');
	kuhu.innerHTML = textkuhu;
	let textkanso = document.getElementById('print-text-kanso').value.replace(/\r\n|\r|\n/g, '<br>');
	if (textkanso == ""){textkanso = "<br><br><br><br><br>"}
	let kanso = document.getElementById('print-kanso');
	kanso.innerHTML = textkanso;
	//表示非表示を反転
	document.getElementById("print-koso").style.display ="block";
	document.getElementById("print-siyo").style.display ="block";
	document.getElementById("print-kuhu").style.display ="block";
	document.getElementById("print-kanso").style.display ="block";
	document.getElementById("print-text-koso").style.display ="none";
	document.getElementById("print-text-siyo").style.display ="none";
	document.getElementById("print-text-kuhu").style.display ="none";
	document.getElementById("print-text-kanso").style.display ="none";
	window.print();	//window全体を印刷
	//表示に戻す
	document.getElementById("print-koso").style.display ="none";
	document.getElementById("print-siyo").style.display ="none";
	document.getElementById("print-kuhu").style.display ="none";
	document.getElementById("print-kanso").style.display ="none";
	document.getElementById("print-text-koso").style.display ="block";
	document.getElementById("print-text-siyo").style.display ="block";
	document.getElementById("print-text-kuhu").style.display ="block";
	document.getElementById("print-text-kanso").style.display ="block";	
}
//印刷エリアの表示
function printDisplay() {
	document.getElementById("printhead").style.display ="block";
}
//印刷エリアの非表示
function printNoDisplay() {
	document.getElementById("printhead").style.display ="none";
}
//通信 (接続・転送・実行) は js/ud1_comm.js に移しました

//音符を表示する
function soundImg(){
    try{
    //文字プログラムに変換
    outputProData();
    sleep(100);
    //転送データに変換
    changeSendData();
    sleep(100);
	const div = document.getElementById("wrap");
		
	var imgTagSt = '<img src="img/onpu/toon.png">';
	//改行コードを\nに統一
    var text  = document.getElementById('sendText').value.replace(/\r\n|\r/g, "\n");
    var lines = text.split( '\n' );    
    if (lines.length > 120){ 
		alert("データ転送量が超えています。");
		return;
	}
	//リンクを配列に格納	
	var linkArray = new Array();
	for  (var i = 1; i < 14; i++) { 
		linkArray.push(lines[i]);
	}	
	//音番号からcssのリンク色取得
	var backColor ="kenback-gray";	
	
	//実命令から画像タグに変換	
    for  (var i = 16; i < lines.length; i++) { 
        if (lines[i] == "250"){
            break;
        }
		
		//cssの背景色を取得
		if (Number(lines[i]) >= 185 && Number(lines[i]) <= 189){
			backColor = get_backcolor(linkArray[12]);
		}
		else{
			//音番号からドレミの番号を取得
			var amari = lines[i] % 37;//余り
			amari = amari % 12;//余り
			backColor = get_backcolor(linkArray[amari]);		
		}
		
		var addst = '<img src="img/onpu/' + lines[i] + '.png" class="' + backColor +'">';
		imgTagSt += addst;
				
		addst = '<img src="img/onpu/gosen.png" class="' + backColor +'" width="31" height="101">';
		if ((Number(lines[i]) >= 37 && Number(lines[i]) <= 184) || (Number(lines[i]) >= 186)){
			imgTagSt += addst;
		}
		if ((Number(lines[i]) >= 74 && Number(lines[i]) <= 184) || (Number(lines[i]) >= 187)){
			imgTagSt += addst;
		}
		if ((Number(lines[i]) >= 148 && Number(lines[i]) <= 184) || (Number(lines[i]) >= 189)){
			imgTagSt += addst;
		}
    }
    
	div.innerHTML = imgTagSt;   
	//1秒後にstartCdS実行
	delayedCall(100,function(){   
	　 //スクロールを一番下へ
	   scroll_change();
    });
		
    }catch(e){}
}

// 数秒後に実行メソッド
function delayedCall(second, callBack){
  setTimeout(callBack, second);
}
//スクロール位置を一番下へ
function scroll_change(){	
	const div = document.getElementById("wrap");
	div.scrollTop = div.scrollHeight;
}
//LEDリンク番号から背景色を取得
function get_backcolor(no){
	if (no == "194"){return "kenback-red";}
	else if (no == "195"){return "kenback-green";}
	else if (no == "196"){return "kenback-blue";}
	else if (no == "197"){return "kenback-yellow";}
	else if (no == "198"){return "kenback-purple";}
	else if (no == "199"){return "kenback-lightblue";}
	else if (no == "200"){return "kenback-white";}
	else {return "kenback-gray";}
}
//ストレージへ保存
function saveCode() {
	var savedPrefix = 'saved.hisatomi-ra01-sound.blk.';    //ローカルストレージに保存する時のキー
	if ('localStorage' in window) {
        var name = null;
        while (!name) {
          name = window.prompt('プログラム名を入力してください');
          if (!name) { return; } // ignore if empty
          if (window.localStorage[savedPrefix + name]) {
            if (! window.confirm(name + ' は存在します。上書きしますか?')) {
              name = null;
            }
          }
        }
        name = savedPrefix + name;
        var xml = Blockly.Xml.workspaceToDom(workspace);
        window.localStorage.setItem(name, Blockly.Xml.domToText(xml));
      }
}
//ストレージへ保存されたファイルの表示処理
function restoreBlocks() {
	var savedBlockPrefix = 'saved.hisatomi-ra01-sound.blk.';
	if ('localStorage' in window) {
	  var modal = document.getElementById('restoreModal');
	  var list  = document.getElementById('restoreList');
	  var items = [];
	  for (var key in window.localStorage) {
		if (key.startsWith(savedBlockPrefix)) {
		  var keyBody = key.substr(savedBlockPrefix.length);
		  items.push(keyBody);
		}
	  }
	if (items.length == 0) {
		window.alert('保存されているプログラムはありません');
		return;
	}
	items.sort();
	var itemsHtml = '';
	for (var i = 0; i < items.length; i++) {
		itemsHtml += '<li><a onclick="restoreBlocksFrom(\'' +
					 items[i] + '\')">' + items[i] + '</a></li>';
		}
		list.innerHTML = itemsHtml;
		modal.style.display = 'block';
	}
}
//ストレージから読み込み
function restoreBlocksFrom(name) {
	var savedBlockPrefix = 'saved.hisatomi-ra01-sound.blk.';
	var modal = document.getElementById('restoreModal');
	modal.style.display = 'none';
	if (!name) { return; } // ignore if empty
	if (window.localStorage[savedBlockPrefix + name]) {
		name = savedBlockPrefix + name;
		var xml = Blockly.Xml.textToDom(window.localStorage[name]);
		workspace.clear();
		Blockly.Xml.domToWorkspace(xml, workspace);
	} else {
		window.alert('Error: ' + name + ' がありません');
	}
}

function cancelRestoreBlocks() {
	var modal = document.getElementById('restoreModal');
	modal.style.display = 'none';
}
function pressCancelRestoreBlocks(event) {
	var modal = document.getElementById('restoreModal');
	if (event.target == modal) {
		cancelRestoreBlocks();
	}
}

function clickImg(idno){
	//元あるブロックのプログラムを文字列として取得
	var xml = Blockly.Xml.workspaceToDom(workspace);
    var datast = Blockly.Xml.domToText(xml);
	//>を>\nに置換
	var newdatast = datast.replace(/>/g, '>\n');
	//xmlの内容を配列に格納
	var xmldataArray = newdatast.split("\n");
	
	//長さをチェックボックスから取得
	var element = document.getElementById('nagasa') ;
	var radioNodeList = element.q1;
	var nagavalue = radioNodeList.value ;
	//追加する命令番号を取得
	let addNo = "";
	//休符なら
	if (idno == "185"){
		var kyuno = Number(idno) + Number(nagavalue);
		addNo = kyuno;
		'' + addNo;			
	}
	else{
		addNo = idno + (nagavalue * 37);
	}
	//命令番号から追加文字を取得	
	var addtext = "";
	if (addNo == "185"){addtext = "16-kyu";}
	else if (addNo == "186"){addtext = "8-kyu";}
	else if (addNo == "187"){addtext = "4-kyu";}
	else if (addNo == "188"){addtext = "4f-kyu";}
	else if (addNo == "189"){addtext = "2-kyu";}
	else{				
		var sho = Math.floor(addNo / 37);//割り算で切り捨て
		var amari = addNo % 37;//余り
		addtext = get_onpu(sho) + get_takasa(Number(amari)) + get_onkai(Number(amari));	
	}
	var addSt = '<block type="' + addtext + '" id="s1">';
	
	//start命令を探す
	var posStart = -1;//start命令の位置
	//start位置を探す
	for ( var i = 0; i < xmldataArray.length; i++ ) {
        xmldataArray[i] = xmldataArray[i].trim();
		if ( xmldataArray[i].indexOf('start') != -1) {
			posStart = i;
			break;
		}		
	}
	
	var insertSt = "";
	//何も命令がなかったら
	if (xmldataArray.length == 3){
		insertSt +='<block type="start" id="r%14{n5{![naMB9yM[]y" x="16" y="10">';	
		insertSt +='<next>';
		insertSt +=addSt;
		insertSt +='</block>';
		insertSt +='</next>';
		insertSt +='</block>';
		//xmldataArray配列に空白行とinsertStを追加
		xmldataArray.splice(xmldataArray.length -2, 0, insertSt);
	}
	//何かブロックがある場合
	else{
		//start命令がない場合
		if (posStart == -1){
			insertSt +='<block type="start" id="r%14{n5{![naMB9yM[]y" x="16" y="10">';	
			insertSt +='<next>';
			insertSt +=addSt;
			insertSt +='</block>';
			insertSt +='</next>';
			insertSt +='</block>';	
			//xmldataArray配列に空白行とinsertStを追加
			xmldataArray.splice(xmldataArray.length -2, 0, insertSt);
		}
		//start命令がある場合
		else{
			insertSt +='<next>';
			insertSt +=addSt;
			insertSt +='</block>';
			insertSt +='</next>';
			for ( var i = posStart; i < xmldataArray.length; i++ ) {
				if ( xmldataArray[i].indexOf('</block>') != -1) {
					xmldataArray.splice(i, 0, insertSt);
					break;
				}
			}
		}		
	}	
	var alldata = "";
	for ( var i = 0; i < xmldataArray.length; i++ ) {
		alldata += xmldataArray[i];
	}
	var xml = Blockly.Xml.textToDom(alldata);
	workspace.clear();
	Blockly.Xml.domToWorkspace(xml, workspace);
	
	soundImg();     
}
//音符を取得
function get_onpu(no){	
	if (no == "0"){return "16-";}
	else if (no == "1"){return "8-";}
	else if (no == "2"){return "4-";}
	else if (no == "3"){return "4f-";}
	else {return "2-";}
}
//音の高さを取得
function get_takasa(no){
	var takasa = Math.floor(no / 12);
	
	if (takasa == 0){return "1-";}
	else if (takasa == 1){return "2-";}
	else if (takasa == 2){return "3-";}
	else if (takasa == 3){return "4-";}
}
//音階を取得
function get_onkai(no){	
	var takasa = Math.floor(no % 12);
	if (takasa == 0){return "do";}
	else if (takasa == 1){return "dos";}
	else if (takasa == 2){return "re";}
	else if (takasa == 3){return "res";}
	else if (takasa == 4){return "mi";}
	else if (takasa == 5){return "fa";}
	else if (takasa == 6){return "fas";}
	else if (takasa == 7){return "so";}
	else if (takasa == 8){return "sos";}
	else if (takasa == 9){return "ra";}
	else if (takasa == 10){return "ras";}
	else if (takasa == 11){return "si";}
}