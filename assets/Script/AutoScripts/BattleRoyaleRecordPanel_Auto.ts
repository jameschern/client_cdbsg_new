
import ButtonPlus from "./../Common/Components/ButtonPlus"

const { ccclass, property } = cc._decorator;
@ccclass
export default class BattleRoyaleRecordPanel_Auto extends cc.Component {
	@property(cc.Node)
	Layout100: cc.Node = null;
	@property(cc.Node)
	Layout10: cc.Node = null;
	@property(cc.Node)
	offsetNode:cc.Node = null
	@property(cc.Label)
	lbTotalProp1:cc.Label = null
	@property(cc.Label)
	lbTotalProp2:cc.Label = null
	@property(cc.Label)
	lbTotalGetProp:cc.Label = null
	@property(ButtonPlus)
	close: ButtonPlus = null;

}