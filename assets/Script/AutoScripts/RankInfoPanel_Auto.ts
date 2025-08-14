
import ButtonPlus from "./../Common/Components/ButtonPlus"

const {ccclass, property} = cc._decorator;
@ccclass
export default class RankInfoPanel_Auto extends cc.Component {
	@property(ButtonPlus)
	close: ButtonPlus = null;
	@property(cc.Sprite)
	headImg: cc.Sprite = null;
	@property(cc.Label)
	account: cc.Label = null;
	@property(cc.Label)
	playerName: cc.Label = null;
	@property(cc.Label)
	registTime: cc.Label = null;
	@property(cc.Label)
	loginTime: cc.Label = null;
	@property(cc.Label)
	labelQQ: cc.Label = null;
	@property(cc.Label)
	labelWechat: cc.Label = null;
	@property(cc.Node)
	month: cc.Node = null;
	@property(cc.Node)
	week: cc.Node = null;
	@property(ButtonPlus)
	copyUserNo: ButtonPlus = null;
 
}