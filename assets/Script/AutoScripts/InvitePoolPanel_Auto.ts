
import ButtonPlus from "./../Common/Components/ButtonPlus"

const {ccclass, property} = cc._decorator;
@ccclass
export default class InvitePoolPanel_Auto extends cc.Component {
	@property(ButtonPlus)
	close: ButtonPlus = null;
	@property(cc.Label)
	dayCoinLabel: cc.Label = null;
	@property(cc.Label)
	yesterdayCoinLabel: cc.Label = null;
	@property(cc.Label)
	receiveLabel: cc.Label = null;
	@property(cc.Label)
	yesterDayCount: cc.Label = null;
	@property(cc.Label)
	myInviteCount: cc.Label = null;
	@property(ButtonPlus)
	receive: ButtonPlus = null;
 
}