import XiuXianYaYunRecordPanel_Auto from "../../../../AutoScripts/XiuXianYaYunRecordPanel_Auto";
import ListUtil from "../../../../Common/Components/ListUtil";
import { ModalType } from "../../../../Common/Struct";
import { ModalOpacity } from "../../../../Common/SysDefine";
import { UIWindow } from "../../../../Common/UIForm";
import GameMgr from "../../../../Manager/GameMgr";
import { EventCenter } from "../../../../Net/EventCenter";
import { GameMessageID } from "../../../../Net/GameMessageID";
import XiuXianYaYunRecordItem from "./XiuXianYaYunRecordItem";

const { ccclass, property } = cc._decorator;

const GAME_ID = 5;

@ccclass
export default class XiuXianYaYunRecordPanel extends UIWindow {
	@property(XiuXianYaYunRecordPanel_Auto)
	view: XiuXianYaYunRecordPanel_Auto;
	@property(ListUtil)
	listView: ListUtil = null;

	_curData = null;
	_offsetBasePos: cc.Vec3 = null
	onLoad() {
		this.bindBtnEvents();
		this.initNetEvents();
		this._offsetBasePos = this.view.offsetNode.position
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

	onScroll(sv: cc.ScrollView, type: cc.ScrollView.EventType) {
		//用来跟随下方列表滑动
		this.view.offsetNode.position = this._offsetBasePos.clone().add(sv.content.position)
	}

	// 列表渲染
	onListRender(item: cc.Node, idx: number) {
		item.getComponent(XiuXianYaYunRecordItem).setData(this._curData.myRecord[idx]);
	}

	// 列表刷新
	reflashList() {
		/* this.listView.numItems = this._curData.topList.length;; */
	}

	onGetMilitaryRecordInfo(data) {
		this._curData = data;
		this.view.Layout10.children.forEach(n => {
			n.active = false
		})
		let i = 0
		for (const key in this._curData.historyList) {
			let node = this.view.Layout10.children[i];
			let l = node.getChildByName('l_title')
			let r = node.getChildByName('r_title')
			let p = node.getChildByName('Periods')
			let record = this._curData.historyList[key]
			if (record != null) {
				node.active = true;
				p.getComponent(cc.Label).string = key + '期'
				if (record == '1') {
					r.active = true
					l.active = false
				} else {
					l.active = true
					r.active = false
				}
			}
			i++
		}

		this.view.lbTotalProp1.string = parseFloat(data.myInfo.xsCount).toFixed(3)
		this.view.lbTotalProp2.string = parseFloat(data.myInfo.ssCount).toFixed(3)
		this.view.lbTotalGetProp.string = parseFloat(data.myInfo.allGet).toFixed(3)
		this.listView.numItems = this._curData.myRecord.length;;
	}

	// update (dt) {}
}




