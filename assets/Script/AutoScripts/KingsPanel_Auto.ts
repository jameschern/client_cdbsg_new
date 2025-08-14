
import ButtonPlus from "./../Common/Components/ButtonPlus"

const {ccclass, property} = cc._decorator;
@ccclass
export default class KingsPanel_Auto extends cc.Component {
	@property(ButtonPlus)
	close: ButtonPlus = null;
	@property(ButtonPlus)
	groupInfo: ButtonPlus = null;
	@property(ButtonPlus)
	personInfo: ButtonPlus = null;
	@property(ButtonPlus)
	addPlayer: ButtonPlus = null;
 
}