// Learn TypeScript:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/life-cycle-callbacks.html

import WildPanel_Auto from "../../../AutoScripts/WildPanel_Auto";
import ButtonPlus from "../../../Common/Components/ButtonPlus";
import { UIFixed } from "../../../Common/UIForm";
import FormMgr from "../../../Manager/FormMgr";
import GameMgr from "../../../Manager/GameMgr";
import { SectMgr } from "../../../Manager/SectMgr";
import { EventCenter } from "../../../Net/EventCenter";
import { GameMessageID } from "../../../Net/GameMessageID";
import UIConfig from "../../../UIConfig";
import MoveingTips from "../../alert/MoveingTips";

const { ccclass, property } = cc._decorator;

@ccclass
export default class SectPanel extends UIFixed {

    @property(ButtonPlus)
    btn_sect: ButtonPlus = null
    @property(ButtonPlus)
    btn_battlefield: ButtonPlus = null
    @property(ButtonPlus)
    btn_dongtian: ButtonPlus = null
    @property(ButtonPlus)
    btn_beast: ButtonPlus = null
    @property(ButtonPlus)
    btn_task: ButtonPlus = null
    @property(ButtonPlus)
    btn_notice: ButtonPlus = null
    @property(ButtonPlus)
    btn_rule: ButtonPlus = null
    @property(ButtonPlus)
    btn_rank: ButtonPlus = null
    @property(cc.Label)
    lb_name: cc.Label = null


    onLoad() {
        this.initNetEvents();
        this.bindBtnEvents();
        GameMgr.dataModalMgr.socketMar.send(GameMessageID.MY_SECT_INFO, {});
    }

    start() {

    }

    mySectInfo(data: any) {
        SectMgr.ins.clan = data.clan;
        SectMgr.ins.referrer = data.referrer;
        this.lb_name.string = data.clan.clanName
    }
    initNetEvents() {
        EventCenter.on(GameMessageID.MY_SECT_INFO, this.mySectInfo, this);
    }
    bindBtnEvents() {

        this.btn_sect.addClick(() => {
            // FormMgr.open(UIConfig.SectRankPanel)
            FormMgr.open(UIConfig.SectListPanel)
        }, this)


        this.btn_battlefield.addClick(() => {
            // MoveingTips.popUp("敬请期待");
            FormMgr.open(UIConfig.SelectGamesPanel)
        }, this)

        this.btn_dongtian.addClick(() => {
            if (GameMgr.dataModalMgr.clanRole == 1) {
                FormMgr.open(UIConfig.SectContribute)
            } else {
                MoveingTips.popUp("无权查看");
            }
        }, this)

        this.btn_beast.addClick(() => {
            MoveingTips.popUp("敬请期待");
        }, this)

        this.btn_task.addClick(() => {
            // FormMgr.open(UIConfig.TowerPanel)
        }, this)

        this.btn_notice.addClick(() => {
            // FormMgr.open(UIConfig.SelectGamesPanel)
        }, this)

        this.btn_rule.addClick(() => {
            // FormMgr.open(UIConfig.SelectGamesPanel)
        }, this)

        this.btn_rank.addClick(() => {
            FormMgr.open(UIConfig.SectRankPanel)
        }, this)
    }

    // update (dt) {}
}
