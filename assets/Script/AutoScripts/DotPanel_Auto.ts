
import ButtonPlus from "./../Common/Components/ButtonPlus"

const {ccclass, property} = cc._decorator;
@ccclass
export default class DotPanel_Auto extends cc.Component {
	@property(ButtonPlus)
	close: ButtonPlus = null;
	@property(cc.Label)
	Periods: cc.Label = null;
	@property(ButtonPlus)
	description: ButtonPlus = null;
	@property(ButtonPlus)
	record: ButtonPlus = null;
	@property(ButtonPlus)
	rank: ButtonPlus = null;
	@property(cc.Label)
	PoolCount: cc.Label = null;
	@property(cc.Label)
	JoinCoin: cc.Label = null;
	@property(cc.Label)
	Time: cc.Label = null;
	@property(cc.Label)
	JoinPeople: cc.Label = null;
	@property(cc.Node)
	Join: cc.Node = null;
	@property(cc.Node)
	selectNode: cc.Node = null;
	@property(ButtonPlus)
	coin10: ButtonPlus = null;
	@property(ButtonPlus)
	coin100: ButtonPlus = null;
	@property(ButtonPlus)
	coin1000: ButtonPlus = null;
	@property(cc.Node)
	Select: cc.Node = null;
	@property(ButtonPlus)
	select: ButtonPlus = null;
	@property(cc.Label)
	CurCoin: cc.Label = null;
	@property(cc.Label)
	JoinLabel: cc.Label = null;
	@property(cc.Node)
	BeforeSign: cc.Node = null;
	@property(cc.Node)
	Sign: cc.Node = null;
	@property(cc.Node)
	Signed: cc.Node = null;
	@property(cc.Node)
	Gain: cc.Node = null;
	@property(cc.Node)
	Gained: cc.Node = null;
	@property(cc.Node)
	Heads: cc.Node = null;
	@property(cc.Label)
	myCoin: cc.Label = null;
	@property(cc.Node)
	GameplayDescription: cc.Node = null;
	@property(ButtonPlus)
	closeGameplayDescription: ButtonPlus = null;
	@property(cc.Node)
	Luck: cc.Node = null;
	@property(cc.Sprite)
	Head: cc.Sprite = null;
	@property(cc.Label)
	Periods2: cc.Label = null;
	@property(cc.Label)
	Name: cc.Label = null;
	@property(cc.Label)
	LuckCoin: cc.Label = null;
	@property(cc.Node)
	Tips: cc.Node = null;
	@property(ButtonPlus)
	TipsClose: ButtonPlus = null;
	@property(ButtonPlus)
	Confirm: ButtonPlus = null;
	@property(cc.Toggle)
	toggle: cc.Toggle = null;
 
}