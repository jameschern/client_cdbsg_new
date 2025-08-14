import DotPanel_Auto from "../../../../AutoScripts/DotPanel_Auto";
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

const { ccclass, property } = cc._decorator;
const SCDB_JOIN_TIP = "SCDB_JOIN_TIP";

@ccclass
export default class DotPanel extends UIWindow {
	@property([cc.SpriteFrame])
	arrow_list: cc.SpriteFrame[] = [];

	view: DotPanel_Auto;

    _curData = null;
	_chooseCoin = 10; // 默认选择金币

    onLoad() {
        this.bindBtnEvents();
        this.initNetEvents();
		this.refrush();
		this.view.CurCoin.string = `x${this._chooseCoin}`;
		this.view.myCoin.string = GameMgr.dataModalMgr.userInfo.xianShi.toString();
	}

	refrush () {
		GameMgr.dataModalMgr.socketMar.send(GameMessageID.GET_DOT_INFO, {});
	}

    start() {
        this.modalType = new ModalType(ModalOpacity.OpacityHalf, false);
		/* this.scheduleOnce(() => { this.showReward(); }, 2); */
    }

    bindBtnEvents() {
		this.view.close.addClick(() => {
			this.closeSelf();
		}, this);
		this.view.select.addClick(() => { // 选择金币
			if (this.view.selectNode.active) {
				this.showSelectPanel(false);
			}
			else {
				this.showSelectPanel(true);
			}
		}, this);
		this.view.coin10.addClick(() => {
			this.showSelectPanel(false);
			this._chooseCoin = 10;
			this.view.CurCoin.string = `x${this._chooseCoin}`;
		}, this);
		this.view.coin100.addClick(() => {
			this.showSelectPanel(false);
			this._chooseCoin = 100;
			this.view.CurCoin.string = `x${this._chooseCoin}`;
		}, this);
		this.view.coin1000.addClick(() => {
			this.showSelectPanel(false);
			this._chooseCoin = 1000;
			this.view.CurCoin.string = `x${this._chooseCoin}`;
		}, this);
		this.view.Join.getComponent(ButtonPlus).addClick(() => { // 投入金币
			if (CocosHelper.getStorage(SCDB_JOIN_TIP) == 1) {
				GameMgr.dataModalMgr.socketMar.send(GameMessageID.JOIN_DOT, {
					periods: this._curData.periods,
					bmMoney: this._chooseCoin,
				});
			}
			else {
				this.view.toggle.isChecked = false;
				this.view.Tips.active = true;
			}
		}, this);
		this.view.Confirm.addClick(() => { // 弹出提示确定
			this.view.Tips.active = false;
			GameMgr.dataModalMgr.socketMar.send(GameMessageID.JOIN_DOT, {
				periods: this._curData.periods,
				bmMoney: this._chooseCoin,
			});
		}, this);
		this.view.TipsClose.addClick(() => { // 弹出提示关闭
			this.view.Tips.active = false;
		}, this);
		this.view.Sign.getComponent(ButtonPlus).addClick(() => { // 签到按钮
			GameMgr.dataModalMgr.socketMar.send(GameMessageID.SIGN_DOT, {});
		}, this);
		this.view.Gain.getComponent(ButtonPlus).addClick(() => { // 领取奖励
			GameMgr.dataModalMgr.socketMar.send(GameMessageID.GAIN_DOT, {});
		}, this);
		this.view.description.addClick(() => { // 玩法说明
			this.view.GameplayDescription.active = true;
		}, this);
		this.view.closeGameplayDescription.addClick(() => { // 玩法说明关闭
			this.view.GameplayDescription.active = false;
		}, this);
		this.view.rank.addClick(() => { // 排行榜
			FormMgr.open(UIConfig.DotRankPanel, this._curData.periods-1);
		}, this);
		this.view.record.addClick(() => { // 记录
			FormMgr.open(UIConfig.DotRecordPanel);
		}, this);
	}

    initNetEvents() {
		EventCenter.on(GameMessageID.GET_DOT_INFO, this.onGetDotInfo, this);
        EventCenter.on("userXianShiChange", this.onXianShiChange, this);
		EventCenter.on(GameMessageID.JOIN_DOT, this.onJoinDot, this);
		EventCenter.on(GameMessageID.SIGN_DOT, this.onSignDot, this);
		EventCenter.on(GameMessageID.GAIN_DOT, this.onGainDot, this);
    }

