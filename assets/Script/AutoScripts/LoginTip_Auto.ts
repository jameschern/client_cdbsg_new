
import ButtonPlus from "./../Common/Components/ButtonPlus"

const {ccclass, property} = cc._decorator;
@ccclass
export default class LoginTip_Auto extends cc.Component {
	@property(ButtonPlus)
	BtnXieYi: ButtonPlus = null;
	@property(ButtonPlus)
	BtnZhengCe: ButtonPlus = null;
	@property(ButtonPlus)
	BtnSure: ButtonPlus = null;
	@property(ButtonPlus)
	BtnClose: ButtonPlus = null;
 
}