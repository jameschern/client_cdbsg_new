
import ButtonPlus from "./../Common/Components/ButtonPlus"

const {ccclass, property} = cc._decorator;
@ccclass
export default class NoticePanel_Auto extends cc.Component {
	@property(cc.Label)
	notice: cc.Label = null;
	@property(ButtonPlus)
	close: ButtonPlus = null;
 
}