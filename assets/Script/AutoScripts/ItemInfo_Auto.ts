
import ButtonPlus from "./../Common/Components/ButtonPlus"

const {ccclass, property} = cc._decorator;
@ccclass
export default class ItemInfo_Auto extends cc.Component {
	@property(cc.Node)
	itemInfoNode: cc.Node = null;
	@property(ButtonPlus)
	close1: ButtonPlus = null;
	@property(ButtonPlus)
	AllUse: ButtonPlus = null;
	@property(ButtonPlus)
	Buy2: ButtonPlus = null;
	@property(cc.Node)
	selectNumNode: cc.Node = null;
	@property(cc.EditBox)
	selectEdit: cc.EditBox = null;
	@property(ButtonPlus)
	add: ButtonPlus = null;
	@property(ButtonPlus)
	sub: ButtonPlus = null;
	@property(ButtonPlus)
	max: ButtonPlus = null;
	@property(cc.Node)
	equipInfoNode: cc.Node = null;
	@property(ButtonPlus)
	close2: ButtonPlus = null;
	@property(ButtonPlus)
	BtnOn: ButtonPlus = null;
	@property(ButtonPlus)
	BtnOff: ButtonPlus = null;
	@property(ButtonPlus)
	Buy1: ButtonPlus = null;
 
}