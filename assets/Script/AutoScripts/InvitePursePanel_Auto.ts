
import ButtonPlus from "./../Common/Components/ButtonPlus"

const {ccclass, property} = cc._decorator;
@ccclass
export default class InvitePursePanel_Auto extends cc.Component {
	@property(cc.Label)
	time: cc.Label = null;
	@property(ButtonPlus)
	close: ButtonPlus = null;
 
}