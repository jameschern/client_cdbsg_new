/*
 * 大逃杀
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
import BattleRoyalePanel_Auto from "../../../../AutoScripts/BattleRoyalePanel_Auto";

const { ccclass, property } = cc._decorator;
const GAME_ID = 1; // 游戏ID
const POOL_MAX_ROLE = 10; // 城池最多角色数量
const BOTTOM_MAX_ROLE = 20; // 底部最多角色数量
const POOL_NAME_LIST = ['[魔君出击]', '[玄冰崖]', '[琥珀岭]', '[涌泉嶂]', '[鹤栖龛]', '[灵墟坞]'];
@ccclass
export default class BattleRoyalePanel extends UIWindow {
	@property(BattleRoyalePanel_Auto)
	view: BattleRoyalePanel_Auto;
	@property([cc.SpriteFrame])
	arrow_list: cc.SpriteFrame[] = [];

	_curData = null;
	_chooseCoin = 1; // 默认选择金币
	_chooseCoin2 = 1; // 默认选择神石
	_choosePool = null;
	_rolePool = new cc.NodePool();
	_itemPool = new cc.NodePool();
	_poolNodeList: cc.Node[];
	_currentProgress: number = 0
	isAni: boolean = false

	onLoad() {
		this._poolNodeList = [this.view.Pool0, this.view.Pool1, this.view.Pool2, this.view.Pool3, this.view.Pool4, this.view.Pool5,];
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
		window['battletest'] = this
	}

	onEnable() {
		SoundMgr.inst.stopBGM();
		SoundMgr.inst.playBGM("Sounds/city");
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
			FormMgr.open(UIConfig.BattleRoyaleRecordPanel);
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
				MoveingTips.popUp("请先点击选中一个岛");
			}
		}, this);

		this.view.forecast2.addClick(() => {
			if (this.isAni) return
			if (this._choosePool != null) {
				GameMgr.dataModalMgr.socketMar.send(GameMessageID.MilitaryForecast, { gameId: GAME_ID, betAmount: this._chooseCoin2, bet: this._choosePool, capitalType: 3 });
			}
			else {
				MoveingTips.popUp("请先点击选中一个岛");
			}
		}, this);
		this.view.resultNode.getComponent(ButtonPlus).addClick(() => {
			this.view.resultNode.active = false;
			this.view.resultNode.children.forEach((node) => { node.active = false; });
		}, this);
		this.view.rank.addClick(() => {
			FormMgr.open(UIConfig.BattleRoyaleRankPanel, { gameId: GAME_ID });
		}, this);

		this.view.openAward.addClick(() => {
			// this.view.awardNode.active = !this.view.awardNode.active
			GameMgr.dataModalMgr.socketMar.send(GameMessageID.getDTSAward, { gameId: GAME_ID })
		}, this)
		// this.view.getAward.addClick(() => {
		// }, this)
	}

	onGetAward(data) {
		this.view.progress.string = `${(data.scheduleNow * 100).toFixed(3)}%`
		this.view.progressbar.progress = data.scheduleNow
		this._currentProgress = data.scheduleNow
		this._curData.schedule = data.scheduleNow
		FormMgr.open(UIConfig.GetRewardsTips, data.rewardInfo);
	}

	initNetEvents() {
		EventCenter.on("userXianShiChange", this.onXianShiChange, this);
		EventCenter.on('userShenShiChange', this.onXianShiChange, this)
		EventCenter.on(GameMessageID.GetMilitaryInfo, this.onGetMilitaryInfo, this);
		EventCenter.on(GameMessageID.MilitaryForecast, this.onMilitaryForecast, this);
		EventCenter.on(GameMessageID.MilitaryChangeRoom, this.onMilitaryChangeRoom, this);
		EventCenter.on(GameMessageID.updateRoomDate, this.onUpdateRoomDate, this);
		EventCenter.on(GameMessageID.updateGameStatus, this.onUpdateGameStatus, this);
		EventCenter.on(GameMessageID.updateGameDiyData, this.onUpdateGameDiyData, this);//fake
		EventCenter.on(GameMessageID.getDTSAward, this.onGetAward, this);//fake
	}


	/*
	 * 获取房间信息
	 */
	onGetMilitaryInfo(data) {
		this._curData = data;
		// this._choosePool = this.getMyPoolID()
		let status = parseInt(data.status)
		status.toFixed()
		this._curData.status = status
		this._curData.endTime = parseInt(this._curData.endTime)
		this.view.progress.string = ((data.schedule ?? this._currentProgress) * 100).toFixed(3) + "%"
		this.view.progressbar.progress = (data.schedule ?? this._currentProgress)
		// if (status < 2) return
		let fakeData = this._curData.fakeData;
		for (let key in this._curData.roomList) {
			let pool_node = this._poolNodeList[key];
			let room_id = parseInt(key);
			if (fakeData) {
				this.showPoolRoles(pool_node, this._curData.roomList[key], room_id, fakeData[key]);
			}
			else {
				this.showPoolRoles(pool_node, this._curData.roomList[key], parseInt(key), 0);
			}
		}
		/* if (fakeData) {
			this.showBottomRoles(BOTTOM_MAX_ROLE);
		} */
	}

	/*
	 * 投入成功
	 */
	onMilitaryForecast(data: { type: number, amount: number, gameId: number, name: string, roomId: string, userId: string }) {
		let idx = parseInt(data.roomId)
		let island = this._poolNodeList[idx]
		//魔王不需要小人
		if (island && data.roomId != '0' && this.getMyPoolID() == null) {
			this.playFlyAni(this.view.Bottom.position, island.position)
		}
	}

	playFlyAni(from: cc.Vec3, to: cc.Vec3) {
		let len = from.clone().sub(to).len()
		let role = this._rolePool.size() ? this._rolePool.get() : cc.instantiate(this.view.Role);
		let bg = this.view.flyNode
		role.position = from
		role.active = true
		bg.addChild(role)
		CocosHelper.runTweenSync(role, cc.tween(role).to(len / 700, { position: to }).call(() => { this.isValid && this._rolePool.put(role) }))
	}

	/*
	 * 更换房间
	 */
	onMilitaryChangeRoom(data: { type: number, amount: number, gameId: number, name: string, roomId: string, userId: string }) {
		let before = this._poolNodeList[this._choosePool]
		let beforeIdx = this._choosePool
		this._choosePool = parseInt(data.roomId)
		let after = this._poolNodeList[this._choosePool]
		if (before && after) {
			if (this._choosePool == 0 || beforeIdx == 0) {

			} else {
				this.playFlyAni(before.position, after.position)
			}
		}
	}

	/*
	 * 更新房间数据
	 */
	onUpdateRoomDate(data) {
		if (this.isAni) return
		if (this._curData && data.gameId == GAME_ID) {
			if (data.roomId == '0') {
				//魔王同时存在不用清除
			} else {
				//清除其他岛的数据
				for (let room_id in this._curData.roomList) {
					//魔王同时存在不用清除
					if (room_id == '0') continue
					let room = this._curData.roomList[room_id];
					if (room.hasOwnProperty(data.userId)) {
						room[data.userId] = null;
						delete room[data.userId];
					}
				}
			}
			this._curData.roomList[data.roomId][data.userId] = {
				betAmount: data.betAmount,
				name: data.name,
				userId: data.userId,
			};
			if (data.userId != GameMgr.dataModalMgr.userInfo.userId) {
				let idx = parseInt(data.roomId)
				if (idx != 0) {
					let t = this._poolNodeList[idx]
					if (t)
						this.playFlyAni(this.view.Bottom.position, t.position)
				}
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
			let sadd = parseFloat(data.mwRoomSettleInfo.scheduleAdd ?? 0)
			let s2add = parseFloat(data.roomSettleInfo.scheduleAdd ?? 0)
			let sTotalAdd = sadd + s2add
			let sNow = parseFloat(data.mwRoomSettleInfo.scheduleNow ? data.mwRoomSettleInfo.scheduleNow : (data.roomSettleInfo.scheduleNow ?? this.view.progressbar.progress))
			this._currentProgress = sNow
			let normalPool = this.getMyPoolID()
			let n = data.roomIds.length == 5 ? this.view.AllAttackBefore : this.view.normalAttackBefore
			n.active = true
			let lb = n.getChildByName("bg_attack")
			CocosHelper.runTweenSync(n, cc.tween(lb).to(0.3, { scale: 1.1 }).to(0.3, { scale: 1 }).to(0.3, { scale: 1.1 }).to(0.3, { scale: 1 }))
			SoundMgr.inst.playEffect("Sounds/countend");
			await CocosHelper.runTweenSync(n, cc.tween().delay(2).call(() => {
				n.isValid && (n.active = false)
			}))
			this.showAttackAnimal(data.roomIds, () => {
				this.isAni = false
				this.refrush()
				// this.onXianShiChange()
				this.view.resultNode.children.forEach((node) => { node.active = false; });
				this.view.resultNode.active = true;
				this.view.bg_r.active = true
				let showNode = null
				//如果有5个 则是出魔王
				if (data.roomIds.length == 5) {
					this.view.bg_all.active = true
					showNode = this.view.all
					if (data.mwRoomSettleInfo.roomResult == 1) {
						GameMgr.dataModalMgr.userInfo.shenShi += Number(data.mwRoomSettleInfo.winAmount);
					}
				} else {
					if (data.roomSettleInfo.roomResult == 0) { // 失败 就是出普通了
						showNode = this.view.Fail
					}
					else if (data.roomSettleInfo.roomResult == 1) { // 胜利
						showNode = this.view.Success
						// let xianShi = GameMgr.dataModalMgr.userInfo.xianShi;
						GameMgr.dataModalMgr.userInfo.shenShi += Number(data.roomSettleInfo.winAmount);
					} else {
						showNode = this.view.Fail
					}
				}
				if (data.mwRoomSettleInfo.roomResult == 2 && data.roomSettleInfo.roomResult == 2) { // 未参加
					showNode = this.view.Draw
					showNode.active = true
					return
				}
				if (showNode) {
					showNode.active = true
					cc.find("otherjoin", showNode).getComponent(cc.Label).string = `我投入${normalPool == null ? "" : POOL_NAME_LIST[normalPool]}`;
					cc.find("Join", showNode).getComponent(cc.Label).string = `x${data.roomSettleInfo.betAmount ?? 0}`;
					cc.find("Gain", showNode).getComponent(cc.Label).string = `x${this.view.bg_all.active == true ? (data.mwRoomSettleInfo.winAmount ?? 0) : (data.roomSettleInfo.winAmount ?? 0)}`;
					cc.find("mojoin", showNode).getComponent(cc.Label).string = `x${data.mwRoomSettleInfo.betAmount ?? 0}`;
					cc.find("totalProgress", showNode).getComponent(cc.Label).string = `当前初级聚灵丹进度:${(sNow * 100).toFixed(3)}%`;
					cc.find("addProgress", showNode).getComponent(cc.Label).string = `初级聚灵丹进度增加:${(sTotalAdd * 100).toFixed(3)}%`;
					cc.find("totalProgress2", showNode).getComponent(cc.Label).string = `${(sNow * 100).toFixed(3)}%`;
					cc.find("bar", showNode).getComponent(cc.ProgressBar).progress = sNow;

					let s = cc.find("lbSuccess", showNode)
					let ary = []
					for (let index = 0; index < data.roomIds.length; index++) {
						const element = data.roomIds[index];
						ary.push(POOL_NAME_LIST[element])
					}
					if (s) {
						s.getComponent(cc.Label).string = `本次雷罚袭击了${ary.join('、')}`
					}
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
			let y = Math.random() * 80 - 40;
			node.setPosition(x, y);
			// node.scale = 0.6;
			node.active = true;
		}
		/* let exist_count = this.view.Bottom.children.length;
		if (count > BOTTOM_MAX_ROLE) {
			count = BOTTOM_MAX_ROLE;
		}
		if (count > exist_count) {
			for (let i = 0; i < count-exist_count; ++i) {
				let node = this._rolePool.size()? this._rolePool.get():cc.instantiate(this.view.Role);
				node.parent = this.view.Bottom;
				let x = Math.random()*600-300;
				let y = Math.random()*80-40;
				node.setPosition(x, y);
				node.scale = 0.6;
				node.active = true;
			}
		}
		else if (count < exist_count) {
			for (let i = 0; i < exist_count-count; ++i) {
				if (this.view.Bottom.children.length > 0) {
					let last_node = this.view.Bottom.children[this.view.Bottom.children.length-1];
					this._rolePool.put(last_node);
				}
			}
		} */
	}

	/**
	 * 显示城池中角色
	 */
	showPoolRoles(poolNode, data, pool_id, fakeCoin) {
		let bet_count = 0;
		let content = cc.find("Content", poolNode);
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

		if (role_count < content.children.length && pool_id != '0') {
			let sub_count = content.children.length - role_count;
			while (sub_count && content.children.length > 0) {
				let node = content.children[content.children.length - 1];
				this._rolePool.put(node);
				--sub_count;
			}
		}
		else if (role_count > content.children.length && pool_id != '0') {
			let add_count = role_count - content.children.length;
			while (add_count) {
				--add_count;
				let node = this._rolePool.size() ? this._rolePool.get() : cc.instantiate(this.view.Role);
				node.parent = content;
				let x = Math.random() * 70 - 35;
				let y = Math.random() * 20 - 10;
				node.setPosition(x, y);
				node.active = true;
				// node.setScale(0.6);
			}
		}

		cc.find("Total/Coin", poolNode).getComponent(cc.Label).string = bet_count.toFixed(1);
		let me_node = poolNode.getChildByName("Me");
		let light_node = poolNode.getChildByName("Light");
		if (me_in) {
			me_node.active = true;
			light_node.active = true;
			me_node.getChildByName("Coin").getComponent(cc.Label).string = me_coin.toFixed(1);
		}
		else {
			me_node.active = false;
			me_node.getChildByName("Coin").getComponent(cc.Label).string = me_coin.toFixed(1);
			if (this._choosePool != null && this._choosePool == pool_id) {
				light_node.active = true;
			}
			else {
				light_node.active = false;
			}
		}
	}

	randInt(min: number, max: number) {
		return Math.floor(Math.random() * (max - min + 1)) + min;
	}

	diffRandInt(min: number, max: number, v: number) {
		while (1) {
			let r = this.randInt(min, max)
			if (r != v) return r
		}
	}

	getWinPoolIdx(result: number[]) {
		let idxs = [1, 2, 3, 4, 5]
		for (let index = 0; index < idxs.length; index++) {
			const element = idxs[index];
			if (!result.includes(element)) {
				return element
			}
		}
		return -1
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
	/**
	 * 播放攻击动画
	 */
	showAttackAnimal(result: number[], fn) {
		let dis = 200
		if (result.length <= 2) {
			let r = this.randInt(1, 5)
			let start = this._poolNodeList[r]
			r = this.diffRandInt(1, 5, r)
			let s1 = this._poolNodeList[r]
			r = this.diffRandInt(1, 5, r)
			let s2 = this._poolNodeList[r]
			let e1 = this._poolNodeList[result[0]]
			this.view.cloudAni.node.position = start.position.add(cc.v3(0, dis))
			this.view.cloudAni.node.active = true
			this.view.cloudAni.setAnimation(0, 'Hidle', true)
			//随机移动3个 攻击
			let twe = cc.tween(this.view.cloudAni.node)
				.to(1, { position: s1.position.add(cc.v3(0, dis)) })
				.to(1, { position: s2.position.add(cc.v3(0, dis)) })
				.to(1, { position: e1.position.add(cc.v3(0, dis)) }).call(() => {
					this.view.cloudAni.setAnimation(0, 'Hattack', true)
					SoundMgr.inst.playEffect("Sounds/light1");
				}).delay(1).call(() => {
					this.view.cloudAni.setAnimation(0, 'Hidle', true)
				})
			//有第二个则添加到后面
			if (result[1]) {
				let e2 = this._poolNodeList[result[1]]
				twe = twe.to(1, { position: e2.position.add(cc.v3(0, dis)) }).call(() => {
					this.view.cloudAni.setAnimation(0, 'Hattack', true)
					SoundMgr.inst.playEffect("Sounds/light1");
				}).delay(1)
			}
			CocosHelper.runTweenSync(
				this.view.cloudAni.node,
				twe.call(() => {
					//攻击结束隐藏
					this.view.cloudAni.node.active = false
					this.flyCoin(result, this.getWinPoolIdxs(result), fn)
				})
			)
		} else if (result.length == 4) {
			let win = this.getWinPoolIdx(result)
			let r = this.randInt(1, 5)
			let start = this._poolNodeList[r]
			r = this.diffRandInt(1, 5, r)
			let s1 = this._poolNodeList[r]
			r = this.diffRandInt(1, 5, r)
			let s2 = this._poolNodeList[r]
			let e1 = this._poolNodeList[win]
			this.view.cloudAni.node.position = start.position.add(cc.v3(0, dis))
			this.view.cloudAni.setAnimation(0, 'Cidle', true)
			this.view.cloudAni.node.active = true
			//随机移动3个 攻击
			let twe = cc.tween(this.view.cloudAni.node)
				.to(1, { position: s1.position.add(cc.v3(0, dis)) })
				.to(1, { position: s2.position.add(cc.v3(0, dis)) })
				.to(1, { position: e1.position.add(cc.v3(0, dis)) }).call(() => {
					this.view.cloudAni.setAnimation(0, 'Cattack', true)
					SoundMgr.inst.playEffect("Sounds/light1");
				}).delay(1)
			CocosHelper.runTweenSync(
				this.view.cloudAni.node,
				twe.call(() => {
					//攻击结束隐藏
					this.view.cloudAni.node.active = false
					this.flyCoin(result, [win], fn)
				})
			)
		} else if (result.length == 5) {
			this.view.devilSkillAni.setAnimation(0, "skill", false)
			SoundMgr.inst.playEffect("Sounds/devil");
			this.view.devilSkillAni.setCompleteListener(() => {
				this.view.devilSkillAni.setCompleteListener(null)
				this.view.devilSkillAni.setAnimation(0, "idle", true)
				this.flyCoin(result, [0], fn)
			})
		} else {
			this.scheduleOnce(() => {
				fn();
			}, 1);
		}
	}

	flyCoin(from: number[], to: number[], fn: Function) {
		for (let i = 0; i < from.length; i++) {
			const f = from[i];
			for (let j = 0; j < to.length; j++) {
				const t = to[j];
				for (let c = 0; c < 3; c++) {
					let inst = this._itemPool.get() ?? cc.instantiate(this.view.itemInst)
					inst.position = this._poolNodeList[f].position
					let target = this.view.flyCoin.children[t].position
					inst.active = true
					this.view.flyCoin.addChild(inst)
					CocosHelper.runTweenSync(inst, cc.tween(inst).delay(0.1 * c).to(0.5, { position: target }).call(() => {
						this._itemPool.put(inst)
						if ((i == from.length - 1) && (j == to.length - 1) && (c == 2)) {
							fn && fn()
							console.log("call fly end")
						}
					}))
				}
			}
		}
	}

	chooseDevil(isShow: boolean) {
		let pool = this._poolNodeList[0]
		let d = pool.getChildByName('devil')
		if (d) {
			let ani = d.getComponent(sp.Skeleton)
			let targetAni = isShow ? 'idle-checked2' : 'idle'
			if (ani.animation != targetAni)
				ani.setAnimation(0, targetAni, true)
		}
	}

	/**
	 * 点击城池
	 */
	onChoosePool(event, param) {
		let pool_id = parseInt(param);
		if (this._curData) {
			if (pool_id == 0) {
				this._poolNodeList.forEach((node, i) => {
					let show = this.getMyPoolID()
					this.choosePool(node, show == i.toString());
				});
				this._choosePool = pool_id
				this.choosePool(event.target.parent, true)
				// this.chooseDevil(true)
				return
			}
			let my_pool_id = this.getMyPoolID();
			if (this._choosePool == null || my_pool_id == null) {
				//取消选中
				this._poolNodeList.forEach((node, i) => {
					this.choosePool(node, false);
				});
				this.choosePool(event.target.parent, true);
				this._choosePool = pool_id;
			}
			else {
				if (this._choosePool == 0 && param == this.getMyPoolID()) {
					this.choosePool(event.target.parent, true);
					this._choosePool = pool_id;
				} else if (this._choosePool != pool_id) {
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
			for (let key in this._curData.roomList) {
				if (key == '0') continue
				let room = this._curData.roomList[key];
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
		//魔王的单独设置
		if (poolNode == this._poolNodeList[0]) {
			this.chooseDevil(show)
		} else {
			let lightNode = poolNode.getChildByName("Light");
			lightNode.active = show;
		}
		if (this.getMyPoolID() != null) {
			let meNode = poolNode.getChildByName("Me");
			meNode.active = show;
			// meNode.getChildByName("Coin").getComponent(cc.Label).string = "000"; // TODO 设置金币数量
		}
	}

	//是否给魔王投入了
	isBetPool0() {
		if (this._curData) {
			let userid = GameMgr.dataModalMgr.userInfo.userId;
			let room = this._curData.roomList['0'];
			return room[userid] && room[userid].betAmount
		}
		return false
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

