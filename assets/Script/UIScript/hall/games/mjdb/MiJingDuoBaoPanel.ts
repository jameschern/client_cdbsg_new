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
import MiJingDuoBaoPanel_Auto from "../../../../AutoScripts/MiJingDuoBaoPanel_Auto";
import ListUtil from "../../../../Common/Components/ListUtil";

const { ccclass, property } = cc._decorator;
const GAME_ID = 5; // 游戏ID

@ccclass
export default class MiJingDuoBaoPanel extends UIWindow {
	view: MiJingDuoBaoPanel_Auto;
	@property(ListUtil)
	list: ListUtil = null
	_curData = null;
	onLoad() {

		this.bindBtnEvents();
		this.initNetEvents();
		this.onXianShiChange();
		this.refrush();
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
		GameMgr.dataModalMgr.socketMar.send(GameMessageID.GetMilitaryInfo, { gameId: GAME_ID });
	}

	start() {
		this.modalType = new ModalType(ModalOpacity.OpacityHalf, false);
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
			FormMgr.open(UIConfig.MiJingDuoBaoRecordPanel);
		}, this);
		this.view.rank.addClick(() => {
			FormMgr.open(UIConfig.MiJingDuoBaoRankPanel, { gameId: GAME_ID });
		}, this);

	}

	initNetEvents() {
		EventCenter.on("userXianShiChange", this.onXianShiChange, this);
		EventCenter.on('userShenShiChange', this.onXianShiChange, this)
		EventCenter.on(GameMessageID.GetMilitaryInfo, this.onGetMilitaryInfo, this);
	}


	/*
	 * 获取房间信息
	 */
	onGetMilitaryInfo(data) {
		this._curData = data;
		let status = parseInt(data.status)
		this._curData.status = status
	}

	onXianShiChange() {
		this.view.shenshiLabel.string = GameMgr.dataModalMgr.userInfo.shenShi.toString();
		this.view.xianshiLabel.string = GameMgr.dataModalMgr.userInfo.xianShi.toString();
	}

}

