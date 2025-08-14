import BattleRoyaleRecordPanel_Auto from "../../../../AutoScripts/BattleRoyaleRecordPanel_Auto";
import ListUtil from "../../../../Common/Components/ListUtil";
import { ModalType } from "../../../../Common/Struct";
import { ModalOpacity } from "../../../../Common/SysDefine";
import { UIWindow } from "../../../../Common/UIForm";
import GameMgr from "../../../../Manager/GameMgr";
import { EventCenter } from "../../../../Net/EventCenter";
import { GameMessageID } from "../../../../Net/GameMessageID";
import BattleRoyaleRecordItem from "./BattleRoyaleRecordItem";

const { ccclass, property } = cc._decorator;

const GAME_ID = 1;
const POOL_NAME_LIST = ['魔君出击', '玄冰崖', '琥珀岭', '涌泉嶂', ' 鹤栖龛', '灵墟坞'];

@ccclass
export default class BattleRoyaleRecordPanel extends UIWindow {
	@property(BattleRoyaleRecordPanel_Auto)
	view: BattleRoyaleRecordPanel_Auto;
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
		// let data = {
		// 	result20: [],
		// 	myRecord: [{
		// 		periodsNum: 0,
		// 		create: "",
		// 		betAmount: 123.12,
		// 		myBet: 0,
		// 		result: 1,
		// 		profit: 0,
		// 	}, {
		// 		periodsNum: 0,
		// 		create: "",
		// 		betAmount: 123.12,
		// 		myBet: 0,
		// 		result: 1,
		// 		profit: 999,
		// 	}, {
		// 		periodsNum: 0,
		// 		create: "",
		// 		betAmount: 123.12,
		// 		myBet: 0,
		// 		result: 1,
		// 		profit: 0,
		// 	}, {
		// 		periodsNum: 0,
		// 		create: "",
		// 		betAmount: 123.12,
		// 		myBet: 0,
		// 		result: 1,
		// 		profit: 0,
		// 	}, {
		// 		periodsNum: 0,
		// 		create: "",
		// 		betAmount: 123.12,
		// 		myBet: 0,
		// 		result: 1,
		// 		profit: 0,
		// 	}, {
		// 		periodsNum: 0,
		// 		create: "",
		// 		betAmount: 123.12,
		// 		myBet: 0,
		// 		result: 1,
		// 		profit: 0,
		// 	}, {
		// 		periodsNum: 0,
		// 		create: "",
		// 		betAmount: 123.12,
		// 		myBet: 0,
		// 		result: 1,
		// 		profit: 0,
		// 	}, {
		// 		periodsNum: 0,
		// 		create: "",
		// 		betAmount: 123.12,
		// 		myBet: 0,
		// 		result: 1,
		// 		profit: 0,
		// 	}, {
		// 		periodsNum: 0,
		// 		create: "",
		// 		betAmount: 123.12,
		// 		myBet: 0,
		// 		result: 1,
		// 		profit: 0,
		// 	}, {
		// 		periodsNum: 0,
		// 		create: "",
		// 		betAmount: 123.12,
		// 		myBet: 0,
		// 		result: 1,
		// 		profit: 0,
		// 	},
		// 	]
		// }
		// this.onGetMilitaryRecordInfo(data)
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
		item.getComponent(BattleRoyaleRecordItem).setData(this._curData.myRecord[idx]);
	}

	// 列表刷新
	reflashList() {
		/* this.listView.numItems = this._curData.topList.length;; */
	}

	getWinPoolIdxs(result: number[]) {
		let idxs = [1, 2, 3, 4, 5]
		let r = []
		for (let index = 0; index < idxs.length; index++) {
			const element = idxs[index];
			if (!result.includes(element)) {
				r.push(element)
			}
		}
		return r
	}

	onGetMilitaryRecordInfo(data) {
		this._curData = data;
		this.view.Layout10.children.forEach((node) => { node.active = false; });
		/* this._curData.myRecord = this._curData.myRecord.sort((a, b) => {
			return a.periodsNum-b.periodsNum;
		}); */
		for (let i = 0; i < this.view.Layout10.children.length; ++i) {
			let node = this.view.Layout10.children[i];
			let item = this._curData.his10[i] || null;
			if (cc.isValid(node) && item) {
				node.active = true;
				let l = cc.find("Label", node).getComponent(cc.Label)
				switch (item.lotteryResult.length) {
					case 5:
						l.string = POOL_NAME_LIST[0];
						break;
					case 4: {
						let idxs = this.getWinPoolIdxs(item.lotteryResult)
						l.string = `${POOL_NAME_LIST[idxs[0]]} 反击`
					}
						break;
					case 2: {
						l.string = `${POOL_NAME_LIST[item.lotteryResult[0]]} ${POOL_NAME_LIST[item.lotteryResult[1]]}`
					}
						break
					case 1: {
						l.string = `${POOL_NAME_LIST[item.lotteryResult[0]]}`
					}
						break
					default:
						break;
				}
				cc.find("Periods", node).getComponent(cc.Label).string = `${item.periodsNum}期`;
			}
		}

		this.view.Layout100.children.forEach((node, i) => {
			cc.find("Label", node).getComponent(cc.Label).string = POOL_NAME_LIST[i];
			cc.find("Periods", node).getComponent(cc.Label).string = `${data.result100[i] ?? 0}次`;
		})

		this.view.lbTotalProp1.string = data.bet1
		this.view.lbTotalProp2.string = data.bet2
		this.view.lbTotalGetProp.string = data.allGet
		this.listView.numItems = this._curData.myRecord.length;;
	}

	// update (dt) {}
}




