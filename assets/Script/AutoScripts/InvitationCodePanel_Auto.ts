
import ButtonPlus from "./../Common/Components/ButtonPlus"

const {ccclass, property} = cc._decorator;
@ccclass
export default class InvitationCodePanel_Auto extends cc.Component {
	@property(cc.Label)
	title: cc.Label = null;
	@property(ButtonPlus)
	close: ButtonPlus = null;
	@property(cc.Node)
	parentInfo: cc.Node = null;
	@property(cc.Sprite)
	headImg: cc.Sprite = null;
	@property(cc.Label)
	account: cc.Label = null;
	@property(cc.Label)
	playerName: cc.Label = null;
	@property(cc.Label)
	playerLv: cc.Label = null;
	@property(cc.Label)
	playerGuild: cc.Label = null;
	@property(cc.Label)
	playerPower: cc.Label = null;
	@property(cc.Label)
	playerPoint: cc.Label = null;
	@property(cc.Label)
	labelQQ: cc.Label = null;
	@property(cc.Label)
	labelWechat: cc.Label = null;
	@property(cc.Node)
	invitationCode: cc.Node = null;
	@property(cc.EditBox)
	code: cc.EditBox = null;
	@property(ButtonPlus)
	sure: ButtonPlus = null;
 
}