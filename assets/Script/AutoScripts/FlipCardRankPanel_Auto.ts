
import ButtonPlus from "./../Common/Components/ButtonPlus"

const {ccclass, property} = cc._decorator;
@ccclass
export default class FlipCardRankPanel_Auto extends cc.Component {
	@property(ButtonPlus)
	close: ButtonPlus = null;
	@property(cc.Node)
	myRankNode: cc.Node = null;
	@property(cc.ProgressBar)
	progressBar: cc.ProgressBar = null;
	@property(cc.Label)
	progressLabel: cc.Label = null;
	@property(ButtonPlus)
	reward: ButtonPlus = null;
 
}