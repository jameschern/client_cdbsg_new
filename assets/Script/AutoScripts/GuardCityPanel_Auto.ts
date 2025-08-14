
import ButtonPlus from "./../Common/Components/ButtonPlus"

const {ccclass, property} = cc._decorator;
@ccclass
export default class GuardCityPanel_Auto extends cc.Component {
	@property(ButtonPlus)
	close: ButtonPlus = null;
	@property(cc.RichText)
	Clock: cc.RichText = null;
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
	@property(cc.Label)
	myReserve: cc.Label = null;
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
	GameplayDescription: cc.Node = null;
	@property(ButtonPlus)
	closeGameplayDescription: ButtonPlus = null;
	@property(cc.Node)
	Attack: cc.Node = null;
 
}