
import ButtonPlus from "./../Common/Components/ButtonPlus"

const {ccclass, property} = cc._decorator;
@ccclass
export default class SocialInfoPanel_Auto extends cc.Component {
	@property(ButtonPlus)
	close: ButtonPlus = null;
	@property(ButtonPlus)
	edit: ButtonPlus = null;
	@property(cc.Label)
	qq: cc.Label = null;
	@property(cc.Label)
	wechat: cc.Label = null;
	@property(cc.Node)
	editNode: cc.Node = null;
	@property(ButtonPlus)
	sure: ButtonPlus = null;
	@property(cc.EditBox)
	editQQ: cc.EditBox = null;
	@property(cc.EditBox)
	editWechat: cc.EditBox = null;
 
}