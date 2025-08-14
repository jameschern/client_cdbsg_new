
import ButtonPlus from "./../Common/Components/ButtonPlus"

const {ccclass, property} = cc._decorator;
@ccclass
export default class RoleBasicAttribute_Auto extends cc.Component {
	@property(ButtonPlus)
	close: ButtonPlus = null;
	@property(cc.Label)
	hp: cc.Label = null;
	@property(cc.Label)
	atk: cc.Label = null;
	@property(cc.Label)
	def: cc.Label = null;
	@property(cc.Label)
	speed: cc.Label = null;
	@property(cc.Label)
	bj: cc.Label = null;
	@property(cc.Label)
	bs: cc.Label = null;
	@property(cc.Label)
	kb: cc.Label = null;
	@property(cc.Label)
	mz: cc.Label = null;
	@property(cc.Label)
	sb: cc.Label = null;
	@property(cc.Label)
	lj: cc.Label = null;
	@property(cc.Label)
	xx: cc.Label = null;
 
}