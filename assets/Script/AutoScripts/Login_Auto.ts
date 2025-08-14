
import ButtonPlus from "./../Common/Components/ButtonPlus"

const {ccclass, property} = cc._decorator;
@ccclass
export default class Login_Auto extends cc.Component {
	@property(cc.Node)
	updateNode: cc.Node = null;
	@property(cc.Node)
	loginBtns: cc.Node = null;
	@property(ButtonPlus)
	BtnCheck: ButtonPlus = null;
	@property(ButtonPlus)
	BtnAliPay: ButtonPlus = null;
	@property(ButtonPlus)
	BtnWechat: ButtonPlus = null;
	@property(cc.Toggle)
	UserAgarn: cc.Toggle = null;
	@property(ButtonPlus)
	BtnErTong: ButtonPlus = null;
	@property(ButtonPlus)
	BtnXieYi: ButtonPlus = null;
	@property(ButtonPlus)
	BtnZhengCe: ButtonPlus = null;
	@property(ButtonPlus)
	noticeBtn: ButtonPlus = null;
	@property(ButtonPlus)
	testBtn: ButtonPlus = null;
}