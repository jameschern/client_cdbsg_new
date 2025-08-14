
import ButtonPlus from "./../Common/Components/ButtonPlus"

const {ccclass, property} = cc._decorator;
@ccclass
export default class SevenDayMoneyPanel_Auto extends cc.Component {
	@property(ButtonPlus)
	close: ButtonPlus = null;
	@property(cc.Label)
	tips: cc.Label = null;
	@property(ButtonPlus)
	btnOn: ButtonPlus = null;
	@property(ButtonPlus)
	btnReceive: ButtonPlus = null;
	@property(cc.Node)
	reward: cc.Node = null;
	@property(cc.Label)
	tipDay: cc.Label = null;
	@property(cc.Node)
	status: cc.Node = null;
	@property(cc.Label)
	tips2: cc.Label = null;
	@property(ButtonPlus)
	btnOn2: ButtonPlus = null;
	@property(ButtonPlus)
	btnReceive2: ButtonPlus = null;
	@property(cc.Node)
	reward2: cc.Node = null;
	@property(cc.Label)
	tipDay2: cc.Label = null;
	@property(cc.Node)
	status2: cc.Node = null;
 
}