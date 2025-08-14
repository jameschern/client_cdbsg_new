
import ButtonPlus from "./../Common/Components/ButtonPlus"

const {ccclass, property} = cc._decorator;
@ccclass
export default class BagPanel_Auto extends cc.Component {
	@property(ButtonPlus)
	btn_close: ButtonPlus = null;
	@property(cc.Toggle)
    toggle1: cc.Toggle = null;
    @property(cc.Toggle)
    toggle2: cc.Toggle = null;
    @property(cc.Toggle)
    toggle3: cc.Toggle = null;
	@property(cc.Node)
    bag_content: cc.Node = null;
	@property(cc.Node)
    bag_item: cc.Node = null;
    @property(cc.Label)
    item_name: cc.Label = null;
    @property(cc.Label)
    item_desc: cc.Label = null;
    @property(ButtonPlus)
    btn_sel: ButtonPlus = null;
}