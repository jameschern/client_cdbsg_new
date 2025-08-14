
import ButtonPlus from "./../Common/Components/ButtonPlus"

const {ccclass, property} = cc._decorator;
@ccclass
export default class RolePanel_Auto extends cc.Component {
	@property(cc.Node)
	ToggleContainer: cc.Node = null;
	@property(ButtonPlus)
	splitCard: ButtonPlus = null;
	@property(ButtonPlus)
	tj: ButtonPlus = null;
	@property(cc.Label)
	cardMaxCount: cc.Label = null;
	@property(ButtonPlus)
	Close: ButtonPlus = null;
 
}