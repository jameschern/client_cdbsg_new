
import ButtonPlus from "./../Common/Components/ButtonPlus"

const {ccclass, property} = cc._decorator;
@ccclass
export default class RoleInfoPanel_Auto extends cc.Component {
	@property(cc.Label)
	roleName: cc.Label = null;
	@property(ButtonPlus)
	story: ButtonPlus = null;
	@property(cc.Label)
	curCoinNumber: cc.Label = null;
	@property(cc.Label)
	curExpNumber: cc.Label = null;
	@property(cc.Label)
	curSoulNumber: cc.Label = null;
	@property(cc.Node)
	role: cc.Node = null;
	@property(cc.Node)
	upEffect: cc.Node = null;
	@property(ButtonPlus)
	close: ButtonPlus = null;
	@property(ButtonPlus)
	reset: ButtonPlus = null;
	@property(cc.Node)
	toggle1: cc.Node = null;
	@property(cc.Node)
	toggle2: cc.Node = null;
	@property(cc.Node)
	toggle3: cc.Node = null;
	@property(cc.Node)
	toggle4: cc.Node = null;
	@property(cc.Label)
	lab_power: cc.Label = null;
	@property(cc.Node)
	allPower: cc.Node = null;
	@property(cc.Label)
	lab_allpower: cc.Label = null;
	@property(cc.Node)
	roleInfo: cc.Node = null;
	@property(cc.Sprite)
	factions: cc.Sprite = null;
	@property(cc.Node)
	starNode: cc.Node = null;
	@property(cc.Label)
	lab_lv: cc.Label = null;
	@property(cc.Label)
	needGold: cc.Label = null;
	@property(cc.Label)
	needExp: cc.Label = null;
	@property(ButtonPlus)
	up: ButtonPlus = null;
	@property(cc.Label)
	lvUpNumber: cc.Label = null;
	@property(cc.Label)
	lab_hp: cc.Label = null;
	@property(cc.Label)
	lab_atk: cc.Label = null;
	@property(cc.Label)
	lab_def: cc.Label = null;
	@property(cc.Label)
	lab_speed: cc.Label = null;
	@property(cc.Label)
	skillName: cc.Label = null;
	@property(cc.Sprite)
	skillSprite: cc.Sprite = null;
	@property(cc.Sprite)
	skillImg: cc.Sprite = null;
	@property(cc.Label)
	skilldes: cc.Label = null;
	@property(ButtonPlus)
	upStar: ButtonPlus = null;
	@property(ButtonPlus)
	details: ButtonPlus = null;
	@property(cc.Node)
	EquipInfo: cc.Node = null;
	@property(ButtonPlus)
	equip1: ButtonPlus = null;
	@property(ButtonPlus)
	equip2: ButtonPlus = null;
	@property(ButtonPlus)
	equip3: ButtonPlus = null;
	@property(ButtonPlus)
	equip4: ButtonPlus = null;
	@property(ButtonPlus)
	warHorse: ButtonPlus = null;
	@property(ButtonPlus)
	artifact: ButtonPlus = null;
	@property(ButtonPlus)
	unEquip: ButtonPlus = null;
	@property(ButtonPlus)
	wear: ButtonPlus = null;
	@property(cc.Node)
	UpStarNode: cc.Node = null;
	@property(cc.Label)
	UpCurStarts: cc.Label = null;
	@property(cc.Label)
	UpNextStarts: cc.Label = null;
	@property(cc.Label)
	UpCurPower: cc.Label = null;
	@property(cc.Label)
	UpNextPower: cc.Label = null;
	@property(cc.Label)
	UpCurMaxLv: cc.Label = null;
	@property(cc.Label)
	UpNextMaxLv: cc.Label = null;
	@property(cc.Label)
	UpCurHp: cc.Label = null;
	@property(cc.Label)
	UpNextHp: cc.Label = null;
	@property(cc.Label)
	UpCurAtk: cc.Label = null;
	@property(cc.Label)
	UpNextAtk: cc.Label = null;
	@property(cc.Label)
	UpCurDef: cc.Label = null;
	@property(cc.Label)
	UpNextDef: cc.Label = null;
	@property(cc.Label)
	UpCurSpeed: cc.Label = null;
	@property(cc.Label)
	UpNextSpeed: cc.Label = null;
	@property(cc.Label)
	needCoinNum: cc.Label = null;
	@property(cc.Label)
	needMateNum: cc.Label = null;
	@property(cc.Node)
	needCardsNode: cc.Node = null;
	@property(ButtonPlus)
	sureUp: ButtonPlus = null;
	@property(cc.Node)
	node_story: cc.Node = null;
	@property(cc.Label)
	lab_story: cc.Label = null;
	@property(cc.Node)
	LvUpTip: cc.Node = null;
 
}