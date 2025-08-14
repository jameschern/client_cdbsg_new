// Learn TypeScript:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/life-cycle-callbacks.html

import RedPacketPanel_Auto from "../../../AutoScripts/RedPacketPanel_Auto";
import { ModalType } from "../../../Common/Struct";
import { ModalOpacity } from "../../../Common/SysDefine";
import { UIWindow } from "../../../Common/UIForm";
import FormMgr from "../../../Manager/FormMgr";
import GameMgr from "../../../Manager/GameMgr";
import { EventCenter } from "../../../Net/EventCenter";
import { GameMessageID } from "../../../Net/GameMessageID";
import UIConfig from "../../../UIConfig";
import CocosHelper from "../../../Utils/CocosHelper";
import Alert from "../../alert/Alert";
import MoveingTips from "../../alert/MoveingTips";

const { ccclass, property } = cc._decorator;

@ccclass
export default class RedPacketPanel extends UIWindow {

    view: RedPacketPanel_Auto;
    // LIFE-CYCLE CALLBACKS:
    _type = 0;
    _typeNumer = [0.3, 20, 50, 100, 200, 500];
    onLoad() {
        this.initNetEvents();
        this.bindBtnEvents();
        this.modalType = new ModalType(ModalOpacity.OpacityHalf, false);
    }

    start() {

    }

    changeType(event) {
        let type = event.node._name[event.node._name.length - 1];
        if (type == "1") {
            this.view.node1.active = true;
            this.view.node2.active = false;
        }
        if (type == "2") {
            this.view.myCoin.string = GameMgr.dataModalMgr.userInfo.hb.toString();
            this.view.node1.active = false;
            this.view.node2.active = true;
        }
    }

    selectRedPacket(event) {
        this._type = event.node._name[event.node._name.length - 1];
        Alert.popUp(0, `是否兑换${this._typeNumer[Number(this._type)]}红包奖励?`, (bool) => {
            if (bool) {
                GameMgr.dataModalMgr.socketMar.send(GameMessageID.Cash, { amount: this._typeNumer[Number(this._type)] });
            }
        })
    }

    ExchangeCoin(event,data){
        cc.log(data)
        GameMgr.dataModalMgr.socketMar.send(GameMessageID.ExChangeCoin, { amount: data });
    }

    CashCallback(data) {
        MoveingTips.popUp("兑换成功");
    }

    ExChangeCoinCallback(data){
        MoveingTips.popUp("兑换成功");
        this.view.myCoin.string = GameMgr.dataModalMgr.userInfo.hb.toString();
    }

    initNetEvents() {
        EventCenter.on(GameMessageID.Cash, this.CashCallback, this);
        EventCenter.on(GameMessageID.ExChangeCoin, this.ExChangeCoinCallback, this);
    }
    bindBtnEvents() {
        this.view.close.addClick(() => {
            this.closeSelf();
        }, this);

        this.view.record.addClick(() => {
            FormMgr.open(UIConfig.RedPacketRecordPanel)
        }, this)
    }

    // update (dt) {}
}
