// Learn TypeScript:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/life-cycle-callbacks.html

import JadeFarmPanel_Auto from "../../../AutoScripts/JadeFarmPanel_Auto";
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
import ItemJadeFarmPanel from "./ItemJadeFarmPanel";

const { ccclass, property } = cc._decorator;

@ccclass
export default class JadeFarmPanel extends UIWindow {

    view: JadeFarmPanel_Auto;

    @property([cc.SpriteFrame])
    JadeSpriteFrame: cc.SpriteFrame[] = Array<cc.SpriteFrame>();

    @property([cc.SpriteFrame])
    JadeIsActiveSpriteFrame: cc.SpriteFrame[] = Array<cc.SpriteFrame>();

    // LIFE-CYCLE CALLBACKS:
    _curData = [0, 0, 0, 0, 0, 0, 0, 0];



    onLoad() {
        this.bindBtnEvents();
        this.initNetEvents();
        GameMgr.dataModalMgr.socketMar.send(GameMessageID.JadeGetInfo, {});
    }

    start() {
        this.modalType = new ModalType(ModalOpacity.OpacityZero, false);
    }

    selectJadeNode(index) {
        FormMgr.open(UIConfig.JadeInfoPanel, { jadeIndex: index });
    }

    showJadeInfo() {
        for (let i = 0; i < this.view.jadeNodes.childrenCount; ++i) {
            let index = this.view.jadeNodes.children[i].name[this.view.jadeNodes.children[i].name.length - 1];
            if (this._curData[index]) {
                this.view.jadeNodes.children[i].getChildByName("mine").getComponentInChildren(cc.Sprite).spriteFrame = this.JadeIsActiveSpriteFrame[1];
                this.view.jadeNodes.children[i].getComponent(cc.Sprite).spriteFrame = this.JadeSpriteFrame[1];
                this.view.jadeNodes.children[i].getComponent(ItemJadeFarmPanel).showInfo(this._curData[index]);
            } else {
                this.view.jadeNodes.children[i].getChildByName("mine").getComponentInChildren(cc.Sprite).spriteFrame = this.JadeIsActiveSpriteFrame[0];
                this.view.jadeNodes.children[i].getComponent(cc.Sprite).spriteFrame = this.JadeSpriteFrame[0];
            }

        }
    }

    JadeGetInfoCallback(data) {
        cc.log(data);
        this._curData = [0, 0, 0, 0, 0, 0, 0, 0];
        for (let i = 0; i < data.length; ++i) {
            this._curData[data[i].index] = data[i];
        }
        this.showJadeInfo();
    }

    JadeOpenMineCallback(data) {
        GameMgr.dataModalMgr.socketMar.send(GameMessageID.JadeGetInfo, {});
    }

    JadeMiningCallback(data) {
        GameMgr.dataModalMgr.socketMar.send(GameMessageID.JadeGetInfo, {});
    }


    JadeGatherAllCallback(data) {
        cc.log(data);
        FormMgr.open(UIConfig.GetRewardsTips, data);
    }

    bindBtnEvents() {
        this.view.close.addClick(() => {
            this.closeSelf();
        }, this)

        for (let i = 0; i < this.view.jadeNodes.childrenCount; ++i) {
            this.view.jadeNodes.children[i].getComponent(ButtonPlus).addClick((event) => {
                this.selectJadeNode(event.target._name[event.target._name.length - 1])
            }, this)
        }

        this.view.onClickGather.addClick(() => {
            GameMgr.dataModalMgr.socketMar.send(GameMessageID.JadeGatherAll, {});
        }, this)

        this.view.privilege.addClick(() => {
            cc.log("采矿特权")
        }, this)

        this.view.description.addClick(() => {
            this.view.GameplayDescription.active = true;
        }, this)

        this.view.closeGameplayDescription.addClick(() => {
            this.view.GameplayDescription.active = false;
        }, this)
    }

    initNetEvents() {
        EventCenter.on(GameMessageID.JadeGetInfo, this.JadeGetInfoCallback, this);
        EventCenter.on(GameMessageID.JadeGatherAll, this.JadeGatherAllCallback, this);
        EventCenter.on(GameMessageID.JadeOpenMine, this.JadeOpenMineCallback, this);
        EventCenter.on(GameMessageID.JadeMining, this.JadeMiningCallback, this);
    }
}
