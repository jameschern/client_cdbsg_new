import DotRecordPanel_Auto from "../../../../AutoScripts/DotRecordPanel_Auto";
import DotRecordItem from "./DotRecordItem";
import ListUtil from "../../../../Common/Components/ListUtil";
import { ModalType } from "../../../../Common/Struct";
import { ModalOpacity } from "../../../../Common/SysDefine";
import { UIWindow } from "../../../../Common/UIForm";
import GameMgr from "../../../../Manager/GameMgr";
import { EventCenter } from "../../../../Net/EventCenter";
import { GameMessageID } from "../../../../Net/GameMessageID";

const { ccclass, property } = cc._decorator;

@ccclass
export default class DotRecordPanel extends UIWindow {

	@property(DotRecordPanel_Auto)
	view: DotRecordPanel_Auto;
    @property(ListUtil)
    listView: ListUtil = null;

    _curData = null;

    onLoad() {
        this.bindBtnEvents();
        this.initNetEvents();
		GameMgr.dataModalMgr.socketMar.send(GameMessageID.DOT_RECORD, {});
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
		EventCenter.on(GameMessageID.DOT_RECORD, this.onDotRecord, this);
    }

	// 列表渲染
    onListRender(item: cc.Node, idx: number) {
		item.getComponent(DotRecordItem).setData(this._curData[idx]);
    }

	// 列表刷新
    reflashList () {
        /* this.listView.numItems = this._curData.topList.length;; */
    }

	onDotRecord (data) {
		this._curData = data;
		this.listView.numItems = this._curData.length;;
	}

    // update (dt) {}
}



