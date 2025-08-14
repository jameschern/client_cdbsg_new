
import ButtonPlus from "./../Common/Components/ButtonPlus"

const { ccclass, property } = cc._decorator;
@ccclass
export default class BattleRoyalePanel_Auto extends cc.Component {
	@property(ButtonPlus)
	close: ButtonPlus = null;
	@property(cc.Label)
	Clock: cc.Label = null;
	@property(cc.Label)
	progress: cc.Label = null;
	@property(cc.ProgressBar)
	progressbar: cc.ProgressBar = null;
	@property(cc.Node)
	Pool0: cc.Node = null;
	@property(cc.Node)
	Pool1: cc.Node = null;
	@property(cc.Node)
	Pool2: cc.Node = null;
	@property(cc.Node)
	Pool3: cc.Node = null;
	@property(cc.Node)
	Pool4: cc.Node = null;
	@property(cc.Node)
	Pool5: cc.Node = null;
	@property(cc.Node)
	Bottom: cc.Node = null;
	@property(ButtonPlus)
	forecast: ButtonPlus = null;
	@property(cc.Label)
	forecastLabel: cc.Label = null;
	@property(ButtonPlus)
	select: ButtonPlus = null;
	@property(cc.Node)
	selectNode: cc.Node = null;
	@property(cc.Node)
	selectbg: cc.Node = null;
	@property(cc.Label)
	myReserve: cc.Label = null;
	@property(ButtonPlus)
	forecast2: ButtonPlus = null;
	@property(cc.Label)
	forecastLabel2: cc.Label = null;
	@property(ButtonPlus)
	select2: ButtonPlus = null;
	@property(cc.Node)
	selectNode2: cc.Node = null;
	@property(cc.Node)
	selectbg2: cc.Node = null;
	@property(cc.Label)
	myCoin: cc.Label = null;
	@property(ButtonPlus)
	record: ButtonPlus = null;
	@property(ButtonPlus)
	description: ButtonPlus = null;
	@property(cc.Node)
	RoleName: cc.Node = null;
	@property(cc.Node)
	Role: cc.Node = null;
	@property(cc.Node)
	resultNode: cc.Node = null;
	@property(cc.Node)
	Success: cc.Node = null;
	@property(cc.Node)
	Fail: cc.Node = null;
	@property(cc.Node)
	Draw: cc.Node = null;
	@property(cc.Node)
	bg_all: cc.Node = null;
	@property(cc.Node)
	all: cc.Node = null;
	@property(cc.Node)
	GameplayDescription: cc.Node = null;
	@property(ButtonPlus)
	closeGameplayDescription: ButtonPlus = null;
	@property(cc.Node)
	Attack: cc.Node = null;
	@property(cc.Node)
	normalAttackBefore: cc.Node = null;
	@property(cc.Node)
	AllAttackBefore: cc.Node = null;
	@property(ButtonPlus)
	rank: ButtonPlus = null;
	@property(cc.Node)
	bg_r: cc.Node = null;
	@property(sp.Skeleton)
	devilSkillAni: sp.Skeleton = null;
	@property(sp.Skeleton)
	cloudAni: sp.Skeleton = null;
	@property(cc.Node)
	itemInst: cc.Node = null;
	@property(cc.Node)
	flyCoin: cc.Node = null;
	@property(cc.Node)
	awardNode: cc.Node = null;
	@property(cc.Label)
	lbAwardCount: cc.Label = null;
	@property(ButtonPlus)
	getAward: ButtonPlus = null;
	@property(ButtonPlus)
	closeGetAward: ButtonPlus = null;
	@property(ButtonPlus)
	openAward: ButtonPlus = null;
	@property(cc.Node)
	flyNode: cc.Node = null;
}