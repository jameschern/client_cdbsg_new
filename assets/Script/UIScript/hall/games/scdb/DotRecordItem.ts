import CocosHelper from "../../../../Utils/CocosHelper";

const { property, ccclass } = cc._decorator;

@ccclass
export default class DotRecordItem extends cc.Component {
	@property(cc.Label) 
	periods_label: cc.Label = null;
	@property(cc.Label)
	date_label: cc.Label = null;
	@property(cc.Label)
	join_label: cc.Label = null;
	@property(cc.Label)
	gain_label: cc.Label = null;

	setData (data) {
		this.periods_label.string = `第${data.periods}期`;
		this.date_label.string = data.createTime.split(" ")[0];
		this.join_label.string = data.dzMoney.toFixed(2);
		if (data.hasOwnProperty("cuMoney")) {
			this.gain_label.string = data.cuMoney.toFixed(2);
		}
		else {
			this.gain_label.string = "未结算";
		}
	}
}