	// 点兵信息
	onGetDotInfo (data) {
		this._curData = data;
		this.view.Periods.string = `第${data.periods}期`; // 期数
		this.view.Periods2.string = `第${data.periods-1}期`;
		this.view.PoolCount.string = data.totalMoney.toString(); // 总奖池
		this.view.JoinPeople.string = data.nowPeriodsNum.toString(); // 参加人数
		this.view.JoinCoin.string = data.joinNum.toString(); // 我的报名金额
		this.view.JoinLabel.string = (data.joinNum > 0)? "继续参与":"参与挑战";
		if (data.periods > 1) { // 第一期不显示排行榜
			this.view.rank.node.active = true;
		}
		else {
			this.view.rank.node.active = false;
		}
		if (data.luckUserId > 0) {
			this.view.Luck.active = true;
			this.view.Name.string = data.luckUserName; // 幸运儿
			this.view.LuckCoin.string = data.cuMoney.toString(); // 幸运瓜分
			CocosHelper.loadImage(data.luckImage, this.view.Head); // 幸运儿头像
		}
		else {
			this.view.Luck.active = false;
		}
		this.view.Heads.children.forEach((node) => { node.active = false; });
		for (let i = 0; i < data.userTenImageUrl.length; ++i) { // 参与者随机头像
			let head_node = this.view.Heads.children[i];
			if (cc.isValid(head_node) && data.userTenImageUrl[i]) {
				let head = cc.find("mask/Sprite", head_node).getComponent(cc.Sprite);
				head_node.active = true;
				CocosHelper.loadImage(data.userTenImageUrl[i], head);
			}
		}
		let list = [this.view.Join, this.view.BeforeSign, this.view.Sign, this.view.Signed, this.view.Gain, this.view.Gained];
		// data.dzStatus = 5; // TEST
		for (let node of list) {
			node.active = false;
		}
		if (data.dzStatus == 1) { // 1可报名
			this.view.Join.active = true;
		}
		else if (data.dzStatus == 2) { // 2签到
			this.view.Sign.active = true;
			/* if (data.joinNum > 0) {
				this.view.Sign.active = true;
			}
			else {
				this.view.BeforeSign.active = true;
			} */
		}
		else if (data.dzStatus == 3) { // 3领取
			this.view.Gain.active = true;
		}
		else if (data.dzStatus == 4) { // 4已签到 (点兵成功)
			this.view.Gained.active = true;
		}
		else if(data.dzStatus == 5) { // 5凌晨置灰
			this.view.BeforeSign.active = true;
		}
	}

	onXianShiChange () {
		this.view.myCoin.string = GameMgr.dataModalMgr.userInfo.xianShi.toString();
	}

	onJoinDot (data) {
		cc.log("onJoinDot", data);
		if (data && data.isSuccess == "SUCCESS") {
			MoveingTips.popUp(`投入金币成功`);
			this.refrush();
		}
	}

	onSignDot (data) {
		if (data && data.isSuccess == "SUCCESS") {
			MoveingTips.popUp(`点兵成功`);
			this.refrush();
		}
	}

	onGainDot (data) {
		if (data && data.isSuccess == "SUCCESS") {
			this.showReward(data.rewardNum);
			/* GameMgr.dataModalMgr.socketMar.send(GameMessageID.CLEAR_DOT, {}); */
			this.refrush();
		}
	}

	showSelectPanel (show: boolean) {
		this.view.selectNode.active = show;
		this.view.select.getComponent(cc.Sprite).spriteFrame = this.arrow_list[show? 0:1];
	}

	onToggleClick () {
		this.scheduleOnce(() => {
			CocosHelper.setStorage(SCDB_JOIN_TIP, this.view.toggle.isChecked? 1:0);
		}, 0);
	}

	showReward (num) {
		FormMgr.open(UIConfig.GetRewardsTips, [{
			type: 1, id: 4, number: num,
		}]);
	}

    // update (dt) {}
}

