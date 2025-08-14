/*
 * 
 */
import ButtonPlus from "../../../../Common/Components/ButtonPlus";
import FormMgr from "../../../../Manager/FormMgr";
import UIConfig from "../../../../UIConfig";
import { ModalType } from "../../../../Common/Struct";
import { ModalOpacity } from "../../../../Common/SysDefine";
import { UIWindow } from "../../../../Common/UIForm";
import GameMgr from "../../../../Manager/GameMgr";
import { EventCenter } from "../../../../Net/EventCenter";
import CocosHelper from "../../../../Utils/CocosHelper";
import { GameMessageID } from "../../../../Net/GameMessageID";
import MoveingTips from "../../../../UIScript/alert/MoveingTips";
import SoundMgr from "../../../../Manager/SoundMgr";
import XiuXianYaYunPanel_Auto from "../../../../AutoScripts/XiuXianYaYunPanel_Auto";

const { ccclass, property } = cc._decorator;
const GAME_ID = 5; // 游戏ID
const POOL_MAX_ROLE = 10; // 城池最多角色数量
const BOTTOM_MAX_ROLE = 10; // 底部最多角色数量

@ccclass
export default class XiuXianYaYunPanel extends UIWindow {

	view: XiuXianYaYunPanel_Auto;

	_curData = null;
	_chooseCoin = 1; // 默认选择金币
	_chooseCoin2 = 1; // 默认选择神石
	_choosePool = null;
	_rolePool = new cc.NodePool();
	_poolNodeList: cc.Node[];
	_history10Result: any[] = []
	isAni: boolean = false
	periods: number = 0
	onLoad() {
		this._poolNodeList = [this.view.Pool0, this.view.Pool1];
		this.bindBtnEvents();
		this.initNetEvents();
		this.onXianShiChange();
		this.view.forecastLabel.string = `${this._chooseCoin}`;
		this.refrush();
		this.schedule(this.clockUpdate.bind(this), 1);
		/* this.schedule(() => {
			this.showBottomRoles(BOTTOM_MAX_ROLE);
		}, 1); */
		this.showBottomRoles(BOTTOM_MAX_ROLE);
	}

	onEnable() {
		SoundMgr.inst.stopBGM();
		SoundMgr.inst.playBGM("Sounds/xxbg");
	}

	onDisable() {
		SoundMgr.inst.stopBGM();
		SoundMgr.inst.playBGM("Sounds/login");
	}

	refrush() {
		this._poolNodeList.forEach((node) => { this.choosePool(node, false); });
		GameMgr.dataModalMgr.socketMar.send(GameMessageID.GetMilitaryInfo, { gameId: GAME_ID });
	}

	start() {
		this.modalType = new ModalType(ModalOpacity.OpacityHalf, false);
		/* this.scheduleOnce(() => { this.showReward(); }, 2); */
	}

	bindBtnEvents() {
		this.view.close.addClick(() => {
			if (this.isAni) {
				MoveingTips.popUp('正在结算中...')
				return
			}
			GameMgr.dataModalMgr.socketMar.send(GameMessageID.MilitaryLeaveRoom, { gameId: GAME_ID });
			this.closeSelf();
		}, this);
		this.view.description.addClick(() => {
			this.view.GameplayDescription.active = true;
		}, this);
		this.view.closeGameplayDescription.addClick(() => {
			this.view.GameplayDescription.active = false;
		}, this);
		this.view.record.addClick(() => {
			FormMgr.open(UIConfig.XiuXianYaYunRecordPanel);
		}, this);
		this.view.select.addClick(() => {
			this.showSelectNode(!this.view.selectNode.active);
		}, this);
		this.view.select2.addClick(() => {
			this.view.selectNode2.active = !this.view.selectNode2.active
		}, this);
		this.view.forecast.addClick(() => {
			if (this.isAni) return
			if (this._choosePool != null) {
				GameMgr.dataModalMgr.socketMar.send(GameMessageID.MilitaryForecast, { gameId: GAME_ID, betAmount: this._chooseCoin, bet: this._choosePool, capitalType: 2 });
			}
			else {
				MoveingTips.popUp("请先点击选中一个仙剑");
			}
		}, this);
		this.view.forecast2.addClick(() => {
			if (this.isAni) return
			if (this._choosePool != null) {
				GameMgr.dataModalMgr.socketMar.send(GameMessageID.MilitaryForecast, { gameId: GAME_ID, betAmount: this._chooseCoin2, bet: this._choosePool, capitalType: 3 });
			}
			else {
				MoveingTips.popUp("请先点击选中一个仙剑");
			}
		}, this);
		this.view.resultNode.getComponent(ButtonPlus).addClick(() => {
			this.view.resultNode.active = false;
		}, this);
		this.view.rank.addClick(() => {
			FormMgr.open(UIConfig.BattleRoyaleRankPanel, { gameId: GAME_ID });
		}, this);
		this.view.openAward.addClick(() => {
			GameMgr.dataModalMgr.socketMar.send(GameMessageID.getDTSAward, { gameId: GAME_ID })
		}, this)
	}

