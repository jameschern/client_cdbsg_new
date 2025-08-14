// Learn TypeScript:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/life-cycle-callbacks.html

import SignPanel_Auto from "../../../AutoScripts/SignPanel_Auto";
import { UIWindow, UIWindowScreen } from "../../../Common/UIForm";
import FormMgr from "../../../Manager/FormMgr";
import GameMgr from "../../../Manager/GameMgr";
import { SignMgr } from "../../../Manager/SignMgr";
import { EventCenter } from "../../../Net/EventCenter";
import { GameMessageID } from "../../../Net/GameMessageID";
import UIConfig from "../../../UIConfig";
import SignItem from "./SignItem";

const { ccclass, property } = cc._decorator;

@ccclass
export default class SignPanel extends UIWindow {

    view: SignPanel_Auto;
    // LIFE-CYCLE CALLBACKS:

    // onLoad () {}

    start() {
        this.bindBtnsEvent();
        this.initNetEvents();
        // console.log('GameMgr.dataModalMgr.getGameConfigVer():',GameMgr.dataModalMgr.getGameConfigVer())
        GameMgr.dataModalMgr.socketMar.send(GameMessageID.GET_SIGNIN_INFO, {});
    }

    getSigninInfo(msg: any) {
        SignMgr.ins.signInfo = msg.signInfo;
        SignMgr.ins.adNumber = msg.adNumber;
        SignMgr.ins.maxAdNumber = msg.maxAdNumber;
        SignMgr.ins.todayStatus = msg.todayStatus;
        this.view.lab_sign.string = msg.todayStatus == 0 ? "签到" : '已签到'
        for (let i: number = 0; i < this.view.item_arr.length; i++) {
            let item = this.view.item_arr[i];
            item.getComponent(SignItem).setData(SignMgr.ins.signInfo[i + 1]);
        }
        this.view.lab_cd.string = `看${msg.maxAdNumber}次广告后即可领取本日奖励`;
        this.view.progressBar.progress = msg.adNumber / msg.maxAdNumber;
        this.view.lab_count.string = `${msg.adNumber}/${msg.maxAdNumber}`;

    }
    initNetEvents() {

        EventCenter.on(GameMessageID.GET_SIGNIN_INFO, this.getSigninInfo, this);
        EventCenter.on(GameMessageID.SIGN_IN, this.updateSignIn, this);
    }

    updateSignIn(msg: any) {
        FormMgr.open(UIConfig.GetRewardsTips, msg.reward)
        this.closeSelf()
    }
    bindBtnsEvent() {
        this.view.Close.addClick(() => {
            this.closeSelf();
        }, this)

        this.view.btn_sign.addClick(async () => {
            GameMgr.dataModalMgr.socketMar.send(GameMessageID.SIGN_IN, {});
        }, this)
    }

    onClose() {
        this.closeSelf();
    }


    // update (dt) {}
}
