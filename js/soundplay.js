window.AudioContext = window.AudioContext || window.webkitAudioContext;
const ctx = new AudioContext();
let oscillator;
// 再生中でtrue
let isPlaying = false;

function playsound(no){
  // 再生中なら二重に再生されないようにする
  if(isPlaying) return;  
  
  //文字プログラムに変換
    outputProData();
    //転送データに変換
    changeSendData();
	//改行コードを\nに統一
	var text  = document.getElementById('sendText').value.replace(/\r\n|\r/g, "\n");
    var textlines = text.split( '\n' );
	
	var tempo = "2";
	var lines = new Array();
	for  (var i = 0; i < textlines.length; i++) {
		if (i < 14 || i == 15){continue;}//リンク情報は無視
		else if (i == 14){tempo = textlines[14];}//テンポ
		else{
			if (textlines[i] == "250"){
				break;
			}
			else{
				lines.push(textlines[i]);
			}
		}
	}	
	//全部再生か最後の10音再生か
	if (no == "1"){
		if (lines.length > 10){
			lines.splice(0 , lines.length -10);
		}
	}
	else if (no == "2"){
		if (lines.length > 20){
			lines.splice(0 , lines.length -20);
		}
	}
	//console.log(lines);

  	isPlaying = true;  
    for  (var i = 0; i < lines.length; i++) {
		oscillator = ctx.createOscillator();
		oscillator.type = "square"; // sine, square, sawtooth, triangleがある
		oscillator.frequency.setValueAtTime(get_req(Number(lines[i])), ctx.currentTime); // 440HzはA4(4番目のラ)
		//console.log(get_req(Number(lines[i])));
		oscillator.connect(ctx.destination);
		oscillator.start();
		sleep(get_time(Number(lines[i]),tempo));//１つの音の再生時間
		oscillator?.stop();
    }
			
	isPlaying = false;
}
  
function stopsound(){
  oscillator?.stop();
  isPlaying = false;
}

function get_req(no){
  if (no==0 || no==37 || no==74 || no==111 || no== 148){return 131;}
  else if (no== 1 || no== 38 || no== 75 || no== 112 || no== 149 ){return  139 ;}
  else if (no== 2 || no== 39 || no== 76 || no== 113 || no== 150 ){return  147 ;}
  else if (no== 3 || no== 40 || no== 77 || no== 114 || no== 151 ){return  156 ;}
  else if (no== 4 || no== 41 || no== 78 || no== 115 || no== 152 ){return  165 ;}
  else if (no== 5 || no== 42 || no== 79 || no== 116 || no== 153 ){return  175 ;}
  else if (no== 6 || no== 43 || no== 80 || no== 117 || no== 154 ){return  185 ;}
  else if (no== 7 || no== 44 || no== 81 || no== 118 || no== 155 ){return  196 ;}
  else if (no== 8 || no== 45 || no== 82 || no== 119 || no== 156 ){return  208 ;}
  else if (no== 9 || no== 46 || no== 83 || no== 120 || no== 157 ){return  220 ;}
  else if (no== 10 || no== 47 || no== 84 || no== 121 || no== 158 ){return  233 ;}
  else if (no== 11 || no== 48 || no== 85 || no== 122 || no== 159 ){return  247 ;}
  else if (no== 12 || no== 49 || no== 86 || no== 123 || no== 160 ){return  262 ;}
  else if (no== 13 || no== 50 || no== 87 || no== 124 || no== 161 ){return  277 ;}
  else if (no== 14 || no== 51 || no== 88 || no== 125 || no== 162 ){return  294 ;}
  else if (no== 15 || no== 52 || no== 89 || no== 126 || no== 163 ){return  311 ;}
  else if (no== 16 || no== 53 || no== 90 || no== 127 || no== 164 ){return  330 ;}
  else if (no== 17 || no== 54 || no== 91 || no== 128 || no== 165 ){return  349 ;}
  else if (no== 18 || no== 55 || no== 92 || no== 129 || no== 166 ){return  370 ;}
  else if (no== 19 || no== 56 || no== 93 || no== 130 || no== 167 ){return  392 ;}
  else if (no== 20 || no== 57 || no== 94 || no== 131 || no== 168 ){return  415 ;}
  else if (no== 21 || no== 58 || no== 95 || no== 132 || no== 169 ){return  440 ;}
  else if (no== 22 || no== 59 || no== 96 || no== 133 || no== 170 ){return  466 ;}
  else if (no== 23 || no== 60 || no== 97 || no== 134 || no== 171 ){return  494 ;}
  else if (no== 24 || no== 61 || no== 98 || no== 135 || no== 172 ){return  523 ;}
  else if (no== 25 || no== 62 || no== 99 || no== 136 || no== 173 ){return  554 ;}
  else if (no== 26 || no== 63 || no== 100 || no== 137 || no== 174 ){return  587 ;}
  else if (no== 27 || no== 64 || no== 101 || no== 138 || no== 175 ){return  622 ;}
  else if (no== 28 || no== 65 || no== 102 || no== 139 || no== 176 ){return  659 ;}
  else if (no== 29 || no== 66 || no== 103 || no== 140 || no== 177 ){return  698 ;}
  else if (no== 30 || no== 67 || no== 104 || no== 141 || no== 178 ){return  740 ;}
  else if (no== 31 || no== 68 || no== 105 || no== 142 || no== 179 ){return  784 ;}
  else if (no== 32 || no== 69 || no== 106 || no== 143 || no== 180 ){return  831 ;}
  else if (no== 33 || no== 70 || no== 107 || no== 144 || no== 181 ){return  880 ;}
  else if (no== 34 || no== 71 || no== 108 || no== 145 || no== 182 ){return  932 ;}
  else if (no== 35 || no== 72 || no== 109 || no== 146 || no== 183 ){return  988 ;}
  else if (no== 36 || no== 73 || no== 110 || no== 147 || no== 184 ){return  1047 ;}
  else{return 0;}
}

function get_time(no,tempo){
    var basetime = 200;
    if (tempo == "1"){
		basetime = basetime * 2;
	}
	else if (tempo == "3"){
		basetime = basetime / 2;		
	}
		
    if (no >= 0 && no <= 36){return basetime;}
    else if (no >= 37 && no <= 73){return basetime * 2;}
    else if (no >= 74 && no <= 147){return basetime * 3;}
    else if (no >= 148 && no <= 184){return basetime * 4;}
    else if (no == 185){return basetime;}
    else if (no == 186){return basetime * 2;}
    else if (no == 187){return basetime * 3;}
    else if (no == 188){return basetime * 3;}
    else if (no == 189){return basetime * 4;}
    else{return basetime;}
}
  
  