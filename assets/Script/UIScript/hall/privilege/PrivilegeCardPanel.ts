// Learn TypeScript:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/life-cycle-callbacks.html

import PrivilegeCardPanel_Auto from "../../../AutoScripts/PrivilegeCardPanel_Auto";
import { ModalType } from "../../../Common/Struct";
import { ModalOpacity } from "../../../Common/SysDefine";
import { UIWindow } from "../../../Common/UIForm";
import GameMgr from "../../../Manager/GameMgr";
import { EventCenter } from "../../../Net/EventCenter";
import { GameMessageID } from "../../../Net/GameMessageID";
import MoveingTips from "../../alert/MoveingTips";

const {ccclass, property} = cc._decorator;

@ccclass
export default class PrivilegeCardPanel extends UIWindow {

    view:PrivilegeCardPanel_Auto;

    onLoad () {
        this.initNetEvents();
        this.bindBtnEvents();
    }

    start () {
        this.modalType = new ModalType(ModalOpacity.OpacityFull, false);

        GameMgr.dataModalMgr.socketMar.send(GameMessageID.VipInfo, { });
        this.showInfo();
    }

    showInfo(){
        let userInfo = GameMgr.dataModalMgr.userInfo;
        if(userInfo.vip1){
            this.view.weekInfo.getChildByName("isActive").active = true;
            this.view.weekInfo.getChildByName("time").getComponent(cc.Label).string = `过期时间:${userInfo.vipExpireTime}`;
            this.view.weekInfo.getChildByName("time").active = true;
        }else{
            this.view.weekInfo.getChildByName("isActive").active = false;
            this.view.weekInfo.getChildByName("time").active = false;
        }

        if(userInfo.vip2){
            this.view.monthInfo.getChildByName("isActive").active = true;
            this.view.monthInfo.getChildByName("time").getComponent(cc.Label).string = `过期时间:${userInfo.vip2ExpireTime}`;
            this.view.monthInfo.getChildByName("time").active = true;
        }else{
            this.view.monthInfo.getChildByName("isActive").active = false;
            this.view.monthInfo.getChildByName("time").active = false;
        }
    }

    bindBtnEvents() {
        this.view.buyMonth.addClick(() => {
            cc.log("购买特权")
            GameMgr.dataModalMgr.socketMar.send(GameMessageID.VipMonth, { });
        }, this)

        this.view.buyWeek.addClick(() => {
            cc.log("购买特权")
            GameMgr.dataModalMgr.socketMar.send(GameMessageID.VipWeek, { });
        }, this)

        this.view.close.addClick(()=>{
            this.closeSelf();
        },this)
    }

    VipMonthCallback(data){
        cc.log(data)
        this.showInfo();
        MoveingTips.popUp("购买成功");
        GameMgr.dataModalMgr.userInfo.vip2 = 1;
    }

    VipWeekCallback(data){
        cc.log(data);
        this.showInfo();
        MoveingTips.popUp("购买成功");
        GameMgr.dataModalMgr.userInfo.vip1 = 1;
    }

    VipInfoCallback(data){
        this.view.buyMonth.getComponentInChildren(cc.Label).string = data.monthPrice;
        this.view.buyWeek.getComponentInChildren(cc.Label).string = data.weekPrice;
    }


    initNetEvents() {
        EventCenter.on(GameMessageID.VipMonth, this.VipMonthCallback, this);
        EventCenter.on(GameMessageID.VipWeek, this.VipWeekCallback, this);
        EventCenter.on(GameMessageID.VipInfo, this.VipInfoCallback, this);
    }

    // update (dt) {}
}
