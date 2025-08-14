
import ButtonPlus from "./../Common/Components/ButtonPlus"

const {ccclass, property} = cc._decorator;
@ccclass
export default class BonusPanel_Auto extends cc.Component {
	@property(cc.Node)
	sp: cc.Node = null;
	@property(cc.Node)
	content: cc.Node = null;
	@property(cc.Node)
	items: cc.Node = null;
	@property(ButtonPlus)
	buy: ButtonPlus = null;
	@property(cc.Node)
	Purchased: cc.Node = null;
 
}