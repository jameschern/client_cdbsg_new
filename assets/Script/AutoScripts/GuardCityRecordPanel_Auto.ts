
import ButtonPlus from "./../Common/Components/ButtonPlus"

const {ccclass, property} = cc._decorator;
@ccclass
export default class GuardCityRecordPanel_Auto extends cc.Component {
	@property(cc.Node)
	Layout: cc.Node = null;
	@property(ButtonPlus)
	close: ButtonPlus = null;
 
}