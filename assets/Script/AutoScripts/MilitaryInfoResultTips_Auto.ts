

const {ccclass, property} = cc._decorator;
@ccclass
export default class MilitaryInfoResultTips_Auto extends cc.Component {
	@property(cc.Sprite)
	bg: cc.Sprite = null;
	@property(cc.Sprite)
	result: cc.Sprite = null;
	@property(cc.Label)
	joincount: cc.Label = null;
	@property(cc.Label)
	getcount: cc.Label = null;
 
}