
import ButtonPlus from "./../Common/Components/ButtonPlus"

const {ccclass, property} = cc._decorator;
@ccclass
export default class KingsInfoPanel_Auto extends cc.Component {
	@property(ButtonPlus)
	close: ButtonPlus = null;
	@property(cc.Label)
	myCount: cc.Label = null;
	@property(cc.Label)
	myIncome: cc.Label = null;
	@property(cc.Label)
	myTransfer: cc.Label = null;
 
}