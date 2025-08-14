
import ButtonPlus from "./../Common/Components/ButtonPlus"

const {ccclass, property} = cc._decorator;
@ccclass
export default class SmithyPanel_Auto extends cc.Component {
	@property(cc.Node)
	needNode: cc.Node = null;
	@property(cc.Sprite)
	needQuality: cc.Sprite = null;
	@property(cc.Sprite)
	needItem: cc.Sprite = null;
	@property(cc.Node)
	needStarNode: cc.Node = null;
	@property(cc.Label)
	needNum: cc.Label = null;
	@property(cc.Node)
	resultNode: cc.Node = null;
	@property(cc.Sprite)
	resultQuality: cc.Sprite = null;
	@property(cc.Sprite)
	resultItem: cc.Sprite = null;
	@property(cc.Node)
	resultStarNode: cc.Node = null;
	@property(ButtonPlus)
	sub: ButtonPlus = null;
	@property(ButtonPlus)
	add: ButtonPlus = null;
	@property(ButtonPlus)
	max: ButtonPlus = null;
	@property(cc.Label)
	num: cc.Label = null;
	@property(cc.Label)
	needCoin: cc.Label = null;
	@property(ButtonPlus)
	craft: ButtonPlus = null;
	@property(ButtonPlus)
	close: ButtonPlus = null;
 
}