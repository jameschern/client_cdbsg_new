
import ButtonPlus from "./../Common/Components/ButtonPlus"

const {ccclass, property} = cc._decorator;
@ccclass
export default class PrivilegeCardPanel_Auto extends cc.Component {
	@property(cc.Node)
	monthInfo: cc.Node = null;
	@property(ButtonPlus)
	buyMonth: ButtonPlus = null;
	@property(cc.Node)
	weekInfo: cc.Node = null;
	@property(ButtonPlus)
	buyWeek: ButtonPlus = null;
	@property(ButtonPlus)
	close: ButtonPlus = null;
 
}