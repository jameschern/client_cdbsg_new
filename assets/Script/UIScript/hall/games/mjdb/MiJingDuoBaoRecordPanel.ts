import MiJingDuoBaoRecordPanel_Auto from "../../../../AutoScripts/MiJingDuoBaoRecordPanel_Auto";
import ListUtil from "../../../../Common/Components/ListUtil";
import { ModalType } from "../../../../Common/Struct";
import { ModalOpacity } from "../../../../Common/SysDefine";
import { UIWindow } from "../../../../Common/UIForm";
import GameMgr from "../../../../Manager/GameMgr";
import { EventCenter } from "../../../../Net/EventCenter";
import { GameMessageID } from "../../../../Net/GameMessageID";

const { ccclass, property } = cc._decorator;


@ccclass
export default class MiJingDuoBaoRecordPanel extends UIWindow {

	view: MiJingDuoBaoRecordPanel_Auto;
	@property(ListUtil)
	listView: ListUtil = null;

	_curData = null;
	onLoad() {
		this.bindBtnEvents();
		this.initNetEvents();
		// GameMgr.dataModalMgr.socketMar.send(GameMessageID.GetMilitaryRecordInfo, { gameId: GAME_ID, });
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
	}

	// 列表刷新
	reflashList() {
		/* this.listView.numItems = this._curData.topList.length;; */
	}


	onGetMilitaryRecordInfo(data) {
		this._curData = data;
		this.view.lbTotalGetProp.string = data.allGet
		this.listView.numItems = this._curData.myRecord.length;;
	}

	// update (dt) {}
}




