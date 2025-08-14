
import ButtonPlus from "./../Common/Components/ButtonPlus"

const {ccclass, property} = cc._decorator;
@ccclass
export default class JadeInfoPanel_Auto extends cc.Component {
	@property(cc.Node)
	jadeInfo: cc.Node = null;
	@property(cc.Sprite)
	jadeSprite: cc.Sprite = null;
	@property(cc.Label)
	lvLabel: cc.Label = null;
	@property(ButtonPlus)
	gatherBtn: ButtonPlus = null;
	@property(ButtonPlus)
	lvUpBtn: ButtonPlus = null;
	@property(ButtonPlus)
	jadeActive: ButtonPlus = null;
	@property(cc.Label)
	activeNeedCoin: cc.Label = null;
	@property(cc.Sprite)
	needItemImg: cc.Sprite = null;
	@property(cc.Label)
	activeNeedItem: cc.Label = null;
	@property(ButtonPlus)
	mineBtn: ButtonPlus = null;
	@property(cc.Node)
	jadeTime: cc.Node = null;
	@property(cc.Sprite)
	hoe: cc.Sprite = null;
	@property(cc.Node)
	miningTime: cc.Node = null;
	@property(cc.Label)
	tips: cc.Label = null;
	@property(ButtonPlus)
	close: ButtonPlus = null;
 
}