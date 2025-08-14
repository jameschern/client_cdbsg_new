
import ButtonPlus from "./../Common/Components/ButtonPlus"

const {ccclass, property} = cc._decorator;
@ccclass
export default class QuickHangUpBonusPanel_Auto extends cc.Component {
	@property(ButtonPlus)
	close: ButtonPlus = null;
	@property(ButtonPlus)
	receive: ButtonPlus = null;
	@property(cc.Label)
	receiveLab: cc.Label = null;
	@property(cc.Label)
	num: cc.Label = null;
	@property(cc.Label)
	refreshTime: cc.Label = null;
 
}