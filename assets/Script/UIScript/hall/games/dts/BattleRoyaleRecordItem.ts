import CocosHelper from "../../../../Utils/CocosHelper";

const { property, ccclass } = cc._decorator;
const POOL_NAME_LIST = ['[魔君]', '[玄冰崖]', '[琥珀岭]', '[涌泉嶂]', '[鹤栖龛]', '[灵墟坞]'];

@ccclass
export default class BattleRoyaleRecordItem extends cc.Component {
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

	@property(cc.Node)
	winbg: cc.Node = null;
	@property(cc.Node)
	losebg: cc.Node = null;

	setData(data) {
		let periods = ("00" + data.periodsNum).slice(-3);
		this.periods_label.string = `${periods}期`;
		this.date_label.string = data.create;
		this.join_label.string = data.betAmount.toFixed(2);
		this.gain_label.string = data.profit.toFixed(2);
		this.defend_label.string = POOL_NAME_LIST[parseInt(data.myBet)];
		let str = ''
		for (let index = 0; index < data.result.length; index++) {
			const element = data.result[index];
			str += POOL_NAME_LIST[parseInt(element)]
		}
		this.attack_label.string = str;
		this.winbg.active = this.losebg.active = false
		if (data.profit >= data.betAmount) {
			this.failed_node.active = false;
			this.success_node.active = true;
			this.winbg.active = true
		}
		else {
			this.failed_node.active = true;
			this.success_node.active = false;
			this.losebg.active = true
		}
	}
}


