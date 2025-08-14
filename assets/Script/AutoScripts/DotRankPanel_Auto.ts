
import ButtonPlus from "./../Common/Components/ButtonPlus"

const {ccclass, property} = cc._decorator;
@ccclass
export default class DotRankPanel_Auto extends cc.Component {
	@property(ButtonPlus)
	close: ButtonPlus = null;
	@property(cc.Node)
	MyMsg: cc.Node = null;
	@property(ButtonPlus)
	select: ButtonPlus = null;
	@property(cc.Label)
	periods: cc.Label = null;
	@property(cc.Node)
	selectNode: cc.Node = null;
 
}