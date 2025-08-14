
import ButtonPlus from "./../Common/Components/ButtonPlus"

const { ccclass, property } = cc._decorator;
@ccclass
export default class ClockInRankPanel_Auto extends cc.Component {
	@property(ButtonPlus)
	btn_close: ButtonPlus = null;
	@property(cc.Node)
	my: cc.Node = null;
	@property(cc.Sprite)
	myhead: cc.Sprite = null;
	@property(cc.Label)
	lb_my_rank: cc.Label = null
	@property(cc.Label)
	lb_my_nick: cc.Label = null
	@property(cc.Label)
	lb_my_pay: cc.Label = null
	@property(cc.Label)
	lb_my_get: cc.Label = null
}