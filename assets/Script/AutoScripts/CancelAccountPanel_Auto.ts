
import ButtonPlus from "./../Common/Components/ButtonPlus"

const {ccclass, property} = cc._decorator;
@ccclass
export default class CancelAccountPanel_Auto extends cc.Component {
	@property(cc.EditBox)
	code: cc.EditBox = null;
	@property(ButtonPlus)
	sure: ButtonPlus = null;
	@property(ButtonPlus)
	close: ButtonPlus = null;
 
}