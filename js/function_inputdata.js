//送信済データ読み込み (input_send_data) は js/ud1_comm.js に移しました

async function read_data(){
	var text  = document.getElementById('inputsenddata').value.replace(/\r\n|\r/g, "\n");
	var lines = text.split( '\n' );
	
	var command_head_List = new Array();
	var command_foot_List = new Array();
	var command_setup_head_List = new Array();
	var command_setup_foot_List = new Array();
	var dataArray = new Array();
	
	dataArray.push("<xml xmlns=\"https://developers.google.com/blockly/xml\">");
	command_head_List.push("<block type=\"start\" id=\"r%14{n5{![naMB9yM[]y\" x=\"16\" y=\"10\"><next>");
	command_foot_List.unshift("</next></block>");
	
	command_setup_head_List.push("<block type=\"ledsetup\" id=\"Mt,JPE_U3(uO~NSK4cS,\" x=\"266\" y=\"10\"><next>");
	command_setup_head_List.push("<block type=\"tempo\" id=\"wU9V!Nt.%G272o;CG8]!\"><field name=\"speed\">" + lines[15] + "</field><next>");
	command_setup_head_List.push("<block type=\"linksetup\" id=\"k99rRVed1@Zy2!svc-6x\">");
	command_setup_foot_List.unshift("</next></block>");
	command_setup_foot_List.unshift("</next></block>");	
	command_setup_foot_List.unshift("</block>");	
	for ( var i = 0; i < 13; i++ ) {
		command_setup_head_List.push("<field name=\"" + get_doremi(i) + "\">" + get_color(lines[i + 1])  + "</field>");
	}
	
	for ( var i = 16; i < lines.length; i++ ) {
		if (lines[i] == "255" || lines[i] == "250"){
			command_head_List.pop();//最後の要素を削除<next>
			command_foot_List.shift();//最初の要素を削除</next>
			break;
		}
		command_head_List.push("<block type=\"" + get_onpu_name(lines[i]) + "\" id=\"s"+i+"\">");
		command_head_List.push("<next>");
		command_foot_List.unshift("</block>");
		command_foot_List.unshift("</next>");
	}
	dataArray = dataArray.concat(command_head_List);
	dataArray = dataArray.concat(command_foot_List);
	dataArray = dataArray.concat(command_setup_head_List);
	dataArray = dataArray.concat(command_setup_foot_List);
	dataArray.push("</xml>");
	
	//console.log(dataArray);
	var alldata = dataArray.join('');
	var xml = Blockly.Xml.textToDom(alldata);
	workspace.clear();
	Blockly.Xml.domToWorkspace(xml, workspace);
	
	soundImg();
}
//音符名取得
function get_onpu_name(no){
	if (no == "0"){ return "16-1-do";}
	else if (no == "1"){ return "16-1-dos";}
	else if (no == "2"){ return "16-1-re";}
	else if (no == "3"){ return "16-1-res";}
	else if (no == "4"){ return "16-1-mi";}
	else if (no == "5"){ return "16-1-fa";}
	else if (no == "6"){ return "16-1-fas";}
	else if (no == "7"){ return "16-1-so";}
	else if (no == "8"){ return "16-1-sos";}
	else if (no == "9"){ return "16-1-ra";}
	else if (no == "10"){ return "16-1-ras";}
	else if (no == "11"){ return "16-1-si";}
	else if (no == "12"){ return "16-2-do";}
	else if (no == "13"){ return "16-2-dos";}
	else if (no == "14"){ return "16-2-re";}
	else if (no == "15"){ return "16-2-res";}
	else if (no == "16"){ return "16-2-mi";}
	else if (no == "17"){ return "16-2-fa";}
	else if (no == "18"){ return "16-2-fas";}
	else if (no == "19"){ return "16-2-so";}
	else if (no == "20"){ return "16-2-sos";}
	else if (no == "21"){ return "16-2-ra";}
	else if (no == "22"){ return "16-2-ras";}
	else if (no == "23"){ return "16-2-si";}
	else if (no == "24"){ return "16-3-do";}
	else if (no == "25"){ return "16-3-dos";}
	else if (no == "26"){ return "16-3-re";}
	else if (no == "27"){ return "16-3-res";}
	else if (no == "28"){ return "16-3-mi";}
	else if (no == "29"){ return "16-3-fa";}
	else if (no == "30"){ return "16-3-fas";}
	else if (no == "31"){ return "16-3-so";}
	else if (no == "32"){ return "16-3-sos";}
	else if (no == "33"){ return "16-3-ra";}
	else if (no == "34"){ return "16-3-ras";}
	else if (no == "35"){ return "16-3-si";}
	else if (no == "36"){ return "16-4-do";}
	else if (no == "37"){ return "8-1-do";}
	else if (no == "38"){ return "8-1-dos";}
	else if (no == "39"){ return "8-1-re";}
	else if (no == "40"){ return "8-1-res";}
	else if (no == "41"){ return "8-1-mi";}
	else if (no == "42"){ return "8-1-fa";}
	else if (no == "43"){ return "8-1-fas";}
	else if (no == "44"){ return "8-1-so";}
	else if (no == "45"){ return "8-1-sos";}
	else if (no == "46"){ return "8-1-ra";}
	else if (no == "47"){ return "8-1-ras";}
	else if (no == "48"){ return "8-1-si";}
	else if (no == "49"){ return "8-2-do";}
	else if (no == "50"){ return "8-2-dos";}
	else if (no == "51"){ return "8-2-re";}
	else if (no == "52"){ return "8-2-res";}
	else if (no == "53"){ return "8-2-mi";}
	else if (no == "54"){ return "8-2-fa";}
	else if (no == "55"){ return "8-2-fas";}
	else if (no == "56"){ return "8-2-so";}
	else if (no == "57"){ return "8-2-sos";}
	else if (no == "58"){ return "8-2-ra";}
	else if (no == "59"){ return "8-2-ras";}
	else if (no == "60"){ return "8-2-si";}
	else if (no == "61"){ return "8-3-do";}
	else if (no == "62"){ return "8-3-dos";}
	else if (no == "63"){ return "8-3-re";}
	else if (no == "64"){ return "8-3-res";}
	else if (no == "65"){ return "8-3-mi";}
	else if (no == "66"){ return "8-3-fa";}
	else if (no == "67"){ return "8-3-fas";}
	else if (no == "68"){ return "8-3-so";}
	else if (no == "69"){ return "8-3-sos";}
	else if (no == "70"){ return "8-3-ra";}
	else if (no == "71"){ return "8-3-ras";}
	else if (no == "72"){ return "8-3-si";}
	else if (no == "73"){ return "8-4-do";}
	else if (no == "74"){ return "4-1-do";}
	else if (no == "75"){ return "4-1-dos";}
	else if (no == "76"){ return "4-1-re";}
	else if (no == "77"){ return "4-1-res";}
	else if (no == "78"){ return "4-1-mi";}
	else if (no == "79"){ return "4-1-fa";}
	else if (no == "80"){ return "4-1-fas";}
	else if (no == "81"){ return "4-1-so";}
	else if (no == "82"){ return "4-1-sos";}
	else if (no == "83"){ return "4-1-ra";}
	else if (no == "84"){ return "4-1-ras";}
	else if (no == "85"){ return "4-1-si";}
	else if (no == "86"){ return "4-2-do";}
	else if (no == "87"){ return "4-2-dos";}
	else if (no == "88"){ return "4-2-re";}
	else if (no == "89"){ return "4-2-res";}
	else if (no == "90"){ return "4-2-mi";}
	else if (no == "91"){ return "4-2-fa";}
	else if (no == "92"){ return "4-2-fas";}
	else if (no == "93"){ return "4-2-so";}
	else if (no == "94"){ return "4-2-sos";}
	else if (no == "95"){ return "4-2-ra";}
	else if (no == "96"){ return "4-2-ras";}
	else if (no == "97"){ return "4-2-si";}
	else if (no == "98"){ return "4-3-do";}
	else if (no == "99"){ return "4-3-dos";}
	else if (no == "100"){ return "4-3-re";}
	else if (no == "101"){ return "4-3-res";}
	else if (no == "102"){ return "4-3-mi";}
	else if (no == "103"){ return "4-3-fa";}
	else if (no == "104"){ return "4-3-fas";}
	else if (no == "105"){ return "4-3-so";}
	else if (no == "106"){ return "4-3-sos";}
	else if (no == "107"){ return "4-3-ra";}
	else if (no == "108"){ return "4-3-ras";}
	else if (no == "109"){ return "4-3-si";}
	else if (no == "110"){ return "4-4-do";}
	else if (no == "111"){ return "4f-1-do";}
	else if (no == "112"){ return "4f-1-dos";}
	else if (no == "113"){ return "4f-1-re";}
	else if (no == "114"){ return "4f-1-res";}
	else if (no == "115"){ return "4f-1-mi";}
	else if (no == "116"){ return "4f-1-fa";}
	else if (no == "117"){ return "4f-1-fas";}
	else if (no == "118"){ return "4f-1-so";}
	else if (no == "119"){ return "4f-1-sos";}
	else if (no == "120"){ return "4f-1-ra";}
	else if (no == "121"){ return "4f-1-ras";}
	else if (no == "122"){ return "4f-1-si";}
	else if (no == "123"){ return "4f-2-do";}
	else if (no == "124"){ return "4f-2-dos";}
	else if (no == "125"){ return "4f-2-re";}
	else if (no == "126"){ return "4f-2-res";}
	else if (no == "127"){ return "4f-2-mi";}
	else if (no == "128"){ return "4f-2-fa";}
	else if (no == "129"){ return "4f-2-fas";}
	else if (no == "130"){ return "4f-2-so";}
	else if (no == "131"){ return "4f-2-sos";}
	else if (no == "132"){ return "4f-2-ra";}
	else if (no == "133"){ return "4f-2-ras";}
	else if (no == "134"){ return "4f-2-si";}
	else if (no == "135"){ return "4f-3-do";}
	else if (no == "136"){ return "4f-3-dos";}
	else if (no == "137"){ return "4f-3-re";}
	else if (no == "138"){ return "4f-3-res";}
	else if (no == "139"){ return "4f-3-mi";}
	else if (no == "140"){ return "4f-3-fa";}
	else if (no == "141"){ return "4f-3-fas";}
	else if (no == "142"){ return "4f-3-so";}
	else if (no == "143"){ return "4f-3-sos";}
	else if (no == "144"){ return "4f-3-ra";}
	else if (no == "145"){ return "4f-3-ras";}
	else if (no == "146"){ return "4f-3-si";}
	else if (no == "147"){ return "4f-4-do";}
	else if (no == "148"){ return "2-1-do";}
	else if (no == "149"){ return "2-1-dos";}
	else if (no == "150"){ return "2-1-re";}
	else if (no == "151"){ return "2-1-res";}
	else if (no == "152"){ return "2-1-mi";}
	else if (no == "153"){ return "2-1-fa";}
	else if (no == "154"){ return "2-1-fas";}
	else if (no == "155"){ return "2-1-so";}
	else if (no == "156"){ return "2-1-sos";}
	else if (no == "157"){ return "2-1-ra";}
	else if (no == "158"){ return "2-1-ras";}
	else if (no == "159"){ return "2-1-si";}
	else if (no == "160"){ return "2-2-do";}
	else if (no == "161"){ return "2-2-dos";}
	else if (no == "162"){ return "2-2-re";}
	else if (no == "163"){ return "2-2-res";}
	else if (no == "164"){ return "2-2-mi";}
	else if (no == "165"){ return "2-2-fa";}
	else if (no == "166"){ return "2-2-fas";}
	else if (no == "167"){ return "2-2-so";}
	else if (no == "168"){ return "2-2-sos";}
	else if (no == "169"){ return "2-2-ra";}
	else if (no == "170"){ return "2-2-ras";}
	else if (no == "171"){ return "2-2-si";}
	else if (no == "172"){ return "2-3-do";}
	else if (no == "173"){ return "2-3-dos";}
	else if (no == "174"){ return "2-3-re";}
	else if (no == "175"){ return "2-3-res";}
	else if (no == "176"){ return "2-3-mi";}
	else if (no == "177"){ return "2-3-fa";}
	else if (no == "178"){ return "2-3-fas";}
	else if (no == "179"){ return "2-3-so";}
	else if (no == "180"){ return "2-3-sos";}
	else if (no == "181"){ return "2-3-ra";}
	else if (no == "182"){ return "2-3-ras";}
	else if (no == "183"){ return "2-3-si";}
	else if (no == "184"){ return "2-4-do";}
	else if (no == "185"){ return "16-kyu";}
	else if (no == "186"){ return "8-kyu";}
	else if (no == "187"){ return "4-kyu";}
	else if (no == "188"){ return "4f-kyu";}
	else if (no == "189"){ return "2-kyu";}
}
//色取得
function get_color(no){
	if (no == "194"){ return "red";}
	else if (no == "195"){ return "green";}
	else if (no == "196"){ return "blue";}
	else if (no == "197"){ return "yellow";}
	else if (no == "198"){ return "purple";}
	else if (no == "199"){ return "lightblue";}
	else if (no == "200"){ return "white";}
	else { return "off";}
}
//リンク名取得
function get_doremi(no){
	if (no == 0){ return "linkdo";}
	else if (no == 1){ return "linkdos";}
	else if (no == 2){ return "linkre";}
	else if (no == 3){ return "linkres";}
	else if (no == 4){ return "linkmi";}
	else if (no == 5){ return "linkfa";}
	else if (no == 6){ return "linkfas";}
	else if (no == 7){ return "linkso";}
	else if (no == 8){ return "linksos";}
	else if (no == 9){ return "linkra";}
	else if (no == 10){ return "linkras";}
	else if (no == 11){ return "linksi";}
	else if (no == 12){ return "linkkyu";}
	else{return "";}
}