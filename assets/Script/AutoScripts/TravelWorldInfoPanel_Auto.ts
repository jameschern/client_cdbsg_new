
import ButtonPlus from "./../Common/Components/ButtonPlus"

const {ccclass, property} = cc._decorator;
@ccclass
export default class TravelWorldInfoPanel_Auto extends cc.Component {
	@property(ButtonPlus)
	bag: ButtonPlus = null;
	@property(ButtonPlus)
	close: ButtonPlus = null;
	@property(cc.Node)
	point: cc.Node = null;
	@property(cc.Node)
	role: cc.Node = null;
	@property(ButtonPlus)
	dice: ButtonPlus = null;
	@property(cc.Label)
	diceNumber: cc.Label = null;
	@property(cc.Sprite)
	diceAnim: cc.Sprite = null;
	@property(ButtonPlus)
	travel: ButtonPlus = null;
	@property(cc.Node)
	travelInfo: cc.Node = null;
	@property(cc.ProgressBar)
	staminaProgress: cc.ProgressBar = null;
	@property(cc.Label)
	stamine: cc.Label = null;
	@property(cc.ProgressBar)
	timeProgress: cc.ProgressBar = null;
	@property(cc.Node)
	progressSp: cc.Node = null;
	@property(cc.Label)
	time: cc.Label = null;
	@property(ButtonPlus)
	feeding: ButtonPlus = null;
 
}