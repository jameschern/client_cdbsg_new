
import ButtonPlus from "./../Common/Components/ButtonPlus"

const {ccclass, property} = cc._decorator;
@ccclass
export default class TripArmyPanel_Auto extends cc.Component {
	@property(ButtonPlus)
	close: ButtonPlus = null;
	@property(cc.Label)
	myCoinLabel: cc.Label = null;
	@property(ButtonPlus)
	description: ButtonPlus = null;
	@property(ButtonPlus)
	record: ButtonPlus = null;
	@property(ButtonPlus)
	modeOn: ButtonPlus = null;
	@property(ButtonPlus)
	modeOff: ButtonPlus = null;
	@property(cc.Node)
	modeSelect: cc.Node = null;
	@property(ButtonPlus)
	startGame: ButtonPlus = null;
	@property(cc.Label)
	startGameLabel: cc.Label = null;
	@property(ButtonPlus)
	attackArmy: ButtonPlus = null;
	@property(cc.Node)
	pointNode: cc.Node = null;
	@property(cc.Node)
	curIndex: cc.Node = null;
	@property(cc.Label)
	count: cc.Label = null;
	@property(cc.Node)
	conduct: cc.Node = null;
	@property(cc.Label)
	Ourstrength: cc.Label = null;
	@property(ButtonPlus)
	jg: ButtonPlus = null;
	@property(ButtonPlus)
	qx: ButtonPlus = null;
	@property(ButtonPlus)
	rg: ButtonPlus = null;
	@property(cc.Node)
	resultNode: cc.Node = null;
	@property(cc.Node)
	succNode: cc.Node = null;
	@property(cc.Node)
	failNode: cc.Node = null;
	@property(ButtonPlus)
	end: ButtonPlus = null;
	@property(cc.Node)
	GameplayDescription: cc.Node = null;
	@property(ButtonPlus)
	closeGameplayDescription: ButtonPlus = null;
 
}