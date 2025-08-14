
import ButtonPlus from "./../Common/Components/ButtonPlus"

const {ccclass, property} = cc._decorator;
@ccclass
export default class MilitaryInfoPanel_Auto extends cc.Component {
	@property(ButtonPlus)
	close: ButtonPlus = null;
	@property(ButtonPlus)
	forecast: ButtonPlus = null;
	@property(cc.Label)
	forecastLabel: cc.Label = null;
	@property(cc.Node)
	betNode: cc.Node = null;
	@property(ButtonPlus)
	select: ButtonPlus = null;
	@property(cc.Node)
	selectNode: cc.Node = null;
	@property(cc.Label)
	myCoin: cc.Label = null;
	@property(cc.Node)
	scrolling: cc.Node = null;
	@property(ButtonPlus)
	record: ButtonPlus = null;
	@property(ButtonPlus)
	description: ButtonPlus = null;
	@property(cc.Node)
	tableNode: cc.Node = null;
	@property(cc.Node)
	box: cc.Node = null;
	@property(cc.Label)
	time: cc.Label = null;
	@property(cc.Node)
	resultNode: cc.Node = null;
	@property(cc.Node)
	result: cc.Node = null;
	@property(cc.Node)
	GameplayDescription: cc.Node = null;
	@property(ButtonPlus)
	closeGameplayDescription: ButtonPlus = null;
 
}