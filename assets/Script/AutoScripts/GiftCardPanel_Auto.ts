
import ButtonPlus from "./../Common/Components/ButtonPlus"

const {ccclass, property} = cc._decorator;
@ccclass
export default class GiftCardPanel_Auto extends cc.Component {
	@property(ButtonPlus)
	close: ButtonPlus = null;
	@property(cc.Node)
	cardNode: cc.Node = null;
	@property(cc.Node)
	giftNode: cc.Node = null;
	@property(cc.Sprite)
	cardClose: cc.Sprite = null;
	@property(cc.Sprite)
	cardOpen: cc.Sprite = null;
	@property(cc.Node)
	context: cc.Node = null;
	@property(cc.Node)
	targetHead: cc.Node = null;
	@property(cc.Sprite)
	targetHeadImg: cc.Sprite = null;
	@property(cc.Label)
	targetName: cc.Label = null;
	@property(cc.Node)
	isPopUp: cc.Node = null;
	@property(cc.Sprite)
	text: cc.Sprite = null;
	@property(cc.Sprite)
	item: cc.Sprite = null;
	@property(cc.Label)
	itemNum: cc.Label = null;
	@property(cc.Sprite)
	myHeadImg: cc.Sprite = null;
	@property(cc.Label)
	myName: cc.Label = null;
	@property(ButtonPlus)
	edit: ButtonPlus = null;
	@property(cc.Node)
	editNode: cc.Node = null;
	@property(cc.EditBox)
	targetId: cc.EditBox = null;
	@property(cc.EditBox)
	itemCount: cc.EditBox = null;
	@property(ButtonPlus)
	search: ButtonPlus = null;
	@property(ButtonPlus)
	sureCount: ButtonPlus = null;
	@property(ButtonPlus)
	btnGift: ButtonPlus = null;
	@property(cc.Label)
	btnGiftLabel: cc.Label = null;
	@property(ButtonPlus)
	closeGiftNode: ButtonPlus = null;
 
}