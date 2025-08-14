// Learn TypeScript:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/life-cycle-callbacks.html

import TravelWorldPanel_Auto from "../../../AutoScripts/TravelWorldPanel_Auto";
import { ModalType } from "../../../Common/Struct";
import { ModalOpacity } from "../../../Common/SysDefine";
import { UIWindow } from "../../../Common/UIForm";
import { AdMgr } from "../../../Manager/AdMgr";
import FormMgr from "../../../Manager/FormMgr";
import GameMgr from "../../../Manager/GameMgr";
import { EventCenter } from "../../../Net/EventCenter";
import { GameMessageID } from "../../../Net/GameMessageID";
import UIConfig from "../../../UIConfig";

const { ccclass, property } = cc._decorator;

@ccclass
export default class TravelWorldPanel extends UIWindow {

    view: TravelWorldPanel_Auto;
    _type = 1;
    onLoad() {
        this.bindBtnEvents();
        this.initNetEvents();
    }

    start() {
        this.modalType = new ModalType(ModalOpacity.OpacityZero, false);
    }

    bindBtnEvents() {
        this.view.close.addClick(() => {
            this.closeSelf();
        }, this)

        this.view.point1.addClick(() => {
            this._type = 1;
            GameMgr.dataModalMgr.socketMar.send(GameMessageID.GetTravelWorldInfo, { type: 1 });
        }, this)

        this.view.point2.addClick(() => {
            this._type = 2;
            GameMgr.dataModalMgr.socketMar.send(GameMessageID.GetTravelWorldInfo, { type: 2 });
        }, this)

        this.view.point3.addClick(() => {
            this._type = 3;
            GameMgr.dataModalMgr.socketMar.send(GameMessageID.GetTravelWorldInfo, { type: 3 });
        }, this)

        this.view.point4.addClick(() => {
            this._type = 4;
            GameMgr.dataModalMgr.socketMar.send(GameMessageID.GetTravelWorldInfo, { type: 4 });
        }, this)

        
        this.view.description.addClick(() => {
            this.view.GameplayDescription.active = true;
        }, this)

        this.view.closeGameplayDescription.addClick(() => {
            this.view.GameplayDescription.active = false;
        }, this)
    }

    GetTravelWorldInfoCallback(data) {
        cc.log(data)
        FormMgr.open(UIConfig.TravelWorldInfoPanel, { data: data, type: this._type })
    }

    initNetEvents() {
        EventCenter.on(GameMessageID.GetTravelWorldInfo, this.GetTravelWorldInfoCallback, this);
    }
}
