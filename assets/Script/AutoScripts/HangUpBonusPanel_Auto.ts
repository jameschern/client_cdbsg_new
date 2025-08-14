
import ButtonPlus from "./../Common/Components/ButtonPlus"

const {ccclass, property} = cc._decorator;
@ccclass
export default class HangUpBonusPanel_Auto extends cc.Component {
	@property(ButtonPlus)
	close: ButtonPlus = null;
	@property(cc.Label)
	hangupTime: cc.Label = null;
	@property(cc.Label)
	goldNum: cc.Label = null;
	@property(cc.Label)
	expNum: cc.Label = null;
	@property(cc.Label)
	roleexpNum: cc.Label = null;
	@property(ButtonPlus)
	receive: ButtonPlus = null;
	@property(cc.Label)
	receiveLabel: cc.Label = null;
 
}