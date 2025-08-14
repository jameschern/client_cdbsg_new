// Learn TypeScript:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/life-cycle-callbacks.html

import AddStrengthPanel_Auto from "../../../AutoScripts/AddStrengthPanel_Auto";
import ButtonPlus from "../../../Common/Components/ButtonPlus";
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
export default class AddStrengthPanel extends UIWindow {

    view: AddStrengthPanel_Auto;
    _curData = null;
    _maxCount = 0;
    _type = 0;
    onLoad() {
        this.bindBtnEvents();
        this.initNetEvents();
    }

    public onShow(params: any): void {
        let horseInfo = GameMgr.dataModalMgr.getHorseTableByIndex(params.horseId);
        this._type = params.type;
        this._curData = horseInfo.wanderFeed;
        this.modalType = new ModalType(ModalOpacity.OpacityHalf, false);
    }

    start() {
        this.showInfo();
    }

    showInfo() {
        for (let i = 0; i < this._curData.length; ++i) {
            let info = GameMgr.dataModalMgr.getItemInfoById(this._curData[i].id);
            this.view.item.node.getComponent(ButtonPlus).addClick(()=>{
                FormMgr.open(UIConfig.ItemInfo,this._curData[i])
            },this)
            CocosHelper.setItemIcon(`ItemQuality/${info.quality}`, this.view.item);
            CocosHelper.setItemIcon(`Items/${info.icon}`, this.view.itemImg);
            this.view.itemName.string = info.name;
            let count = GameMgr.dataModalMgr.userInfo.getItemCount(this._curData[i].id);
            this.view.itemNumber.string = count;
            this._maxCount = count;
            if (count <= 0) {
                this.view.needNumber.string = "0";
                this.view.sure.interactable = false;
            } else {
                this.view.needNumber.string = "1";
                this.view.sure.interactable = true;
            }
        }
    }

    addItemNumber(add) {
        let num = Number(this.view.needNumber.string);
        if (add) {
            num = num + 1 > this._maxCount ? this._maxCount : num + 1;
        } else {
            num = num - 1 < 1 ? 1 : num - 1;
        }
        this.view.needNumber.string = num.toString();
    }

    addItemNumberLong = this.addItemNumber.bind(this, true)
    subItemNumberLong = this.addItemNumber.bind(this, false)

    AddStrengthCallback(data) {
        this.closeSelf();
    }

    bindBtnEvents() {
        this.view.close.addClick(() => {
            this.closeSelf();
        }, this)

        this.view.sure.addClick(() => {
            let count = this.view.needNumber.string;
            GameMgr.dataModalMgr.socketMar.send(GameMessageID.AddStrength, { type: this._type, count: count });
        }, this)

        this.view.add.addClick(() => {
            this.addItemNumber(true);
        }, this)

        this.view.add.addLongClick(() => {
            this.schedule(this.addItemNumberLong, 0.05)
        }, () => {
            this.unschedule(this.addItemNumberLong)
        }, this)

        this.view.sub.addClick(() => {
            this.addItemNumber(false);
        }, this)

        this.view.sub.addLongClick(() => {
            this.schedule(this.subItemNumberLong, 0.05)
        }, () => {
            this.unschedule(this.subItemNumberLong)
        }, this)

        this.view.max.addClick(()=>{
            this.view.needNumber.string = this._maxCount.toString();
        },this)
    }


    initNetEvents() {
        EventCenter.on(GameMessageID.AddStrength, this.AddStrengthCallback, this);
    }

}
