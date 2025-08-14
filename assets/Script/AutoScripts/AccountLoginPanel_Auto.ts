
import ButtonPlus from "./../Common/Components/ButtonPlus"

const {ccclass, property} = cc._decorator;
@ccclass
export default class AccountLoginPanel_Auto extends cc.Component {
	@property(ButtonPlus)
	CloseBtn: ButtonPlus = null;
	@property(ButtonPlus)
	SureBtn: ButtonPlus = null;
	@property(cc.EditBox)
	EDPW: cc.EditBox = null;
	@property(cc.EditBox)
	EDID: cc.EditBox = null;
 
}