
import ButtonPlus from "./../Common/Components/ButtonPlus"

const {ccclass, property} = cc._decorator;
@ccclass
export default class SharePanel_Auto extends cc.Component {
	@property(cc.Node)
	contentNode: cc.Node = null;
	@property(cc.Label)
	NameLab1: cc.Label = null;
	@property(cc.Node)
	QR1: cc.Node = null;
	@property(ButtonPlus)
	WechatBtn: ButtonPlus = null;
	@property(ButtonPlus)
	PengYouQuanBtn: ButtonPlus = null;
	@property(ButtonPlus)
	PhotoBtn: ButtonPlus = null;
	@property(ButtonPlus)
	CloseBtn: ButtonPlus = null;
	@property(ButtonPlus)
	shareBtn: ButtonPlus = null;
 
}