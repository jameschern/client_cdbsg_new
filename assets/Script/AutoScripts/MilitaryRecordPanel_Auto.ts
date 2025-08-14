
import ButtonPlus from "./../Common/Components/ButtonPlus"

const {ccclass, property} = cc._decorator;
@ccclass
export default class MilitaryRecordPanel_Auto extends cc.Component {
	@property(ButtonPlus)
	close: ButtonPlus = null;
	@property(cc.Node)
	historyNode: cc.Node = null;
 
}