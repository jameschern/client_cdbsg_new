
import ButtonPlus from "./../Common/Components/ButtonPlus"

const {ccclass, property} = cc._decorator;
@ccclass
export default class MailInfoPanel_Auto extends cc.Component {
	@property(ButtonPlus)
	close: ButtonPlus = null;
	@property(cc.Label)
	mailTitle: cc.Label = null;
	@property(cc.Label)
	mailContent: cc.Label = null;
	@property(ButtonPlus)
	receive: ButtonPlus = null;
	@property(cc.Label)
	receiveLab: cc.Label = null;
 
}