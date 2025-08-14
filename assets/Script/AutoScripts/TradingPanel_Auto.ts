
import ButtonPlus from "./../Common/Components/ButtonPlus"

const {ccclass, property} = cc._decorator;
@ccclass
export default class TradingPanel_Auto extends cc.Component {
	@property(cc.Sprite)
	myCoinImg: cc.Sprite = null;
	@property(cc.Label)
	myCoinNum: cc.Label = null;
	@property(ButtonPlus)
	close: ButtonPlus = null;
	@property(ButtonPlus)
	mySell: ButtonPlus = null;
	@property(ButtonPlus)
	myRecord: ButtonPlus = null;
	@property(cc.Label)
	selectItemName: cc.Label = null;
	@property(ButtonPlus)
	selectBtn: ButtonPlus = null;
	@property(cc.Node)
	selectNode: cc.Node = null;
	@property(cc.Node)
	buyNode: cc.Node = null;
	@property(ButtonPlus)
	closeBuyNode: ButtonPlus = null;
	@property(cc.Sprite)
	buyItemQuality: cc.Sprite = null;
	@property(ButtonPlus)
	buy: ButtonPlus = null;
	@property(cc.EditBox)
	buyEditBox: cc.EditBox = null;
	@property(ButtonPlus)
	buyAdd: ButtonPlus = null;
	@property(ButtonPlus)
	buySub: ButtonPlus = null;
	@property(cc.Label)
	buyItemNameLabel: cc.Label = null;
	@property(cc.Label)
	buyCoinLabel: cc.Label = null;
	@property(cc.Label)
	priceCoinLabel: cc.Label = null;
 
}