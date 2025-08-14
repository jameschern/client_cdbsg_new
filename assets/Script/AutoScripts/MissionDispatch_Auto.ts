
import ButtonPlus from "./../Common/Components/ButtonPlus"

const {ccclass, property} = cc._decorator;
@ccclass
export default class MissionDispatch_Auto extends cc.Component {
	@property(ButtonPlus)
	close: ButtonPlus = null;
	@property(cc.Label)
	missionName: cc.Label = null;
	@property(cc.Label)
	missionDesc: cc.Label = null;
	@property(cc.Sprite)
	rewardQuality: cc.Sprite = null;
	@property(cc.Sprite)
	rewardImg: cc.Sprite = null;
	@property(cc.Label)
	rewardNum: cc.Label = null;
	@property(cc.Node)
	roleNode: cc.Node = null;
	@property(ButtonPlus)
	dispatch: ButtonPlus = null;
	@property(cc.Sprite)
	conditionQuality: cc.Sprite = null;
	@property(cc.Label)
	qualityNum: cc.Label = null;
	@property(cc.Sprite)
	conditionFactions: cc.Sprite = null;
	@property(cc.Label)
	factionNum: cc.Label = null;
 
}