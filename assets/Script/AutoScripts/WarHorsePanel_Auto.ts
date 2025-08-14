
import ButtonPlus from "./../Common/Components/ButtonPlus"

const {ccclass, property} = cc._decorator;
@ccclass
export default class WarHorsePanel_Auto extends cc.Component {
	@property(ButtonPlus)
	close: ButtonPlus = null;
	@property(ButtonPlus)
	description: ButtonPlus = null;
	@property(cc.Node)
	GameplayDescription: cc.Node = null;
	@property(ButtonPlus)
	closeGameplayDescription: ButtonPlus = null;
 
}