	initNetEvents() {
		EventCenter.on("userXianShiChange", this.onXianShiChange, this);
		EventCenter.on('userShenShiChange', this.onXianShiChange, this)
		EventCenter.on(GameMessageID.GetMilitaryInfo, this.onGetMilitaryInfo, this);
		EventCenter.on(GameMessageID.MilitaryForecast, this.onMilitaryForecast, this);
		EventCenter.on(GameMessageID.MilitaryChangeRoom, this.onMilitaryChangeRoom, this);
		EventCenter.on(GameMessageID.updateNhInfo, this.onUpdateRoomDate, this);
		EventCenter.on(GameMessageID.updateNhStatus, this.onUpdateGameStatus, this);
		EventCenter.on(GameMessageID.updateGameDiyData, this.onUpdateGameDiyData, this);//fake
		EventCenter.on(GameMessageID.getDTSAward, this.onGetAward, this);//fake
	}

	onGetAward(data) {
		this.view.progress.string = `${(data.scheduleNow * 100).toFixed(3)}%`
		this.view.progressbar.progress = data.scheduleNow
		this._curData.schedule = data.scheduleNow
		FormMgr.open(UIConfig.GetRewardsTips, data.rewardInfo);
	}


	/*
	 * 获取房间信息
	 */
	onGetMilitaryInfo(data) {
		this._curData = data;
		let status = parseInt(data.status)
		if (data.periods) {
			this.periods = data.periods
		}
		status.toFixed()
		this._curData.status = status
		this.view.progress.string = (data.schedule * 100).toFixed(3) + "%"
		this.view.progressbar.progress = data.schedule
		// if (status < 2) return
		let fakeData = this._curData.fakeData;
		for (let key in this._curData.lhdRoomList) {
			let pool_node = this._poolNodeList[key];
			let room_id = parseInt(key);
			if (fakeData) {
				this.showPoolRoles(pool_node, this._curData.lhdRoomList[key], room_id, fakeData[key]);
			}
			else {
				this.showPoolRoles(pool_node, this._curData.lhdRoomList[key], parseInt(key), 0);
			}
		}
		//以推送的为基础
		if (data.history10Result) {
			this._history10Result = data.history10Result
			this.updateRecords(data.history10Result)
		} else {
			//推送的没有则以自己的为基础
			this.updateRecords(this._history10Result)
		}
		/* if (fakeData) {
			this.showBottomRoles(BOTTOM_MAX_ROLE);
		} */
	}

	/*
	 * 投入成功
	 */
	onMilitaryForecast(data: { type: number, amount: number, gameId: number, name: string, roomId: string, userId: string }) {
		// let idx = parseInt(data.roomId)
		let island = this._poolNodeList[parseInt(this._choosePool)]
		if (island && this.getMyPoolID() == null) {
			this.playInitAni(this.view.Bottom.position, island.position)
		}
	}

	playInitAni(from: cc.Vec3, to: cc.Vec3) {
		let len1 = from.clone().sub(cc.v3()).len()
		let len2 = cc.v3().sub(to).len()
		let speed = 500
		let role = this._rolePool.size() ? this._rolePool.get() : cc.instantiate(this.view.Role);
		role.position = from
		role.active = true
		this.view.moveP.addChild(role)
		role.getComponent(sp.Skeleton).setAnimation(0, Math.random() > 0.5 ? 'Yrun' : "Zrun", true)
		CocosHelper.runTweenSync(role,
			cc.tween(role)
				.to(len1 / speed, { position: cc.v3() })
				.call(() => {
					if (role.isValid) {
						if (to.x < 0) {
							role.getComponent(sp.Skeleton).setAnimation(0, 'Zrun', true)
						} else {
							role.getComponent(sp.Skeleton).setAnimation(0, 'Yrun', true)
						}
					}
				})
				.to(len2 / speed, { position: to })
				.call(() => {
					if (this.isValid) {
						role.getComponent(sp.Skeleton).setAnimation(0, 'Zidle', true)
						this._rolePool.put(role)
					}
				})
		)
	}

