
import ButtonPlus from "./../Common/Components/ButtonPlus"

const {ccclass, property} = cc._decorator;
@ccclass
export default class AddStrengthPanel_Auto extends cc.Component {
	@property(ButtonPlus)
	close: ButtonPlus = null;
	@property(cc.Label)
	itemName: cc.Label = null;
	@property(cc.Sprite)
	item: cc.Sprite = null;
	@property(cc.Sprite)
	itemImg: cc.Sprite = null;
	@property(cc.Label)
	itemNumber: cc.Label = null;
	@property(ButtonPlus)
	add: ButtonPlus = null;
	@property(ButtonPlus)
	sub: ButtonPlus = null;
	@property(cc.Label)
	needNumber: cc.Label = null;
	@property(ButtonPlus)
	max: ButtonPlus = null;
	@property(ButtonPlus)
	sure: ButtonPlus = null;
 
}