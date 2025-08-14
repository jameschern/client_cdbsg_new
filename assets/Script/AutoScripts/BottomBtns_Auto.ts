
import ButtonPlus from "./../Common/Components/ButtonPlus"

const {ccclass, property} = cc._decorator;
@ccclass
export default class BottomBtns_Auto extends cc.Component {
	@property(ButtonPlus)
	btn1: ButtonPlus = null;
	@property(ButtonPlus)
	btn2: ButtonPlus = null;
	@property(ButtonPlus)
	btn3: ButtonPlus = null;
	@property(ButtonPlus)
	btn4: ButtonPlus = null;
	@property(ButtonPlus)
	btn5: ButtonPlus = null;
	// @property(ButtonPlus)
	// btn6: ButtonPlus = null;
	// @property(ButtonPlus)
	// btn7: ButtonPlus = null;
	@property(cc.Node)
	Info: cc.Node = null;
	@property(cc.Node)
	Head: cc.Node = null;
	@property(cc.Sprite)
	HeadImg: cc.Sprite = null;
	@property(cc.Label)
	lingShiNum: cc.Label = null;//CoinNum
	@property(cc.Label)
	xianShiNum: cc.Label = null;//GoldNum
	@property(cc.Label)
	shenShiNum: cc.Label = null;//DiamondNum
	@property(cc.Label)
	player_id: cc.Label = null;
	@property(cc.Label)
	player_name: cc.Label = null;
	@property(cc.Node)
	player_nName: cc.Node = null;
	@property(cc.Node)
	player_nId: cc.Node = null;
	@property(ButtonPlus)
	btn_vip: ButtonPlus = null;
	@property(cc.Label)
	lab_vip: cc.Label = null;
	@property(cc.ProgressBar)
	exp: cc.ProgressBar = null;
	@property(cc.Label)
	userLv: cc.Label = null;
	@property(ButtonPlus)
	btn_add: ButtonPlus = null;
	@property(ButtonPlus)
	btn_convert: ButtonPlus = null;
	@property(ButtonPlus)
	btn_give: ButtonPlus = null;
	@property(cc.Node)
	btn_texts: cc.Node[] = [];
	@property(cc.Node)
    fly: cc.Node = null;

}