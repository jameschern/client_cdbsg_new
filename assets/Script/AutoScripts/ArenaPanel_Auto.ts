
import ButtonPlus from "./../Common/Components/ButtonPlus"

const {ccclass, property} = cc._decorator;
@ccclass
export default class ArenaPanel_Auto extends cc.Component {
	@property(cc.Node)
	myRank: cc.Node = null;
	@property(cc.Node)
	challengeNode: cc.Node = null;
	@property(ButtonPlus)
	reward: ButtonPlus = null;
	@property(ButtonPlus)
	records: ButtonPlus = null;
	@property(ButtonPlus)
	refresh: ButtonPlus = null;
	@property(cc.Label)
	tokenNumber: cc.Label = null;
	@property(ButtonPlus)
	tokenAdd: ButtonPlus = null;
	@property(ButtonPlus)
	close: ButtonPlus = null;
	@property(ButtonPlus)
	shop: ButtonPlus = null;
	@property(cc.Node)
	buyChallengeToken: cc.Node = null;
	@property(ButtonPlus)
	subToken: ButtonPlus = null;
	@property(ButtonPlus)
	addToken: ButtonPlus = null;
	@property(cc.Label)
	buyNum: cc.Label = null;
	@property(ButtonPlus)
	sureBuy: ButtonPlus = null;
	@property(cc.Label)
	goldNumber: cc.Label = null;
	@property(ButtonPlus)
	closeBuy: ButtonPlus = null;
	@property(ButtonPlus)
	description: ButtonPlus = null;
	@property(cc.Node)
	GameplayDescription: cc.Node = null;
	@property(ButtonPlus)
	closeGameplayDescription: ButtonPlus = null;
 
}