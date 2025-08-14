
import ButtonPlus from "./../Common/Components/ButtonPlus"

const {ccclass, property} = cc._decorator;
@ccclass
export default class ArenaRewardsPanel_Auto extends cc.Component {
	@property(ButtonPlus)
	close: ButtonPlus = null;
	@property(cc.Node)
	myReward: cc.Node = null;
	@property(cc.Label)
	endTime: cc.Label = null;
 
}