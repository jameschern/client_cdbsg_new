import CocosHelper from "../../../../Utils/CocosHelper";

const { property, ccclass } = cc._decorator;
const POOL_NAME_LIST = [ "伏虎关", "锁江关", "凌岳关", "镇妖关", "定边关", ];

@ccclass
export default class GuardRecordItem extends cc.Component {
	@property(cc.Label) 
	periods_label: cc.Label = null;
	@property(cc.Label)
	date_label: cc.Label = null;
	@property(cc.Label)
	join_label: cc.Label = null;
	@property(cc.Label)
	gain_label: cc.Label = null;
	@property(cc.Node)
	success_node: cc.Node = null;
	@property(cc.Node)
	failed_node: cc.Node = null;
	@property(cc.Label)
	defend_label: cc.Label = null;
	@property(cc.Label)
	attack_label: cc.Label = null;

	setData (data) {
		let periods = ("00"+data.periodsNum).slice(-3);
		this.periods_label.string = `${periods}期`;
		this.date_label.string = data.create;
		this.join_label.string = data.betAmount.toFixed(2);
		this.gain_label.string = data.profit.toFixed(2);
		this.defend_label.string = POOL_NAME_LIST[parseInt(data.myBet)];
		this.attack_label.string = POOL_NAME_LIST[parseInt(data.result)];
		if (data.profit >= data.betAmount) {
			this.failed_node.active = false;
			this.success_node.active = true;
		}
		else {
			this.failed_node.active = true;
			this.success_node.active = false;
		}
	}
}