	/*
	 * 更换房间
	 */
	onMilitaryChangeRoom(data: { type: number, amount: number, gameId: number, name: string, roomId: string, userId: string }) {
		let before = this._poolNodeList[this._choosePool]
		this._choosePool = parseInt(data.roomId)
		let after = this._poolNodeList[this._choosePool]
		if (before && after) {
			this.playChangeAni(before.position, after.position)
		}
	}

	playChangeAni(from: cc.Vec3, to: cc.Vec3) {
		let len1 = from.clone().sub(to).len()
		let speed = 500
		let role = this._rolePool.size() ? this._rolePool.get() : cc.instantiate(this.view.Role);
		role.position = from
		role.active = true
		this.view.moveP.addChild(role)
		role.getComponent(sp.Skeleton).setAnimation(0, to.x < 0 ? 'Yrun' : "Zrun", true)
		CocosHelper.runTweenSync(role,
			cc.tween(role)
				.to(len1 / speed, { position: to })
				.call(() => {
					if (this.isValid) {
						role.getComponent(sp.Skeleton).setAnimation(0, 'Zidle', true)
						this._rolePool.put(role)
					}
				})
		)
	}

	/*
	 * 更新房间数据
	 */
	onUpdateRoomDate(data) {
		if (this.isAni) return
		if (this._curData && data.gameId == GAME_ID) {
			for (let room_id in this._curData.lhdRoomList) {
				let room = this._curData.lhdRoomList[room_id];
				if (room.hasOwnProperty(data.userId)) {
					room[data.userId] = null;
					delete room[data.userId];
				}
			}
			this._curData.lhdRoomList[data.roomId][data.userId] = {
				betAmount: data.betAmount,
				name: data.name,
				userId: data.userId,
			};
			if (data.userId != GameMgr.dataModalMgr.userInfo.userId) {
				let idx = parseInt(data.roomId)
				let t = this._poolNodeList[idx]
				if (t)
					this.playInitAni(this.view.Bottom.position, t.position)
			}
			this.onGetMilitaryInfo(this._curData);
		}
	}

	/*
	 * 更新游戏状态
	 */
	async onUpdateGameStatus(data) {
		if (this.isAni) return
		this._curData.endTime = data.endTime;
		this._curData.status = data.status;
		if (this._curData.status == 0) { // 禁止游戏状态
		}
		else if (this._curData.status == 1) { // 准备阶段(清空数据)
			this._curData = data;
			this.onGetMilitaryInfo(this._curData);
		}
		else if (this._curData.status == 2) { // 投入阶段
			this._curData.endTime = data.endTime;
		}
		else if (this._curData.status == 3) { // 结算阶段
			this.isAni = true
			// this._history10Result.unshift(data.roomIds)
			// if (this._history10Result.length > 10) {
			// 	this._history10Result.splice(10, this._history10Result.length - 10)
			// }
			this.showAttackAnimal(data.roomIds, () => {
				this.isAni = false
				// this.onXianShiChange()
				this.refrush()
				this.view.resultNode.children.forEach((node) => { node.active = false; });
				this.view.resultNode.active = true;
				let s = cc.find('_Node$Success', this.view.resultNode)
				s.active = true
				s.children.forEach(n => n.active = false)
				if (data.roomResult == 1) {// 胜利
					cc.find('win', this.view.resultNode).active = true
					this.view.Success.active = true;
					let p = cc.find('_Node$Success/success/lbpay', this.view.resultNode)
					let w = cc.find('_Node$Success/success/lbwin', this.view.resultNode)
					p.getComponent(cc.Label).string = `投入${data.betAmount}神石成功获得`
					w.getComponent(cc.Label).string = `[${data.winAmount}神石]`
					GameMgr.dataModalMgr.userInfo.shenShi += Number(data.winAmount);
				}
				else if (data.roomResult == 0) {  // 失败
					cc.find('_Node$Success', this.view.resultNode).active = true
					cc.find('lose', this.view.resultNode).active = true
					this.view.Fail.active = true;
				}
				else if (data.roomResult == 2) { // 未参加
					this.view.Draw.active = true;
				}
				let p = cc.find("_Node$Success/p", this.view.resultNode)
				let t1 = cc.find('_Node$Success/icon', this.view.resultNode)
				let t2 = cc.find('_Node$Success/icon2', this.view.resultNode)
				t1.active = false
				t2.active = false
				if (data.roomIds == 0) {
					t2.active = true
				} else {
					t1.active = true
				}
				if (data.roomResult != 2) {
					cc.find('title', this.view.resultNode).active = true
					p.active = true
					cc.find("_Node$Success/p/totalProgress", this.view.resultNode).getComponent(cc.Label).string = `当前初级聚灵丹进度:${(data.scheduleNow * 100).toFixed(3)}%`;
					cc.find("_Node$Success/p/addProgress", this.view.resultNode).getComponent(cc.Label).string = `初级聚灵丹进度增加:${(data.schedule * 100).toFixed(3)}%`;
					cc.find("_Node$Success/p/totalProgress2", this.view.resultNode).getComponent(cc.Label).string = `${(data.scheduleNow * 100).toFixed(3)}%`;
					cc.find("_Node$Success/p/bar", this.view.resultNode).getComponent(cc.ProgressBar).progress = data.scheduleNow;
				} else {
					cc.find('lose', this.view.resultNode).active = true
					p.active = false
				}
			});
		}
	}

