
import ButtonPlus from "./../Common/Components/ButtonPlus"

const {ccclass, property} = cc._decorator;
@ccclass
export default class RandomEventPanel_Auto extends cc.Component {
	@property(cc.Label)
	context: cc.Label = null;
	@property(cc.Node)
	rewardNode: cc.Node = null;
	@property(ButtonPlus)
	close: ButtonPlus = null;
 
}