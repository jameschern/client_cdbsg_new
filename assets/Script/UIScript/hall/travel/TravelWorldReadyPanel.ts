// Learn TypeScript:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/life-cycle-callbacks.html

import TravelWorldReadyPanel_Auto from "../../../AutoScripts/TravelWorldReadyPanel_Auto";
import { ModalType } from "../../../Common/Struct";
import { ModalOpacity } from "../../../Common/SysDefine";
import { UIWindow } from "../../../Common/UIForm";
import FormMgr from "../../../Manager/FormMgr";
import GameMgr from "../../../Manager/GameMgr";
import { EventCenter } from "../../../Net/EventCenter";
import { GameMessageID } from "../../../Net/GameMessageID";
import UIConfig from "../../../UIConfig";
import CocosHelper from "../../../Utils/CocosHelper";

const { ccclass, property } = cc._decorator;

@ccclass
export default class TravelWorldReadyPanel extends UIWindow {
    view: TravelWorldReadyPanel_Auto;
    // LIFE-CYCLE CALLBACKS:

    _index = 1;
    _type = 0;
    _horseId = 0;
    _curData = null;
    onLoad() {
        this.bindBtnEvents();
        this.initNetEvents();
    }

    public onShow(params: any): void {
        this._type = params;
        GameMgr.dataModalMgr.socketMar.send(GameMessageID.GetTravelInfoNeedItem, { type: this._type });
    }

    start() {
        this.modalType = new ModalType(ModalOpacity.OpacityHalf, false);
    }

    changeType(event) {
        let index = event.node._name[event.node._name.length - 1];
        this._index = index;
        this.showNeedItem();
    }

    showNeedItem() {
        let data = this._curData[(Number(this._index) - 1)];
        this.view.needItemNumber.string = "x" + data.cost[0].number;
        this.view.time.string = CocosHelper.rankGetLastTime(data.survivalTime).split("天")[0] + "天";
    }

    bindBtnEvents() {
        this.view.close.addClick(() => {
            this.closeSelf();
        }, this)

        this.view.horse.addClick(() => {
            FormMgr.open(UIConfig.SelectHorseTravelPanel);
        }, this)

        this.view.go.addClick(() => {
            cc.log("出发")
            GameMgr.dataModalMgr.socketMar.send(GameMessageID.GoTravel, { type: this._type, lv: this._index, petId: this._horseId });
        }, this)
    }

    selectHorse(info) {
        cc.log(info);
        cc.log(this.view.horse)
        this._horseId = info.id;
        CocosHelper.setItemIcon(`ItemQuality/${info.quality}`, this.view.horse.node.getComponent(cc.Sprite));
        CocosHelper.setItemIcon(`Items/${info.pic}`, this.view.horseImg);
        this.view.horseName.string = info.name;
        this.view.horseTips.string = `当前坐骑加成: ${info.wanderBonus}%`;
    }

    GetTravelInfoNeedItemCallback(data) {
        cc.log(data);
        this._curData = data;
        this._curData.sort((a, b) => {
            return a.lv - b.lv;
        })
        this.showNeedItem();
    }

    GoTravelCallback(data) {
        cc.log(data);
        this.closeSelf();
    }


    initNetEvents() {
        EventCenter.on("selectHorseTravel", this.selectHorse, this);
        EventCenter.on(GameMessageID.GetTravelInfoNeedItem, this.GetTravelInfoNeedItemCallback, this);
        EventCenter.on(GameMessageID.GoTravel, this.GoTravelCallback, this);
    }
    // update (dt) {}
}
