
import ButtonPlus from "./../Common/Components/ButtonPlus"

const {ccclass, property} = cc._decorator;
@ccclass
export default class SummonResultPanel_Auto extends cc.Component {
	@property(cc.Node)
	ResultNodeTen: cc.Node = null;
	@property(cc.Node)
	ResultNodeOne: cc.Node = null;
	@property(ButtonPlus)
	sure: ButtonPlus = null;
	@property(cc.Node)
	animNode: cc.Node = null;
 
}