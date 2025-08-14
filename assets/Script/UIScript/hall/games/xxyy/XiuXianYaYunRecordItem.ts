import CocosHelper from "../../../../Utils/CocosHelper";

const { property, ccclass } = cc._decorator;

@ccclass
export default class XiuXianYaYunRecordItem extends cc.Component {
	@property(cc.Label)
	periods_label: cc.Label = null;
	@property(cc.Label)
	date_label: cc.Label = null;
	@property(cc.Label)
	join_label: cc.Label = null;
	@property(cc.Label)
	gain_label: cc.Label = null;
	@property(cc.Label)
	lose_label: cc.Label = null;
	@property(cc.Node)
	success_node: cc.Node = null;
	@property(cc.Node)
	failed_node: cc.Node = null;
	@property(cc.Node)
	defend_l: cc.Node = null;
	@property(cc.Node)
	defend_r: cc.Node = null;
	@property(cc.Node)
	attack_l: cc.Node = null;
	@property(cc.Node)
	attack_r: cc.Node = null;

	setData(data) {
		let periods = ("00" + data.periods).slice(-3);
		this.periods_label.string = `${periods}期`;
		this.date_label.string = data.create;
		this.join_label.string = data.betAmount.toFixed(2);
		this.gain_label.string = data.profit.toFixed(2);
		this.defend_l.active = this.defend_r.active = this.attack_l.active = this.attack_r.active = false
		if (data.myBet == "0") {
			this.defend_l.active = true
		} else {
			this.defend_r.active = true
		}

		if (data.result == "0") {
			this.attack_l.active = true
		} else {
			this.attack_r.active = true
		}
		if (data.profit >= data.betAmount) {
			this.failed_node.active = false;
			this.success_node.active = true;
			this.lose_label.string = '0'
		}
		else {
			this.failed_node.active = true;
			this.success_node.active = false;
			this.lose_label.string = data.betAmount.toFixed(2)
		}
	}
}

