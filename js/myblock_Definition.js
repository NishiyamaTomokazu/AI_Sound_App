Blockly.Blocks['start'] = {
  init: function() {
    this.appendDummyInput()
        .appendField("プログラムスタート");
    this.setNextStatement(true, null);
    this.setColour("#d99102");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['linksetup'] = {
  init: function() {
        this.appendDummyInput()
        .appendField("ド → ")
        .appendField(new Blockly.FieldDropdown([["赤","red"], ["緑","green"], ["青","blue"], ["黄色","yellow"], ["紫","purple"], ["水色","lightblue"], ["白","white"], ["消灯","off"]]), "linkdo");
    this.appendDummyInput()
        .appendField("ド# → ")
        .appendField(new Blockly.FieldDropdown([["赤","red"], ["緑","green"], ["青","blue"], ["黄色","yellow"], ["紫","purple"], ["水色","lightblue"], ["白","white"], ["消灯","off"]]), "linkdos");
    this.appendDummyInput()
        .appendField("レ → ")
        .appendField(new Blockly.FieldDropdown([["赤","red"], ["緑","green"], ["青","blue"], ["黄色","yellow"], ["紫","purple"], ["水色","lightblue"], ["白","white"], ["消灯","off"]]), "linkre");
    this.appendDummyInput()
        .appendField("レ# → ")
        .appendField(new Blockly.FieldDropdown([["赤","red"], ["緑","green"], ["青","blue"], ["黄色","yellow"], ["紫","purple"], ["水色","lightblue"], ["白","white"], ["消灯","off"]]), "linkres");
    this.appendDummyInput()
        .appendField("ミ → ")
        .appendField(new Blockly.FieldDropdown([["赤","red"], ["緑","green"], ["青","blue"], ["黄色","yellow"], ["紫","purple"], ["水色","lightblue"], ["白","white"], ["消灯","off"]]), "linkmi");
    this.appendDummyInput()
        .appendField("ファ → ")
        .appendField(new Blockly.FieldDropdown([["赤","red"], ["緑","green"], ["青","blue"], ["黄色","yellow"], ["紫","purple"], ["水色","lightblue"], ["白","white"], ["消灯","off"]]), "linkfa");
    this.appendDummyInput()
        .appendField("ファ# → ")
        .appendField(new Blockly.FieldDropdown([["赤","red"], ["緑","green"], ["青","blue"], ["黄色","yellow"], ["紫","purple"], ["水色","lightblue"], ["白","white"], ["消灯","off"]]), "linkfas");
    this.appendDummyInput()
        .appendField("ソ → ")
        .appendField(new Blockly.FieldDropdown([["赤","red"], ["緑","green"], ["青","blue"], ["黄色","yellow"], ["紫","purple"], ["水色","lightblue"], ["白","white"], ["消灯","off"]]), "linkso");
    this.appendDummyInput()
        .appendField("ソ# → ")
        .appendField(new Blockly.FieldDropdown([["赤","red"], ["緑","green"], ["青","blue"], ["黄色","yellow"], ["紫","purple"], ["水色","lightblue"], ["白","white"], ["消灯","off"]]), "linksos");
    this.appendDummyInput()
        .appendField("ラ → ")
        .appendField(new Blockly.FieldDropdown([["赤","red"], ["緑","green"], ["青","blue"], ["黄色","yellow"], ["紫","purple"], ["水色","lightblue"], ["白","white"], ["消灯","off"]]), "linkra");
    this.appendDummyInput()
        .appendField("ラ# → ")
        .appendField(new Blockly.FieldDropdown([["赤","red"], ["緑","green"], ["青","blue"], ["黄色","yellow"], ["紫","purple"], ["水色","lightblue"], ["白","white"], ["消灯","off"]]), "linkras");
    this.appendDummyInput()
        .appendField("シ → ")
        .appendField(new Blockly.FieldDropdown([["赤","red"], ["緑","green"], ["青","blue"], ["黄色","yellow"], ["紫","purple"], ["水色","lightblue"], ["白","white"], ["消灯","off"]]), "linksi");
    this.appendDummyInput()
        .appendField("休 → ")
        .appendField(new Blockly.FieldDropdown([["赤","red"], ["緑","green"], ["青","blue"], ["黄色","yellow"], ["紫","purple"], ["水色","lightblue"], ["白","white"], ["消灯","off"]]), "linkkyu");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour(230);
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['ledsetup'] = {
  init: function() {
    this.appendDummyInput()
        .appendField("設定");
    this.setNextStatement(true, null);
    this.setColour("#d99102");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['tempo'] = {
  init: function() {
        this.appendDummyInput()
        .appendField("音の速さ → ")
        .appendField(new Blockly.FieldDropdown([["低速","1"], ["標準","2"], ["倍速","3"]]), "speed");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour(230);
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['end'] = {
  init: function() {
    this.appendDummyInput()
        .appendField("終了");
    this.setPreviousStatement(true, null);
    this.setColour("#d99102");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['16-1-do'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/16.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("ド");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#ff7385");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['16-1-dos'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/16.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("ド#");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#ff7385");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['16-1-re'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/16.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("レ");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#ff7385");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['16-1-res'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/16.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("レ#");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#ff7385");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['16-1-mi'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/16.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("ミ");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#ff7385");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['16-1-fa'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/16.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("ファ");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#ff7385");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['16-1-fas'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/16.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("ファ#");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#ff7385");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['16-1-so'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/16.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("ソ");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#ff7385");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['16-1-sos'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/16.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("ソ#");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#ff7385");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['16-1-ra'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/16.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("ラ");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#ff7385");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['16-1-ras'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/16.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("ラ#");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#ff7385");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['16-1-si'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/16.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("シ");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#ff7385");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['16-2-do'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/16.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("ド");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#51a647");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['16-2-dos'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/16.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("ド#");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#51a647");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['16-2-re'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/16.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("レ");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#51a647");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['16-2-res'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/16.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("レ#");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#51a647");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['16-2-mi'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/16.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("ミ");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#51a647");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['16-2-fa'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/16.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("ファ");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#51a647");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['16-2-fas'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/16.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("ファ#");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#51a647");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['16-2-so'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/16.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("ソ");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#51a647");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['16-2-sos'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/16.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("ソ#");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#51a647");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['16-2-ra'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/16.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("ラ");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#51a647");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['16-2-ras'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/16.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("ラ#");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#51a647");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['16-2-si'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/16.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("シ");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#51a647");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['16-3-do'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/16.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("ド");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#7373ff");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['16-3-dos'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/16.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("ド#");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#7373ff");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['16-3-re'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/16.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("レ");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#7373ff");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['16-3-res'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/16.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("レ#");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#7373ff");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['16-3-mi'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/16.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("ミ");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#7373ff");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['16-3-fa'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/16.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("ファ");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#7373ff");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['16-3-fas'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/16.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("ファ#");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#7373ff");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['16-3-so'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/16.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("ソ");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#7373ff");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['16-3-sos'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/16.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("ソ#");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#7373ff");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['16-3-ra'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/16.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("ラ");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#7373ff");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['16-3-ras'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/16.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("ラ#");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#7373ff");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['16-3-si'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/16.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("シ");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#7373ff");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['16-4-do'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/16.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("ド");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#ebcd4b");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['8-1-do'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/8.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("ド");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#ff7385");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['8-1-dos'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/8.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("ド#");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#ff7385");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['8-1-re'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/8.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("レ");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#ff7385");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['8-1-res'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/8.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("レ#");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#ff7385");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['8-1-mi'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/8.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("ミ");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#ff7385");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['8-1-fa'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/8.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("ファ");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#ff7385");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['8-1-fas'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/8.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("ファ#");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#ff7385");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['8-1-so'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/8.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("ソ");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#ff7385");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['8-1-sos'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/8.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("ソ#");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#ff7385");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['8-1-ra'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/8.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("ラ");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#ff7385");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['8-1-ras'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/8.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("ラ#");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#ff7385");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['8-1-si'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/8.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("シ");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#ff7385");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['8-2-do'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/8.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("ド");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#51a647");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['8-2-dos'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/8.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("ド#");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#51a647");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['8-2-re'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/8.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("レ");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#51a647");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['8-2-res'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/8.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("レ#");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#51a647");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['8-2-mi'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/8.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("ミ");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#51a647");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['8-2-fa'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/8.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("ファ");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#51a647");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['8-2-fas'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/8.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("ファ#");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#51a647");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['8-2-so'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/8.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("ソ");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#51a647");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['8-2-sos'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/8.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("ソ#");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#51a647");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['8-2-ra'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/8.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("ラ");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#51a647");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['8-2-ras'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/8.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("ラ#");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#51a647");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['8-2-si'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/8.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("シ");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#51a647");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['8-3-do'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/8.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("ド");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#7373ff");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['8-3-dos'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/8.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("ド#");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#7373ff");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['8-3-re'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/8.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("レ");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#7373ff");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['8-3-res'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/8.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("レ#");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#7373ff");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['8-3-mi'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/8.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("ミ");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#7373ff");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['8-3-fa'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/8.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("ファ");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#7373ff");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['8-3-fas'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/8.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("ファ#");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#7373ff");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['8-3-so'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/8.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("ソ");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#7373ff");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['8-3-sos'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/8.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("ソ#");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#7373ff");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['8-3-ra'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/8.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("ラ");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#7373ff");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['8-3-ras'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/8.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("ラ#");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#7373ff");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['8-3-si'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/8.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("シ");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#7373ff");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['8-4-do'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/8.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("ド");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#ebcd4b");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['4-1-do'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/4.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("ド");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#ff7385");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['4-1-dos'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/4.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("ド#");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#ff7385");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['4-1-re'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/4.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("レ");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#ff7385");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['4-1-res'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/4.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("レ#");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#ff7385");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['4-1-mi'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/4.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("ミ");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#ff7385");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['4-1-fa'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/4.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("ファ");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#ff7385");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['4-1-fas'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/4.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("ファ#");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#ff7385");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['4-1-so'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/4.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("ソ");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#ff7385");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['4-1-sos'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/4.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("ソ#");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#ff7385");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['4-1-ra'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/4.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("ラ");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#ff7385");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['4-1-ras'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/4.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("ラ#");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#ff7385");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['4-1-si'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/4.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("シ");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#ff7385");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['4-2-do'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/4.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("ド");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#51a647");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['4-2-dos'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/4.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("ド#");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#51a647");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['4-2-re'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/4.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("レ");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#51a647");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['4-2-res'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/4.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("レ#");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#51a647");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['4-2-mi'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/4.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("ミ");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#51a647");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['4-2-fa'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/4.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("ファ");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#51a647");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['4-2-fas'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/4.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("ファ#");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#51a647");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['4-2-so'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/4.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("ソ");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#51a647");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['4-2-sos'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/4.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("ソ#");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#51a647");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['4-2-ra'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/4.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("ラ");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#51a647");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['4-2-ras'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/4.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("ラ#");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#51a647");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['4-2-si'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/4.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("シ");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#51a647");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['4-3-do'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/4.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("ド");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#7373ff");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['4-3-dos'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/4.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("ド#");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#7373ff");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['4-3-re'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/4.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("レ");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#7373ff");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['4-3-res'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/4.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("レ#");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#7373ff");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['4-3-mi'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/4.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("ミ");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#7373ff");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['4-3-fa'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/4.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("ファ");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#7373ff");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['4-3-fas'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/4.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("ファ#");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#7373ff");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['4-3-so'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/4.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("ソ");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#7373ff");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['4-3-sos'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/4.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("ソ#");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#7373ff");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['4-3-ra'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/4.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("ラ");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#7373ff");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['4-3-ras'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/4.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("ラ#");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#7373ff");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['4-3-si'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/4.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("シ");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#7373ff");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['4-4-do'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/4.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("ド");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#ebcd4b");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['4f-1-do'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/4f.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("ド");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#ff7385");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['4f-1-dos'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/4f.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("ド#");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#ff7385");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['4f-1-re'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/4f.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("レ");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#ff7385");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['4f-1-res'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/4f.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("レ#");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#ff7385");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['4f-1-mi'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/4f.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("ミ");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#ff7385");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['4f-1-fa'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/4f.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("ファ");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#ff7385");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['4f-1-fas'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/4f.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("ファ#");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#ff7385");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['4f-1-so'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/4f.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("ソ");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#ff7385");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['4f-1-sos'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/4f.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("ソ#");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#ff7385");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['4f-1-ra'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/4f.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("ラ");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#ff7385");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['4f-1-ras'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/4f.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("ラ#");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#ff7385");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['4f-1-si'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/4f.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("シ");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#ff7385");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['4f-2-do'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/4f.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("ド");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#51a647");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['4f-2-dos'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/4f.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("ド#");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#51a647");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['4f-2-re'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/4f.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("レ");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#51a647");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['4f-2-res'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/4f.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("レ#");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#51a647");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['4f-2-mi'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/4f.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("ミ");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#51a647");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['4f-2-fa'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/4f.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("ファ");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#51a647");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['4f-2-fas'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/4f.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("ファ#");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#51a647");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['4f-2-so'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/4f.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("ソ");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#51a647");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['4f-2-sos'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/4f.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("ソ#");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#51a647");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['4f-2-ra'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/4f.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("ラ");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#51a647");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['4f-2-ras'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/4f.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("ラ#");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#51a647");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['4f-2-si'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/4f.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("シ");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#51a647");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['4f-3-do'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/4f.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("ド");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#7373ff");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['4f-3-dos'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/4f.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("ド#");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#7373ff");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['4f-3-re'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/4f.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("レ");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#7373ff");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['4f-3-res'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/4f.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("レ#");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#7373ff");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['4f-3-mi'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/4f.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("ミ");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#7373ff");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['4f-3-fa'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/4f.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("ファ");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#7373ff");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['4f-3-fas'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/4f.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("ファ#");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#7373ff");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['4f-3-so'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/4f.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("ソ");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#7373ff");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['4f-3-sos'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/4f.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("ソ#");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#7373ff");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['4f-3-ra'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/4f.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("ラ");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#7373ff");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['4f-3-ras'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/4f.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("ラ#");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#7373ff");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['4f-3-si'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/4f.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("シ");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#7373ff");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['4f-4-do'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/4f.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("ド");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#ebcd4b");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['2-1-do'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/2.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("ド");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#ff7385");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['2-1-dos'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/2.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("ド#");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#ff7385");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['2-1-re'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/2.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("レ");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#ff7385");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['2-1-res'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/2.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("レ#");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#ff7385");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['2-1-mi'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/2.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("ミ");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#ff7385");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['2-1-fa'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/2.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("ファ");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#ff7385");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['2-1-fas'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/2.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("ファ#");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#ff7385");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['2-1-so'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/2.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("ソ");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#ff7385");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['2-1-sos'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/2.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("ソ#");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#ff7385");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['2-1-ra'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/2.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("ラ");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#ff7385");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['2-1-ras'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/2.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("ラ#");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#ff7385");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['2-1-si'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/2.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("シ");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#ff7385");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['2-2-do'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/2.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("ド");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#51a647");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['2-2-dos'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/2.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("ド#");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#51a647");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['2-2-re'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/2.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("レ");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#51a647");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['2-2-res'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/2.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("レ#");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#51a647");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['2-2-mi'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/2.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("ミ");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#51a647");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['2-2-fa'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/2.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("ファ");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#51a647");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['2-2-fas'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/2.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("ファ#");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#51a647");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['2-2-so'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/2.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("ソ");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#51a647");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['2-2-sos'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/2.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("ソ#");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#51a647");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['2-2-ra'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/2.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("ラ");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#51a647");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['2-2-ras'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/2.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("ラ#");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#51a647");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['2-2-si'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/2.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("シ");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#51a647");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['2-3-do'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/2.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("ド");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#7373ff");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['2-3-dos'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/2.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("ド#");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#7373ff");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['2-3-re'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/2.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("レ");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#7373ff");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['2-3-res'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/2.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("レ#");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#7373ff");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['2-3-mi'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/2.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("ミ");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#7373ff");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['2-3-fa'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/2.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("ファ");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#7373ff");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['2-3-fas'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/2.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("ファ#");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#7373ff");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['2-3-so'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/2.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("ソ");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#7373ff");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['2-3-sos'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/2.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("ソ#");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#7373ff");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['2-3-ra'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/2.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("ラ");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#7373ff");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['2-3-ras'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/2.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("ラ#");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#7373ff");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['2-3-si'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/2.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("シ");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#7373ff");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['2-4-do'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/2.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("ド");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#ebcd4b");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['16-kyu'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/16k.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("休み");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#d073ff");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['8-kyu'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/8k.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("休み");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#d073ff");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['4-kyu'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/4k.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("休み");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#d073ff");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['4f-kyu'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/4fk.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("休み");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#d073ff");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};
Blockly.Blocks['2-kyu'] = {
  init: function() {
    this.appendDummyInput()
        .appendField(new Blockly.FieldImage("img/icon/2k.png", 25, 25, { alt: "*", flipRtl: "FALSE" }))
        .appendField("休み");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#d073ff");
 this.setTooltip("");
 this.setHelpUrl("");
  }
};