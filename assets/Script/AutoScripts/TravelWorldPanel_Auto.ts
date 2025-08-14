
import ButtonPlus from "./../Common/Components/ButtonPlus"

const {ccclass, property} = cc._decorator;
@ccclass
export default class TravelWorldPanel_Auto extends cc.Component {
	@property(ButtonPlus)
	close: ButtonPlus = null;
	@property(ButtonPlus)
	point1: ButtonPlus = null;
	@property(ButtonPlus)
	point3: ButtonPlus = null;
	@property(ButtonPlus)
	point2: ButtonPlus = null;
	@property(ButtonPlus)
	point4: ButtonPlus = null;
	@property(ButtonPlus)
	description: ButtonPlus = null;
	@property(cc.Node)
	GameplayDescription: cc.Node = null;
	@property(ButtonPlus)
	closeGameplayDescription: ButtonPlus = null;
 
}