
import ButtonPlus from "./../Common/Components/ButtonPlus"

const {ccclass, property} = cc._decorator;
@ccclass
export default class SummonPanel_Auto extends cc.Component {
	@property(cc.Label)
	normalNum: cc.Label = null;
	@property(ButtonPlus)
	extractNormalOne: ButtonPlus = null;
	@property(cc.Label)
	normalOne: cc.Label = null;
	@property(ButtonPlus)
	extractNormalTen: ButtonPlus = null;
	@property(cc.Label)
	friendNum: cc.Label = null;
	@property(ButtonPlus)
	extractFriendOne: ButtonPlus = null;
	@property(cc.Label)
	friendOne: cc.Label = null;
	@property(ButtonPlus)
	extractFriendTen: ButtonPlus = null;
	@property(cc.Label)
	advancedNum: cc.Label = null;
	@property(ButtonPlus)
	extractAdvancedOne: ButtonPlus = null;
	@property(cc.Label)
	advancedOne: cc.Label = null;
	@property(ButtonPlus)
	extractAdvancedTen: ButtonPlus = null;
	@property(ButtonPlus)
	Close: ButtonPlus = null;
	@property(ButtonPlus)
	description: ButtonPlus = null;
	@property(cc.Node)
	GameplayDescription: cc.Node = null;
	@property(ButtonPlus)
	closeGameplayDescription: ButtonPlus = null;
 
}