
import ButtonPlus from "./../Common/Components/ButtonPlus"

const {ccclass, property} = cc._decorator;
@ccclass
export default class RoleCodexPanel_Auto extends cc.Component {
	@property(cc.Node)
	ToggleContainer: cc.Node = null;
	@property(ButtonPlus)
	close: ButtonPlus = null;
 
}