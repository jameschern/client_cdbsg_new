import CocosHelper from "../../../../Utils/CocosHelper";

const { property, ccclass } = cc._decorator;

@ccclass
export default class DotRankItem extends cc.Component {
	@property(cc.Label) 
	index_label: cc.Label = null;
	@property(cc.Label)
	name_label: cc.Label = null;
	@property(cc.Sprite)
	head_sprite: cc.Sprite = null;
	@property(cc.Label)
	join_label: cc.Label = null;
	@property(cc.Label)
	gain_label: cc.Label = null;

	setData (data) {
		this.index_label.string = data.index.toString();
		this.name_label.string = data.name;
		CocosHelper.loadImage(data.headImageUrl, this.head_sprite);
		this.join_label.string = data.dzMoney.toFixed(2);
		this.gain_label.string = data.cuMoney.toFixed(2); 
	}

	/* setRankIndex (index) {
		this.index_label.string = `${index}+1`;
	} */

	setNotInRank () {
		this.index_label.string = "未上榜";
	}
}
