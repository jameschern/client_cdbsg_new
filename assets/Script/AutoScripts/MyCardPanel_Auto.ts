
import ButtonPlus from "./../Common/Components/ButtonPlus"

const {ccclass, property} = cc._decorator;
@ccclass
export default class MyCardPanel_Auto extends cc.Component {
	@property(ButtonPlus)
	close: ButtonPlus = null;
	@property(cc.Node)
	searchNode: cc.Node = null;
	@property(cc.EditBox)
	searchId: cc.EditBox = null;
	@property(ButtonPlus)
	search: ButtonPlus = null;
	@property(cc.Node)
	toggleContainer: cc.Node = null;
	@property(cc.Node)
	emptyData: cc.Node = null;
 
}