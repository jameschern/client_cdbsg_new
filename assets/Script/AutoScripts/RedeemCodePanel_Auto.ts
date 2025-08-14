
import ButtonPlus from "./../Common/Components/ButtonPlus"

const {ccclass, property} = cc._decorator;
@ccclass
export default class RedeemCodePanel_Auto extends cc.Component {
	@property(ButtonPlus)
	close: ButtonPlus = null;
	@property(cc.EditBox)
	code: cc.EditBox = null;
	@property(ButtonPlus)
	sure: ButtonPlus = null;
 
}