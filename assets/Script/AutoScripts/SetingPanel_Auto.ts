
import ButtonPlus from "./../Common/Components/ButtonPlus"

const {ccclass, property} = cc._decorator;
@ccclass
export default class SetingPanel_Auto extends cc.Component {
	@property(ButtonPlus)
	close: ButtonPlus = null;
	@property(ButtonPlus)
	userArgeement: ButtonPlus = null;
	@property(ButtonPlus)
	privacyPolicy: ButtonPlus = null;
	@property(ButtonPlus)
	myCard: ButtonPlus = null;
	@property(ButtonPlus)
	redeemCode: ButtonPlus = null;
	@property(ButtonPlus)
	invitationCode: ButtonPlus = null;
	@property(ButtonPlus)
	socialInfo: ButtonPlus = null;
	@property(ButtonPlus)
	realName: ButtonPlus = null;
	@property(ButtonPlus)
	cancelAccount: ButtonPlus = null;
	@property(cc.Toggle)
	music: cc.Toggle = null;
	@property(cc.Toggle)
	audio: cc.Toggle = null;
	@property(ButtonPlus)
	quitGame: ButtonPlus = null;
 
}