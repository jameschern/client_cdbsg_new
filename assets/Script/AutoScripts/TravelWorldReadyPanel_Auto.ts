
import ButtonPlus from "./../Common/Components/ButtonPlus"

const {ccclass, property} = cc._decorator;
@ccclass
export default class TravelWorldReadyPanel_Auto extends cc.Component {
	@property(ButtonPlus)
	close: ButtonPlus = null;
	@property(cc.Label)
	horseName: cc.Label = null;
	@property(ButtonPlus)
	horse: ButtonPlus = null;
	@property(cc.Sprite)
	horseImg: cc.Sprite = null;
	@property(cc.Label)
	horseTips: cc.Label = null;
	@property(cc.Label)
	time: cc.Label = null;
	@property(cc.Label)
	needItemNumber: cc.Label = null;
	@property(ButtonPlus)
	go: ButtonPlus = null;
 
}