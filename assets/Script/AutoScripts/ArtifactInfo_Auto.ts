
import ButtonPlus from "./../Common/Components/ButtonPlus"

const {ccclass, property} = cc._decorator;
@ccclass
export default class ArtifactInfo_Auto extends cc.Component {
	@property(ButtonPlus)
	close: ButtonPlus = null;
	@property(cc.Sprite)
	infoNoe: cc.Sprite = null;
	@property(cc.Sprite)
	item: cc.Sprite = null;
	@property(cc.Label)
	itemName: cc.Label = null;
	@property(cc.Label)
	itemDesc: cc.Label = null;
	@property(cc.Node)
	basicNode: cc.Node = null;
	@property(cc.Label)
	atk: cc.Label = null;
	@property(cc.Label)
	hp: cc.Label = null;
	@property(cc.Label)
	def: cc.Label = null;
	@property(cc.Label)
	speed: cc.Label = null;
	@property(ButtonPlus)
	unWear: ButtonPlus = null;
	@property(ButtonPlus)
	change: ButtonPlus = null;
	@property(ButtonPlus)
	enhance: ButtonPlus = null;
	@property(ButtonPlus)
	recycle: ButtonPlus = null;
 
}