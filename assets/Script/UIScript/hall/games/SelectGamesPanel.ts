// Learn TypeScript:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/life-cycle-callbacks.html

import SelectGamesPanel_Auto from "../../../AutoScripts/SelectGamesPanel_Auto";
import { ModalType } from "../../../Common/Struct";
import { ModalOpacity } from "../../../Common/SysDefine";
import { UIWindow } from "../../../Common/UIForm";
import FormMgr from "../../../Manager/FormMgr";
import { EventCenter } from "../../../Net/EventCenter";
import { GameMessageID } from "../../../Net/GameMessageID";
import UIConfig from "../../../UIConfig";
import MoveingTips from "../../alert/MoveingTips";

const { ccclass, property } = cc._decorator;

@ccclass
export default class SelectGamesPanel extends UIWindow {

    view: SelectGamesPanel_Auto;

    onLoad() {
        this.bindBtnEvents();
        this.initNetEvents();
    }

    start() {
        this.modalType = new ModalType(ModalOpacity.OpacityHalf, false);
    }

    bindBtnEvents() {
        this.view.close.addClick(() => {
            this.closeSelf();
        }, this)

        this.view.pjzl.addClick(() => {
            FormMgr.open(UIConfig.TripArmyPanel)
        }, this)

        this.view.xwmj.addClick(() => {
            // MoveingTips.popUp("暂未开放");
            FormMgr.open(UIConfig.FlipCardPanel)
        }, this)

        this.view.jjqb.addClick(() => {
            // MoveingTips.popUp("暂未开放");
            FormMgr.open(UIConfig.MilitaryInfoPanel);
        }, this)

        this.view.scdb.addClick(() => { // 沙场点兵
            FormMgr.open(UIConfig.DotPanel);
        }, this);

        this.view.zlxg.addClick(() => { // 逐鹿雄关
            FormMgr.open(UIConfig.GuardCityPanel);
        }, this);

        this.view.dts.addClick(async () => {//大逃杀
            await FormMgr.open(UIConfig.BattleRoyalePanel);
            // this.closeSelf()
        }, this)

        this.view.mjdb.addClick(async () => {//秘境夺宝
            if (CC_DEV) {
                await FormMgr.open(UIConfig.MiJingDuoBaoPanel);
            } else {
                MoveingTips.popUp("暂未开放");
            }
            // this.closeSelf()
        }, this)
        this.view.xxyy.addClick(async () => {//xxyy
            // if (CC_DEV) {
            await FormMgr.open(UIConfig.XiuXianYaYunPanel);
            // } else {
            //     MoveingTips.popUp("暂未开放");
            // }
            // this.closeSelf()
        }, this)
    }


    initNetEvents() {
        // EventCenter.on(GameMessageID.TripArmyRecord, this.TripArmyRecordCallback, this);
    }

    // update (dt) {}
}
