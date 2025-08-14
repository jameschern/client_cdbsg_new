
import ButtonPlus from "./../Common/Components/ButtonPlus"

const { ccclass, property } = cc._decorator;
@ccclass
export default class RankPanel_Auto extends cc.Component {
	@property(cc.Node)
	ToggleNode: cc.Node = null;
	@property(ButtonPlus)
	btn_close: ButtonPlus = null;
	@property(cc.Node)
	title1: cc.Node = null;
	@property(cc.Node)
	title2: cc.Node = null;
	@property(cc.Node)
	title3: cc.Node = null;

}