/*
 * 逐鹿雄关（守卫城池）
 */
import GuardCityPanel_Auto from "../../../../AutoScripts/GuardCityPanel_Auto";
import ButtonPlus from "../../../../Common/Components/ButtonPlus";
import FormMgr from "../../../../Manager/FormMgr";
import UIConfig from "../../../../UIConfig";
import ListUtil from "../../../../Common/Components/ListUtil";
import { ModalType } from "../../../../Common/Struct";
import { ModalOpacity } from "../../../../Common/SysDefine";
import { UIWindow } from "../../../../Common/UIForm";
import GameMgr from "../../../../Manager/GameMgr";
import { EventCenter } from "../../../../Net/EventCenter";
import CocosHelper from "../../../../Utils/CocosHelper";
import { GameMessageID } from "../../../../Net/GameMessageID";
import MoveingTips from "../../../../UIScript/alert/MoveingTips";
import SoundMgr from "../../../../Manager/SoundMgr";

const { ccclass, property } = cc._decorator;
const GAME_ID = 1; // 游戏ID
const POOL_MAX_ROLE = 10; // 城池最多角色数量
const BOTTOM_MAX_ROLE = 20; // 底部最多角色数量

@ccclass
export default class GuardCityPanel extends UIWindow {
	@property(GuardCityPanel_Auto)
	view: GuardCityPanel_Auto;
	@property([cc.SpriteFrame])
	arrow_list: cc.SpriteFrame[] = [];

    _curData = null;
	_chooseCoin = 10; // 默认选择金币
	_choosePool = null;
	_rolePool = new cc.NodePool();
	_namePool = new cc.NodePool();
	_poolNodeList = [];

    onLoad() {
		this._poolNodeList = [ this.view.Pool1, this.view.Pool2, this.view.Pool3, this.view.Pool4, this.view.Pool5, ];
        this.bindBtnEvents();
        this.initNetEvents();
		this.onXianShiChange();
		this.view.forecastLabel.string = `x${this._chooseCoin} 参与游戏`;
		this.refrush();
		this.schedule(this.clockUpdate.bind(this), 1/20);
		/* this.schedule(() => {
			this.showBottomRoles(BOTTOM_MAX_ROLE);
		}, 1); */
		this.showBottomRoles(BOTTOM_MAX_ROLE);
	}

	onEnable () {
		SoundMgr.inst.stopBGM();
		SoundMgr.inst.playBGM("Sounds/city");
	}
	
	onDisable () {
		SoundMgr.inst.stopBGM();
		SoundMgr.inst.playBGM("Sounds/login");
	}

	refrush () {
		this._poolNodeList.forEach((node) => { this.choosePool(node, false); });
		GameMgr.dataModalMgr.socketMar.send(GameMessageID.GetMilitaryInfo, { gameId: GAME_ID });
	}

    start() {
        this.modalType = new ModalType(ModalOpacity.OpacityHalf, false);
		/* this.scheduleOnce(() => { this.showReward(); }, 2); */
    }

    bindBtnEvents() {
		this.view.close.addClick(() => {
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
			FormMgr.open(UIConfig.GuardCityRecrodPanel);
		}, this);
		this.view.select.addClick(() => {
			this.showSelectNode(!this.view.selectNode.active);
		}, this);
		this.view.forecast.addClick(() => {
			if (this._choosePool != null) {
				GameMgr.dataModalMgr.socketMar.send(GameMessageID.MilitaryForecast, { gameId: GAME_ID, betAmount: this._chooseCoin, bet: this._choosePool, });
			}
			else {
				MoveingTips.popUp("请先点击选中一个城池");
			}
		}, this);
		this.view.resultNode.getComponent(ButtonPlus).addClick(() => {
			this.view.resultNode.active = false;
			this.view.resultNode.children.forEach((node) => { node.active = false; });
		}, this);
	}

    initNetEvents() {
        EventCenter.on("userXianShiChange", this.onXianShiChange, this);
		EventCenter.on(GameMessageID.GetMilitaryInfo, this.onGetMilitaryInfo, this);
		EventCenter.on(GameMessageID.MilitaryForecast, this.onMilitaryForecast, this);
		EventCenter.on(GameMessageID.MilitaryChangeRoom, this.onMilitaryChangeRoom, this);
		EventCenter.on(GameMessageID.updateRoomDate, this.onUpdateRoomDate, this);
		EventCenter.on(GameMessageID.updateGameStatus, this.onUpdateGameStatus, this);
		EventCenter.on(GameMessageID.updateGameDiyData, this.onUpdateGameDiyData, this);
    }

