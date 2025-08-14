
import ButtonPlus from "./../Common/Components/ButtonPlus"

const {ccclass, property} = cc._decorator;
@ccclass
export default class FlipCardPanel_Auto extends cc.Component {
	@property(ButtonPlus)
	close: ButtonPlus = null;
	@property(cc.Label)
	myCoin: cc.Label = null;
	@property(cc.Node)
	layout: cc.Node = null;
	@property(cc.Label)
	curType: cc.Label = null;
	@property(ButtonPlus)
	changeType: ButtonPlus = null;
	@property(cc.Node)
	changeTypeNode: cc.Node = null;
	@property(cc.Label)
	tips: cc.Label = null;
	@property(ButtonPlus)
	description: ButtonPlus = null;
	@property(ButtonPlus)
	record: ButtonPlus = null;
	@property(ButtonPlus)
	rank: ButtonPlus = null;
	@property(ButtonPlus)
	rewardPreview: ButtonPlus = null;
	@property(cc.Node)
	curRewardNode: cc.Node = null;
	@property(cc.Node)
	nextRewardNode: cc.Node = null;
	@property(ButtonPlus)
	receive: ButtonPlus = null;
	@property(ButtonPlus)
	flipCard: ButtonPlus = null;
	@property(cc.Label)
	flipCardLabel: cc.Label = null;
	@property(cc.Node)
	GameplayDescription: cc.Node = null;
	@property(ButtonPlus)
	closeGameplayDescription: ButtonPlus = null;
 
}