	/*
	 * 房间假数据
	 */
	onUpdateGameDiyData(data) {
		if (this._curData) {
			this._curData.fakeData = data;
			this.onGetMilitaryInfo(this._curData);
		}
	}

	onXianShiChange() {
		// if(this.isAni) return
		this.view.myCoin.string = GameMgr.dataModalMgr.userInfo.shenShi.toString();
		this.view.myReserve.string = GameMgr.dataModalMgr.userInfo.xianShi.toString();
		// this.view.myReserve.string = GameMgr.dataModalMgr.userInfo.puyu.toString();
	}

	showSelectNode(show: boolean) {
		this.view.selectNode.active = show;
		// this.view.select.getComponent(cc.Sprite).spriteFrame = this.arrow_list[show? 0:1];
	}

	onSelectCoin(event, param) {
		this._chooseCoin = parseFloat(param);
		this.view.forecastLabel.string = `${this._chooseCoin}`;
		this.showSelectNode(false);
		this.view.selectbg.setPosition(this.view.selectbg.x, event.target.position.y)
	}

	onSelectCoin2(event, param) {
		this._chooseCoin2 = parseFloat(param);
		this.view.forecastLabel2.string = `${this._chooseCoin2}`;
		this.view.selectNode2.active = false
		this.view.selectbg2.setPosition(this.view.selectbg2.x, event.target.position.y)
	}

	showBottomRoles(count) {
		for (let i = this.view.Bottom.children.length - 1; i >= 0; --i) {
			let node = this.view.Bottom.children[i];
			this._rolePool.put(node);
		}
		for (let i = 0; i < BOTTOM_MAX_ROLE; ++i) {
			let node = this._rolePool.size() ? this._rolePool.get() : cc.instantiate(this.view.Role);
			node.parent = this.view.Bottom;
			let x = Math.random() * 600 - 300;
			let y = Math.random() * 30 - 15;
			node.setPosition(x, y);
			node.active = true;
		}
	}

	/**
	 * 显示城池中角色
	 */
	showPoolRoles(poolNode, data, pool_id, fakeCoin) {
		let content = cc.find("Content", poolNode);
		let bet_count = 0;
		let user_id = GameMgr.dataModalMgr.userInfo.userId;
		let me_in = false;
		let me_coin = 0;
		let role_count = 0;
		for (let key in data) {
			++role_count;
			let item = data[key];
			bet_count += item.betAmount;
			if (user_id == item.userId) {
				me_in = true;
				me_coin = item.betAmount;
			}
		}
		if (role_count > POOL_MAX_ROLE) {
			role_count = POOL_MAX_ROLE;
		}
		else if (fakeCoin > 0) {
			role_count = POOL_MAX_ROLE;
			bet_count += fakeCoin;
		}

		if (role_count < content.children.length) {
			let sub_count = content.children.length - role_count;
			while (sub_count && content.children.length > 0) {
				let node = content.children[content.children.length - 1];
				this._rolePool.put(node);
				--sub_count;
			}
		}
		else if (role_count > content.children.length) {
			let add_count = role_count - content.children.length;
			while (add_count) {
				--add_count;
				let node = this._rolePool.size() ? this._rolePool.get() : cc.instantiate(this.view.Role);
				node.parent = content;
				let x = Math.random() * 90 - 45;
				let y = Math.random() * 200 - 100;
				node.setPosition(x, y);
				node.active = true;
			}
		}

		cc.find("Total/Coin", poolNode).getComponent(cc.Label).string = bet_count.toString();
		let me_node = poolNode.getChildByName("Me");
		let light_node = poolNode.getChildByName("sword");
		let ani = light_node.getComponent(sp.Skeleton)
		if (me_in) {
			me_node.active = true;
			ani.setAnimation(0, pool_id.toString() == '0' ? 'idleLChecked' : 'idleHChecked', true)
			me_node.getChildByName("Coin").getComponent(cc.Label).string = me_coin.toString();
			this._choosePool = pool_id;
		}
		else {
			me_node.active = false;
			if (this._choosePool != null && this._choosePool == pool_id) {
				ani.setAnimation(0, pool_id.toString() == '0' ? 'idleLChecked' : 'idleHChecked', true)
			}
			else {
				ani.setAnimation(0, pool_id.toString() == '0' ? 'idleL' : 'idleH', true)
			}
		}
	}

