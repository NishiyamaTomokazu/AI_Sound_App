//共通データからプログラム作成
function sharelist_to_program(text){	
	try{
		//改行コードを\nに統一
		var text  = text.replace(/\r\n|\r/g, "\n");
		var lines = text.split( '\n' );
		
		//サウンドのファイルでなかったら終了
		if (lines[0] != "SOUND"){return;}
		
		var flag = false;	
		var startpos = 0;
		//実命令の位置
		for ( var i = 0; i < lines.length; i++ ) {
			if (lines[i] == "DATA"){
				flag = true;
				startpos = i;
			}
		}
		
		var datalines = new Array();
		for ( var i = startpos; i < lines.length; i++ ) {
			if (lines[i] == ""){break;}
			else {datalines.push(lines[i]);}
		}
		var mainl_list = new Array();
		mainl_list = get_pro(datalines);

		//リンク情報
		var linklines = new Array();
		for ( var i = 1; i < lines.length; i++ ) {
			if (lines[i] == "DATA"){break;}
			else {linklines.push(lines[i]);}
		}
		var link_list = new Array();
		link_list = get_pro_link(linklines);

		//配列を連結
		var all_list = new Array();
		all_list = mainl_list.concat(link_list);		
		all_list.push("</xml>");
		
		var xml = Blockly.Xml.textToDom(all_list);
		workspace.clear();
		Blockly.Xml.domToWorkspace(xml, workspace);
		
		soundImg();
	}
	catch(e){}
}

//ﾒｲﾝデータ
function get_pro(sharelist){
	var all_st = new Array();
	all_st = get_block_st_main( sharelist);
	return all_st;
}

//データをブロック形式として取得
function get_block_st_main(sharelist){
	var firstHalf_st = new Array();
	var latterHalf_st = new Array();
	for ( var i = 0; i < sharelist.length; i++ ) {
		if (sharelist[i] == ""){continue;} 
		var dataArray = sharelist[i].split(',');
		if (dataArray[0] == "DATA"){			
			firstHalf_st.push("<xml xmlns=\"https://developers.google.com/blockly/xml\">");
			firstHalf_st.push("<block type=\"start\" id=\"Vptq%=$iB60DTun6X-nD\" x=\"61\" y=\"21\">");
			
			latterHalf_st.unshift("</block>");
		}
		else if (dataArray[0] == "END"){
			//firstHalf_st.push("");
			//latterHalf_st.push("");			
		}

		//開始直後なら
		if (firstHalf_st.length == 0){
			firstHalf_st.push("<next>");
			latterHalf_st.unshift("</next>");				
		}
		else {
			//最後の要素がblockならnextを付加
			if (firstHalf_st.length != 0 && firstHalf_st[firstHalf_st.length - 1].indexOf('block') != -1){
				firstHalf_st.push("<next>");
				latterHalf_st.unshift("</next>");
			}
		}

		if (dataArray[0] != "DATA"){
			firstHalf_st.push(get_block_main(sharelist[i]));
			latterHalf_st.unshift("</block>");	
		}
					
	}	
	return firstHalf_st.concat(latterHalf_st);
}
function get_block_main(data){
	var dataArray = data.split(',');	
	var newSt = "";
	
	if (dataArray[1] == "0"){newSt = "16-";}
	else if (dataArray[1] == "1"){newSt = "8-";}
	else if (dataArray[1] == "2"){newSt = "4-";}
	else if (dataArray[1] == "3"){newSt = "4f-";}
	else if (dataArray[1] == "4"){newSt = "2-";}
	
	if (dataArray[0] =="185" ){
		newSt += "kyu"
	}
	else{
		sho = Number(dataArray[0]) / 7;
		newSt += Math.floor(sho + 1) + "-";

		amari = Number(dataArray[0]) % 7;
		if (dataArray[2] == "0"){
			if (amari == 0){newSt += "do";}
			else if (amari == 1){newSt += "re"}
			else if (amari == 2){newSt += "mi"}
			else if (amari == 3){newSt += "fa"}
			else if (amari == 4){newSt += "so"}
			else if (amari == 5){newSt += "ra"}
			else if (amari == 6){newSt += "si"}
		}
		else{
			if (amari == 0){newSt += "dos";}
			else if (amari == 1){newSt += "res"}
			else if (amari == 3){newSt += "fas"}
			else if (amari == 4){newSt += "sos"}
			else if (amari == 5){newSt += "ras"}
		}
	}
	return "<block type=\"" + newSt +"\" id=\"Wk)U[1^_C~M{y=lOoD3g\">";	
}

//リンクデータ
function get_pro_link(sharelist){
	var all_st = new Array();
	all_st = get_block_st_link(sharelist);
	return all_st;
}
//リンクデータをブロック形式として取得
function get_block_st_link(sharelist){
	var firstHalf_st = new Array();
	var latterHalf_st = new Array();
	firstHalf_st.push("<block type=\"ledsetup\" id=\"Mt,JPE_U3(uO~NSK4cS,\" x=\"266\" y=\"21\">");
	firstHalf_st.push("<next><block type=\"tempo\" id=\"wU9V!Nt.%G272o;CG8]!\">");
	firstHalf_st.push("<field name=\"speed\">"+  sharelist[15] +"</field>");
	firstHalf_st.push("<next><block type=\"linksetup\" id=\"k99rRVed1@Zy2!svc-6x\">");
	
	latterHalf_st.unshift("</block>");
	latterHalf_st.unshift("</block></next>");
	latterHalf_st.unshift("</block></next>");
	
	if (sharelist[0] == "ON"){
		for ( var i = 1; i < 14; i++ ) {
			firstHalf_st.push("<field name=\""+ link_oto(i - 1)  +"\">"+  link_color(Number(sharelist[i])) +"</field>");
		}
	}
	else{
		for ( var i = 2; i < 15; i++ ) {
			firstHalf_st.push("<field name=\""+ link_oto(i - 1)  +"\">7</field>");
		}
	}
	return firstHalf_st.concat(latterHalf_st);
}

function link_oto(no){
	if  (no == 0){return "linkdo";}
	else if  (no == 1){return "linkdos";}
	else if  (no == 2){return "linkre";}
	else if  (no == 3){return "linkres";}
	else if  (no == 4){return "linkmi";}
	else if  (no == 5){return "linkfa";}
	else if  (no == 6){return "linkfas";}
	else if  (no == 7){return "linkso";}
	else if  (no == 8){return "linksos";}
	else if  (no == 9){return "linkra";}
	else if  (no == 10){return "linkras";}
	else if  (no == 11){return "linksi";}
	else if  (no == 12){return "linkkyu";}
	else{return "linkdo";}
}
function link_color(no){
	if  (no == 0){return "red";}
	else if  (no == 1){return "green";}
	else if  (no == 2){return "blue";}
	else if  (no == 3){return "yellow";}
	else if  (no == 4){return "purple";}
	else if  (no == 5){return "lightblue";}
	else if  (no == 6){return "white";}
	else if  (no == 7){return "off";}
	else{return "off";}
}