	/*
	 * 获取房间信息
	 */
	onGetMilitaryInfo (data) {
		this._curData = data;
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
	onMilitaryForecast (data) {
	}

	/*
	 * 更换房间
	 */
	onMilitaryChangeRoom (data) {
	}

	/*
	 * 更新房间数据
	 */
	onUpdateRoomDate (data) {
		if (this._curData && data.gameId == GAME_ID) {
			for (let room_id in this._curData.roomList) {
				let room = this._curData.roomList[room_id];
				if (room.hasOwnProperty(data.userId)) {
					room[data.userId] = null;
					delete room[data.userId];
				}
			}
			this._curData.roomList[data.roomId][data.userId] = {
				betAmount: data.betAmount,
				name: data.name,
				userId: data.userId,
			};
			this.onGetMilitaryInfo(this._curData);
		}
	}

	/*
	 * 更新游戏状态
	 */
	onUpdateGameStatus (data) {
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
			this.showAttackAnimal(this._poolNodeList[data.roomIds[0]], () => {
				this.view.resultNode.children.forEach((node) => { node.active = false; });
				this.view.resultNode.active = true;
				if (data.roomResult == 0) { // 失败
					this.view.Fail.active = true;
					cc.find("Join", this.view.Fail).getComponent(cc.Label).string = `x${data.betAmount}`;
					cc.find("Gain", this.view.Fail).getComponent(cc.Label).string = `x${data.winAmount}`;
				}
				else if (data.roomResult == 1) { // 胜利
					this.view.Success.active = true;
					cc.find("Join", this.view.Success).getComponent(cc.Label).string = `x${data.betAmount}`;
					cc.find("Gain", this.view.Success).getComponent(cc.Label).string = `x${data.winAmount}`;
					let xianShi = GameMgr.dataModalMgr.userInfo.xianShi;
					GameMgr.dataModalMgr.userInfo.xianShi += Number(data.winAmount);
					/* EventCenter.emit(GameMessageID.UPDATE_USER_CAPITAL, {
						capitalType: 2,
						balance: xianShi+Number(data.winAmount),
					}); */
				}
				else if (data.roomResult == 2) { // 未参加
					this.view.Draw.active = true;
					cc.find("Gain", this.view.Draw).getComponent(cc.Label).string = `x${data.allLoseAmount}`;
				}
			});
		}
	}

	/*
	 * 房间假数据
	 */
	onUpdateGameDiyData (data) {
		if (this._curData) {
			this._curData.fakeData = data;
			this.onGetMilitaryInfo(this._curData);
		}
	}

	onXianShiChange () {
		this.view.myCoin.string = GameMgr.dataModalMgr.userInfo.xianShi.toString();
		// this.view.myReserve.string = GameMgr.dataModalMgr.userInfo.puyu.toString();
	}

	showSelectNode (show: boolean) {
		this.view.selectNode.active = show;
		this.view.select.getComponent(cc.Sprite).spriteFrame = this.arrow_list[show? 0:1];
	}

	onSelectCoin (_, param) {
		this._chooseCoin = parseInt(param);
		this.view.forecastLabel.string = `x${this._chooseCoin} 参与游戏`;
		this.showSelectNode(false);
	}

