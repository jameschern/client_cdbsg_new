
import ButtonPlus from "./../Common/Components/ButtonPlus"

const {ccclass, property} = cc._decorator;
@ccclass
export default class MiningJadePanel_Auto extends cc.Component {
	@property(cc.Node)
	selectHoe: cc.Node = null;
	@property(cc.Node)
	mineTimeTips: cc.Node = null;
	@property(ButtonPlus)
	mine: ButtonPlus = null;
	@property(cc.Sprite)
	Hoe: cc.Sprite = null;
	@property(ButtonPlus)
	addHoeNum: ButtonPlus = null;
	@property(ButtonPlus)
	subHoeNum: ButtonPlus = null;
	@property(cc.Label)
	hoeNumber: cc.Label = null;
	@property(ButtonPlus)
	close: ButtonPlus = null;
 
}