
import ButtonPlus from "./../Common/Components/ButtonPlus"

const {ccclass, property} = cc._decorator;
@ccclass
export default class SelectSellItemPanel_Auto extends cc.Component {
	@property(ButtonPlus)
	close: ButtonPlus = null;
	@property(cc.Node)
	itemNode: cc.Node = null;
	@property(cc.Label)
	itemName: cc.Label = null;
	@property(ButtonPlus)
	itemQuality: ButtonPlus = null;
	@property(cc.Label)
	itemCount: cc.Label = null;
	@property(cc.EditBox)
	sellPrice: cc.EditBox = null;
	@property(cc.EditBox)
	sellNum: cc.EditBox = null;
	@property(ButtonPlus)
	sellNumAdd: ButtonPlus = null;
	@property(ButtonPlus)
	sellNumSub: ButtonPlus = null;
	@property(ButtonPlus)
	sell: ButtonPlus = null;
	@property(cc.Node)
	selectItemNode: cc.Node = null;
 
}