
import ButtonPlus from "./../Common/Components/ButtonPlus"

const { ccclass, property } = cc._decorator;
@ccclass
export default class Hall_Auto extends cc.Component {

	@property(cc.Sprite)
	head: cc.Sprite = null;
	@property(cc.Node)
	LeftBtns: cc.Node = null;
	@property(ButtonPlus)
	btn_notice: ButtonPlus = null;
	@property(ButtonPlus)
	btn_mail: ButtonPlus = null;
	@property(ButtonPlus)
	btn_friend: ButtonPlus = null;
	@property(ButtonPlus)
	btn_treasure: ButtonPlus = null;
	@property(ButtonPlus)
	btn_rank: ButtonPlus = null;
	@property(ButtonPlus)
	btn_refine: ButtonPlus = null;
	@property(ButtonPlus)
	btn_bag: ButtonPlus = null;
	@property(ButtonPlus)
	btn_task: ButtonPlus = null;
	@property(cc.Node)
	RightBtns: cc.Node = null;
	@property(ButtonPlus)
	btn_sign: ButtonPlus = null;
	@property(ButtonPlus)
	btn_clock: ButtonPlus = null;
	@property(ButtonPlus)
	btn_expert: ButtonPlus = null;
	@property(ButtonPlus)
	addexp: ButtonPlus = null;
	@property(ButtonPlus)
	addtili: ButtonPlus = null;
	@property(ButtonPlus)
	addlingli: ButtonPlus = null;
	@property(ButtonPlus)
	btnSkillRecord: ButtonPlus = null;
	@property(ButtonPlus)
	btnSkill1: ButtonPlus = null;
	@property(ButtonPlus)
	btnSkill2: ButtonPlus = null;
	@property(ButtonPlus)
	btnSkill3: ButtonPlus = null;
	@property(ButtonPlus)
	btnSkill4: ButtonPlus = null;
	@property(ButtonPlus)
	btnSkill5: ButtonPlus = null;
	@property(cc.ProgressBar)
	mpBar: cc.ProgressBar = null;
	@property(cc.ProgressBar)
	expBar: cc.ProgressBar = null;
	@property(cc.ProgressBar)
	lingliBar: cc.ProgressBar = null;
	@property(cc.Label)
	exp_value: cc.Label = null;
	@property(cc.Label)
	mp_value: cc.Label = null;
	@property(cc.Label)
	lingli_value: cc.Label = null;
	@property(cc.Label)
	lab_lv: cc.Label = null;
	@property(cc.Node)
	skills: cc.Node[] = [];
	@property(sp.Skeleton)
	skilAni: sp.Skeleton = null;
	@property(cc.Sprite)
	flyItem: cc.Sprite = null;
	@property(ButtonPlus)
	btn_play: ButtonPlus= null;
}