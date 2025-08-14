import GuardCityRecordPanel_Auto from "../../../../AutoScripts/GuardCityRecordPanel_Auto";
import GuardRecordItem from "./GuardRecordItem";
import ListUtil from "../../../../Common/Components/ListUtil";
import { ModalType } from "../../../../Common/Struct";
import { ModalOpacity } from "../../../../Common/SysDefine";
import { UIWindow } from "../../../../Common/UIForm";
import GameMgr from "../../../../Manager/GameMgr";
import { EventCenter } from "../../../../Net/EventCenter";
import { GameMessageID } from "../../../../Net/GameMessageID";

const { ccclass, property } = cc._decorator;

const GAME_ID = 1;
const POOL_NAME_LIST = [ "伏虎关", "锁江关", "凌岳关", "镇妖关", "定边关", ];

@ccclass
export default class GuardCityRecrodPanel extends UIWindow {
	@property(GuardCityRecordPanel_Auto)
	view: GuardCityRecordPanel_Auto;
    @property(ListUtil)
    listView: ListUtil = null;

    _curData = null;

    onLoad() {
        this.bindBtnEvents();
        this.initNetEvents();
		GameMgr.dataModalMgr.socketMar.send(GameMessageID.GetMilitaryRecordInfo, { gameId: GAME_ID, });
    }

    start() {
        this.modalType = new ModalType(ModalOpacity.OpacityHalf, false);
    }

    bindBtnEvents() {
		this.view.close.addClick(() => {
			this.closeSelf();
		}, this)
    }

    initNetEvents() {
		EventCenter.on(GameMessageID.GetMilitaryRecordInfo, this.onGetMilitaryRecordInfo, this);
    }

	// 列表渲染
    onListRender(item: cc.Node, idx: number) {
		item.getComponent(GuardRecordItem).setData(this._curData.myRecord[idx]);
    }

	// 列表刷新
    reflashList () {
        /* this.listView.numItems = this._curData.topList.length;; */
    }

	onGetMilitaryRecordInfo (data) {
		this._curData = data;
		this.view.Layout.children.forEach((node) => { node.active = false; });
		/* this._curData.myRecord = this._curData.myRecord.sort((a, b) => {
			return a.periodsNum-b.periodsNum;
		}); */
		for (let i = 0; i <= 4; ++i) {
			let node = this.view.Layout.children[i];
			let item = this._curData.result20[i] || 0;
			if (cc.isValid(node)) {
				node.active = true;
				cc.find("Sprite/Label", node).getComponent(cc.Label).string = POOL_NAME_LIST[i];
				cc.find("Periods", node).getComponent(cc.Label).string = `${item}次`;
			}
		}
		this.listView.numItems = this._curData.myRecord.length;;
	}

    // update (dt) {}
}




