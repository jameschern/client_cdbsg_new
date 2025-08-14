
import ButtonPlus from "./../Common/Components/ButtonPlus"

const {ccclass, property} = cc._decorator;
@ccclass
export default class RealInfoPanel_Auto extends cc.Component {
	@property(cc.Label)
	title: cc.Label = null;
	@property(ButtonPlus)
	close: ButtonPlus = null;
	@property(cc.Node)
	realInfo: cc.Node = null;
	@property(cc.Label)
	realName: cc.Label = null;
	@property(cc.Label)
	realNumber: cc.Label = null;
	@property(ButtonPlus)
	changeBtn: ButtonPlus = null;
	@property(cc.Node)
	bindReal: cc.Node = null;
	@property(cc.Label)
	tips: cc.Label = null;
	@property(ButtonPlus)
	auth: ButtonPlus = null;
	@property(cc.EditBox)
	bindName: cc.EditBox = null;
	@property(cc.EditBox)
	bindId: cc.EditBox = null;
	@property(cc.Node)
	realNameRewards: cc.Node = null;
	@property(cc.Node)
	changeReal: cc.Node = null;
	@property(ButtonPlus)
	authChange: ButtonPlus = null;
	@property(cc.Label)
	authChangeLabel: cc.Label = null;
	@property(cc.EditBox)
	changeName: cc.EditBox = null;
	@property(cc.EditBox)
	changeId: cc.EditBox = null;
 
}