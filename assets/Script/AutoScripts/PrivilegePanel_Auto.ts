
import ButtonPlus from "./../Common/Components/ButtonPlus"

const {ccclass, property} = cc._decorator;
@ccclass
export default class PrivilegePanel_Auto extends cc.Component {
	@property(cc.Node)
	sp: cc.Node = null;
	@property(cc.Node)
	content: cc.Node = null;
	@property(ButtonPlus)
	buy: ButtonPlus = null;
 
}