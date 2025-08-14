
import ButtonPlus from "./../Common/Components/ButtonPlus"

const {ccclass, property} = cc._decorator;
@ccclass
export default class PlayerInfoPanel_Auto extends cc.Component {
	@property(ButtonPlus)
	close: ButtonPlus = null;
	@property(ButtonPlus)
	set: ButtonPlus = null;
	@property(ButtonPlus)
	changeNameBtn: ButtonPlus = null;
	@property(ButtonPlus)
	copyUserNo: ButtonPlus = null;
	@property(ButtonPlus)
	share: ButtonPlus = null;
	@property(ButtonPlus)
	cj: ButtonPlus = null;
	@property(cc.Label)
	nbLabel: cc.Label = null;
	@property(ButtonPlus)
	hb: ButtonPlus = null;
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
	@property(cc.Label)
	labelFriendDay: cc.Label = null;
	@property(cc.Label)
	labelFriendAll: cc.Label = null;
	@property(cc.Label)
	labelIncomeDay: cc.Label = null;
	@property(cc.Label)
	labelIncomeAll: cc.Label = null;
	@property(ButtonPlus)
	applyChannel: ButtonPlus = null;
	@property(ButtonPlus)
	buyNumber: ButtonPlus = null;
	@property(ButtonPlus)
	editCards: ButtonPlus = null;
	@property(cc.Node)
	editCardsList: cc.Node = null;
 
}