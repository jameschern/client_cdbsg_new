
import ButtonPlus from "./../Common/Components/ButtonPlus"

const {ccclass, property} = cc._decorator;
@ccclass
export default class ShopPanel_Auto extends cc.Component {
	@property(cc.Node)
	DialogueNode: cc.Node = null;
	@property(cc.Label)
	DialogueLab: cc.Label = null;
	@property(cc.Sprite)
	shopImg: cc.Sprite = null;
	@property(cc.Label)
	refreshTime: cc.Label = null;
	@property(ButtonPlus)
	RefreshBtn: ButtonPlus = null;
	@property(cc.Sprite)
	myCoinImg: cc.Sprite = null;
	@property(cc.Label)
	myCoinNum: cc.Label = null;
	@property(cc.Node)
	shopType: cc.Node = null;
	@property(ButtonPlus)
	close: ButtonPlus = null;
	@property(cc.Node)
	refreshTipsNode: cc.Node = null;
	@property(cc.Label)
	refreshCoin: cc.Label = null;
	@property(ButtonPlus)
	closeRefreshTip: ButtonPlus = null;
	@property(ButtonPlus)
	sureRefresh: ButtonPlus = null;
	@property(cc.Label)
	curCoinNum: cc.Label = null;
 
}