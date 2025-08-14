
import ButtonPlus from "./../Common/Components/ButtonPlus"

const {ccclass, property} = cc._decorator;
@ccclass
export default class SpecialPackPanel_Auto extends cc.Component {
	@property(ButtonPlus)
	close: ButtonPlus = null;
 
}