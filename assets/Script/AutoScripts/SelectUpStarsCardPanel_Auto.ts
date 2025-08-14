
import ButtonPlus from "./../Common/Components/ButtonPlus"

const {ccclass, property} = cc._decorator;
@ccclass
export default class SelectUpStarsCardPanel_Auto extends cc.Component {
	@property(ButtonPlus)
	close: ButtonPlus = null;
	@property(ButtonPlus)
	select: ButtonPlus = null;
	@property(cc.Label)
	tips: cc.Label = null;
 
}