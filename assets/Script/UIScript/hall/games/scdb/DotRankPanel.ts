import DotRankPanel_Auto from "../../../../AutoScripts/DotRankPanel_Auto";
import DotRankItem from "./DotRankItem";
import ListUtil from "../../../../Common/Components/ListUtil";
import { ModalType } from "../../../../Common/Struct";
import { ModalOpacity } from "../../../../Common/SysDefine";
import { UIWindow } from "../../../../Common/UIForm";
import GameMgr from "../../../../Manager/GameMgr";
import { EventCenter } from "../../../../Net/EventCenter";
import { GameMessageID } from "../../../../Net/GameMessageID";

const { ccclass, property } = cc._decorator;

@ccclass
export default class DotRankPanel extends UIWindow {

	@property(DotRankPanel_Auto)
	view: DotRankPanel_Auto;
    @property(ListUtil)
    listView: ListUtil = null;
    @property(ListUtil)
    periodsListView: ListUtil = null;
	@property([cc.SpriteFrame])
	arrow_list: cc.SpriteFrame[] = [];

    _curData = null;
	_maxPeriods = 0;
	_curPeriods = 0;

    onLoad() {
        this.bindBtnEvents();
        this.initNetEvents();
    }

	onShow (periods) {
		this._maxPeriods = periods;
		this._curPeriods = periods;
		this.getRankData();
	}

	getRankData () {
		this.view.periods.string = `第${this._curPeriods}期`;
		GameMgr.dataModalMgr.socketMar.send(GameMessageID.DOT_RANK, {
			periods: this._curPeriods,
			curPage: 1,
			pageSize: 50,
		});
	}

    start() {
        this.modalType = new ModalType(ModalOpacity.OpacityHalf, false);
    }

    bindBtnEvents() {
		this.view.close.addClick(() => {
			this.closeSelf();
		}, this)
		this.view.select.addClick(() => {
			this.showPeriods(!this.view.selectNode.active);
		}, this);
    }

    initNetEvents() {
		EventCenter.on(GameMessageID.DOT_RANK, this.onDotRank, this);
    }

	// 列表渲染
    onListRender(item: cc.Node, idx: number) {
		item.getComponent(DotRankItem).setData(this._curData.list[idx]);
    }

	onPeriodsListRender (item: cc.Node, idx: number) {
		item.getChildByName("label").getComponent(cc.Label).string = `第${idx+1}期`;
		let event = item.getComponent(cc.Button).clickEvents[0];
		if (event) {
			event.customEventData = (idx+1).toString();
		}
	}

	onDotRank (data) {
		if (data) {
			this._curData = data;
			if (this._curData.mydata) {
				this.view.MyMsg.active = true;
				this.view.MyMsg.getComponent(DotRankItem).setData(this._curData.mydata);
				if (!this._curData.hasInBang) {
					this.view.MyMsg.getComponent(DotRankItem).setNotInRank();
				}
			}
			else {
				this.view.MyMsg.active = false;
			}
			this.listView.numItems = this._curData.list.length;;
		}
	}

	onPeriodsClick (_, param) {
		if (this._curPeriods != parseInt(param)) {
			this._curPeriods = parseInt(param);
			this.getRankData();
		}
		this.showPeriods(false);
	}

	showPeriods (show) {
		if (show) {
			this.view.selectNode.active = true;
			this.view.select.getComponent(cc.Sprite).spriteFrame = this.arrow_list[0];
			this.periodsListView.numItems = this._maxPeriods;
			this.periodsListView.scrollTo(this._maxPeriods, 0);
		}
		else {
			this.view.selectNode.active = false;
			this.view.select.getComponent(cc.Sprite).spriteFrame = this.arrow_list[1];
		}
	}

}


