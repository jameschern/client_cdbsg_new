
import ButtonPlus from "./../Common/Components/ButtonPlus"

const {ccclass, property} = cc._decorator;
@ccclass
export default class FriendInfoPanel_Auto extends cc.Component {
	@property(ButtonPlus)
	close: ButtonPlus = null;
	@property(cc.Sprite)
	headImg: cc.Sprite = null;
	@property(cc.Label)
	account: cc.Label = null;
	@property(cc.Label)
	playerName: cc.Label = null;
	@property(cc.Label)
	allFriend: cc.Label = null;
	@property(cc.Label)
	parentId: cc.Label = null;
	@property(cc.Label)
	registTime: cc.Label = null;
	@property(cc.Label)
	loginTime: cc.Label = null;
	@property(cc.Node)
	month: cc.Node = null;
	@property(cc.Node)
	week: cc.Node = null;
	@property(cc.Label)
	labelQQ: cc.Label = null;
	@property(cc.Label)
	labelWechat: cc.Label = null;
	@property(cc.Label)
	friendshipDay: cc.Label = null;
	@property(cc.Label)
	friendshipAll: cc.Label = null;
	@property(cc.Label)
	earningsDay: cc.Label = null;
	@property(cc.Label)
	earningsAll: cc.Label = null;
	@property(cc.Label)
	playDay: cc.Label = null;
	@property(cc.Label)
	playAll: cc.Label = null;
	@property(cc.Label)
	isCash: cc.Label = null;
 
}