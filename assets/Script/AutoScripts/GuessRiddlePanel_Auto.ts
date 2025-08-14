
import ButtonPlus from "./../Common/Components/ButtonPlus"

const {ccclass, property} = cc._decorator;
@ccclass
export default class GuessRiddlePanel_Auto extends cc.Component {
	@property(ButtonPlus)
	close: ButtonPlus = null;
	@property(ButtonPlus)
	receive: ButtonPlus = null;
	@property(cc.Label)
	tips: cc.Label = null;
	@property(cc.EditBox)
	editBox: cc.EditBox = null;
 
}