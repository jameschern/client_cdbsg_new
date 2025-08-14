
import ButtonPlus from "./../Common/Components/ButtonPlus"

const {ccclass, property} = cc._decorator;
@ccclass
export default class EquipChange_Auto extends cc.Component {
	@property(cc.Sprite)
	ItemQuality: cc.Sprite = null;
	@property(cc.Sprite)
	ItemImg: cc.Sprite = null;
	@property(cc.Label)
	curItemName: cc.Label = null;
	@property(cc.Node)
	ItemScoreTitle: cc.Node = null;
	@property(cc.Label)
	ItemScore: cc.Label = null;
	@property(ButtonPlus)
	close: ButtonPlus = null;
 
}