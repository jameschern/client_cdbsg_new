
import ButtonPlus from "./../Common/Components/ButtonPlus"

const {ccclass, property} = cc._decorator;
@ccclass
export default class KingsAddMemberPanel_Auto extends cc.Component {
	@property(ButtonPlus)
	close: ButtonPlus = null;
	@property(cc.EditBox)
	searchId: cc.EditBox = null;
	@property(ButtonPlus)
	btnSearch: ButtonPlus = null;
	@property(cc.Node)
	searchInfo: cc.Node = null;
	@property(cc.Sprite)
	headImg: cc.Sprite = null;
	@property(cc.Sprite)
	headKuang: cc.Sprite = null;
	@property(cc.Label)
	searchInfoName: cc.Label = null;
	@property(cc.Label)
	searchInfoId: cc.Label = null;
	@property(ButtonPlus)
	sureAdd: ButtonPlus = null;
 
}