	showBottomRoles (count) {
		for (let i = this.view.Bottom.children.length-1; i >= 0; --i) {
			let node = this.view.Bottom.children[i];
			this._rolePool.put(node);
		}
		for (let i = 0; i < BOTTOM_MAX_ROLE; ++i) {
			let node = this._rolePool.size()? this._rolePool.get():cc.instantiate(this.view.Role);
			node.parent = this.view.Bottom;
			let x = Math.random()*600-300;
			let y = Math.random()*80-40;
			node.setPosition(x, y);
			node.scale = 0.6;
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
	showPoolRoles (poolNode, data, pool_id, fakeCoin) {
		let content = cc.find("Content", poolNode);
		let bet_count = 0;
		let user_id = GameMgr.dataModalMgr.userInfo.userId;
		let me_in = false;
		let me_coin = 0;
		let role_count = 0;
		for (let key in data) {
			++ role_count;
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

		/* for (let i = content.children.length-1; i >= 0; --i) {
			let node = content.children[i];
			this._rolePool.put(node);
		}
		for (let i = 0; i < POOL_MAX_ROLE; ++i) {
			let node = this._rolePool.size()? this._rolePool.get():cc.instantiate(this.view.Role);
			node.parent = content;
			let x = Math.random()*70-35;
			let y = Math.random()*20-10;
			node.setPosition(x, y);
			node.active = true;
			node.setScale(0.6);
		} */

		if (role_count < content.children.length) {
			let sub_count = content.children.length-role_count;
			while (sub_count && content.children.length > 0) {
				let node = content.children[content.children.length-1];
				this._rolePool.put(node);
				-- sub_count;
			}
		}
		else if (role_count > content.children.length) {
			let add_count = role_count-content.children.length;
			while (add_count) {
				-- add_count;
				let node = this._rolePool.size()? this._rolePool.get():cc.instantiate(this.view.Role);
				node.parent = content;
				let x = Math.random()*70-35;
				let y = Math.random()*20-10;
				node.setPosition(x, y);
				node.active = true;
				node.setScale(0.6);
			}
		}

		cc.find("Name/Coin", poolNode).getComponent(cc.Label).string = bet_count.toString();
		let me_node = poolNode.getChildByName("Me");
		let light_node = poolNode.getChildByName("Light");
		if (me_in) {
			me_node.active = true;
			light_node.active = true;
			me_node.getChildByName("Coin").getComponent(cc.Label).string = me_coin.toString();
			this._choosePool = pool_id;
		}
		else {
			me_node.active = false;
			if (this._choosePool != null && this._choosePool == pool_id) {
				light_node.active = true;
			}
			else {
				light_node.active = false;
			}
		}
	}

	/**
	 * 播放攻击动画
	 */
	showAttackAnimal (poolNode, fn) {
		let attackNode = cc.instantiate(this.view.Attack);
		attackNode.parent = poolNode;
		let beginNode = poolNode.getChildByName("Begin");
		let endNode = poolNode.getChildByName("End");
		if (beginNode.x > endNode.x) {
			attackNode.scaleX *= -1;
		}
		attackNode.setPosition(beginNode.getPosition());
		attackNode.active = true;
		CocosHelper.runTweenSync(attackNode, cc.tween().to(0.5, { position: endNode.getPosition() })).then(() => {
			attackNode.getChildByName("jgAnim").active = true;
		});
		this.scheduleOnce(() => {
			attackNode.destroy();
			fn();
		}, 1);
	}

	/**
	 * 点击城池
	 */
	onChoosePool (event, param) {
		let pool_id = parseInt(param)-1;
		if (this._curData /* && this._curData.type == 1 */) {
			let my_pool_id = this.getMyPoolID();
			if (this._choosePool == null || my_pool_id == null) {
				this._poolNodeList.forEach((node) => { this.choosePool(node, false); });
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

	getMyPoolID () {
		let me_pool_id = null;
		if (this._curData) {
			let userid = GameMgr.dataModalMgr.userInfo.userId;
			for (let key in this._curData.roomList) {
				let room = this._curData.roomList[key];
				if (room[userid] && room[userid].betAmount) {
					me_pool_id = key;
				}
			}
		}
		return me_pool_id;
	}

	/**
	 * 选择城池
	 */
	choosePool (poolNode: cc.Node, show: boolean) {
		let lightNode = poolNode.getChildByName("Light");
		lightNode.active = show;
		if (this.getMyPoolID() != null) {
			let meNode = poolNode.getChildByName("Me");
			meNode.active = show;
			meNode.getChildByName("Coin").getComponent(cc.Label).string = "000"; // TODO 设置金币数量
		}
	}

	showDrallCall () {
		this.schedule(() => {
			cc.log("draw call:", cc.renderer.drawCalls);
		}, 1);
	}

	clockUpdate () {
		if (this._curData && this._curData.status == 2) { // 投入阶段
			this.view.Clock.node.parent.active = true;
			let sec = Math.floor((this._curData.endTime+GameMgr.dataModalMgr.serverDiff-Date.now())/1000);
			if (sec < 0) { sec = 0; }
			this.view.Clock.string = `<color=#FF0000>${sec}</c>秒后 叛军出现`;
		}
		else {
			this.view.Clock.node.parent.active = false;
		}
	}
}

