
import ButtonPlus from "./../Common/Components/ButtonPlus"

const {ccclass, property} = cc._decorator;
@ccclass
export default class CombatReadyPanel_Auto extends cc.Component {
	@property(cc.Sprite)
	combatBg: cc.Sprite = null;
	@property(cc.Label)
	myName: cc.Label = null;
	@property(cc.Label)
	targetName: cc.Label = null;
	@property(cc.Node)
	NodePower: cc.Node = null;
	@property(cc.Label)
	myPowerLabel: cc.Label = null;
	@property(cc.Label)
	targetPowerLabel: cc.Label = null;
	@property(cc.Node)
	NodeRound: cc.Node = null;
	@property(cc.Label)
	roundNum: cc.Label = null;
	@property(cc.Node)
	NodeBtns: cc.Node = null;
	@property(ButtonPlus)
	accelerate: ButtonPlus = null;
	@property(ButtonPlus)
	skip: ButtonPlus = null;
	@property(cc.Node)
	NodeReady: cc.Node = null;
	@property(cc.Node)
	readyRolesNode: cc.Node = null;
	@property(ButtonPlus)
	downArray: ButtonPlus = null;
	@property(ButtonPlus)
	close: ButtonPlus = null;
	@property(ButtonPlus)
	fight: ButtonPlus = null;
	@property(cc.Node)
	NodeFight: cc.Node = null;
	@property(cc.Node)
	fightRolesNode: cc.Node = null;
 
}