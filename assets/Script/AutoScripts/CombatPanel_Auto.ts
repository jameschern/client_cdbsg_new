
import ButtonPlus from "./../Common/Components/ButtonPlus"

const {ccclass, property} = cc._decorator;
@ccclass
export default class CombatPanel_Auto extends cc.Component {
	@property(cc.Sprite)
	bg: cc.Sprite = null;
	@property(cc.Label)
	redPowerLabel: cc.Label = null;
	@property(cc.Label)
	bluePowerLabel: cc.Label = null;
	@property(cc.Label)
	myNameLabel: cc.Label = null;
	@property(cc.Label)
	targetNameLabel: cc.Label = null;
	@property(cc.Node)
	round: cc.Node = null;
	@property(cc.Label)
	roundNum: cc.Label = null;
	@property(cc.Node)
	btnsNode: cc.Node = null;
	@property(ButtonPlus)
	accelerate: ButtonPlus = null;
	@property(ButtonPlus)
	skip: ButtonPlus = null;
	@property(cc.Sprite)
	myHead: cc.Sprite = null;
	@property(cc.Sprite)
	tarHead: cc.Sprite = null;
	@property(cc.Node)
	ReadyNode: cc.Node = null;
	@property(cc.Node)
	readyRolesNode: cc.Node = null;
	@property(ButtonPlus)
	downArray: ButtonPlus = null;
	@property(ButtonPlus)
	close: ButtonPlus = null;
	@property(ButtonPlus)
	fight: ButtonPlus = null;
	@property(cc.Node)
	dragRoleNode: cc.Node = null;
	@property(cc.Node)
	FightNode: cc.Node = null;
	@property(cc.Node)
	fightRolesNode: cc.Node = null;
	@property(cc.Node)
	mask: cc.Node = null;
	@property(cc.Node)
	allNumberBg: cc.Node = null;
	@property(cc.Node)
	ResultNode: cc.Node = null;
	@property(ButtonPlus)
	btnRole: ButtonPlus = null;
	@property(ButtonPlus)
	btnEquip: ButtonPlus = null;
	@property(ButtonPlus)
	back: ButtonPlus = null;
	@property(ButtonPlus)
	next: ButtonPlus = null;
 
}