	updateRecords(data) {
		this.view.record10.children.forEach(c => {
			c.active = false
		})
		let r = []
		for (const key in data) {
			r.push(parseInt(data[key]))
		}
		r = r.reverse()
		for (let index = 0; index < this.view.record10.children.length; index++) {
			const element = this.view.record10.children[index];
			let d = r[index]
			if (d == 0 || d == 1) {
				element.active = true
				let l = element.getChildByName('l')
				let r = element.getChildByName('r')
				if (d == 0) {
					l.position = cc.v3(-58, 0)
					r.position = cc.v3(58, 0)
				} else {
					r.position = cc.v3(-58, 0)
					l.position = cc.v3(58, 0)
				}
			} else {
				element.active = false
			}
		}
	}

	/**
	 * 播放攻击动画
	 */
	showAttackAnimal(winpool: number, fn) {
		FormMgr.open(UIConfig.XiuXianYaYunGamePanel, { type: winpool, period: this.periods })
		EventCenter.once(GameMessageID.XXYY_END, () => {
			fn()
		}, this)
		// this.scheduleOnce(() => {
		// 	fn();
		// }, 1);
	}

	/**
	 * 点击城池
	 */
	onChoosePool(event, param) {
		let pool_id = parseInt(param);
		if (this._curData) {
			let my_pool_id = this.getMyPoolID();
			if (this._choosePool == null || my_pool_id == null) {
				this._poolNodeList.forEach((node, i) => {
					this.choosePool(node, false);
				});
				this.choosePool(event.target.parent, true);
				this._choosePool = pool_id;
			}
			else {
				if (this._choosePool != pool_id) {
					GameMgr.dataModalMgr.socketMar.send(GameMessageID.MilitaryChangeRoom, { gameId: GAME_ID, bet: pool_id, });
				}
			}
		}
		else {
			MoveingTips.popUp("状态不对");
		}
	}

	getMyPoolID() {
		let me_pool_id = null;
		if (this._curData) {
			let userid = GameMgr.dataModalMgr.userInfo.userId;
			for (let key in this._curData.lhdRoomList) {
				let room = this._curData.lhdRoomList[key];
				if (room[userid] && room[userid].betAmount) {
					me_pool_id = key;
					break
				}
			}
		}
		return me_pool_id;
	}

	/**
	 * 选择城池
	 */
	choosePool(poolNode: cc.Node, show: boolean) {
		let lightNode = poolNode.getChildByName("sword");
		let ani = lightNode.getComponent(sp.Skeleton)
		if (show) {
			ani.setAnimation(0, this._poolNodeList[0] == poolNode ? 'idleLChecked' : 'idleHChecked', true)
		} else {
			ani.setAnimation(0, this._poolNodeList[0] == poolNode ? 'idleL' : 'idleH', true)
		}
		if (this.getMyPoolID() != null) {
			let meNode = poolNode.getChildByName("Me");
			meNode.active = show;
			// meNode.getChildByName("Coin").getComponent(cc.Label).string = "000"; // TODO 设置金币数量
		}
	}

	showDrallCall() {
		this.schedule(() => {
			cc.log("draw call:", cc.renderer.drawCalls);
		}, 1);
	}

	clockUpdate() {
		if (this._curData) { // 投入阶段
			switch (this._curData.status) {
				case 0:
					this.view.Clock.string = `维护中`;
					break
				case 1:
					this.view.Clock.string = `准备中`;
					break
				case 2:
					let sec = Math.floor((this._curData.endTime + GameMgr.dataModalMgr.serverDiff - Date.now()) / 1000);
					if (sec < 0) { sec = 0; }
					if (sec >= 0 && sec < 10) {
						SoundMgr.inst.playEffect("Sounds/countdown");
					}
					this.view.Clock.string = `${sec}`;
					break
				case 3:
					this.view.Clock.string = `结算中`;
					break

			}
			// this.view.Clock.node.parent.active = true;
		}
		// else {
		// 	this.view.Clock.node.parent.active = false;
		// }
	}
}

