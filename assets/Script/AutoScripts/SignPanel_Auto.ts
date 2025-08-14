
import ButtonPlus from "./../Common/Components/ButtonPlus"

const {ccclass, property} = cc._decorator;
@ccclass
export default class Sign_Auto extends cc.Component {
	@property(ButtonPlus)
	Close: ButtonPlus = null;
	@property(cc.ProgressBar)
	progressBar: cc.ProgressBar = null;
	@property(cc.Label)
	lab_count: cc.Label = null;
	@property(cc.Label)
	lab_cd: cc.Label = null;
	@property(cc.Label)
	lab_sign: cc.Label = null;
	@property(ButtonPlus)
	btn_sign: ButtonPlus = null;
	@property(cc.Node)
	item_arr: cc.Node[] = [];
}