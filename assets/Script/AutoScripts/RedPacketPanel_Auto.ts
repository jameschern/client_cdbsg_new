
import ButtonPlus from "./../Common/Components/ButtonPlus"

const {ccclass, property} = cc._decorator;
@ccclass
export default class RedPacketPanel_Auto extends cc.Component {
	@property(ButtonPlus)
	close: ButtonPlus = null;
	@property(cc.Node)
	node1: cc.Node = null;
	@property(cc.Node)
	node2: cc.Node = null;
	@property(cc.Label)
	myCoin: cc.Label = null;
	@property(ButtonPlus)
	record: ButtonPlus = null;
 
}