// Learn TypeScript:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/life-cycle-callbacks.html

import ArtifactInfo_Auto from "../../../AutoScripts/ArtifactInfo_Auto";
import ListUtil from "../../../Common/Components/ListUtil";
import { ModalType } from "../../../Common/Struct";
import { ModalOpacity } from "../../../Common/SysDefine";
import { UIWindow } from "../../../Common/UIForm";
import GameMgr from "../../../Manager/GameMgr";
import CocosHelper from "../../../Utils/CocosHelper";
import MoveingTips from "../../alert/MoveingTips";

const { ccclass, property } = cc._decorator;

@ccclass
export default class ArtifactInfo extends UIWindow {

    
    @property([cc.SpriteFrame])
    bgSpriteFrame: cc.SpriteFrame[] = Array<cc.SpriteFrame>(6);

    view: ArtifactInfo_Auto;

    @property(ListUtil)
    listView: ListUtil = null;

    _curData = null;

    onLoad() {
        this.bindBtnEvents();
        this.initNetEvents();
    }

    public onShow(params: any): void {
        this._curData = params.data;
        this.modalType = new ModalType(ModalOpacity.OpacityHalf, false);

        if (params.isWear) {
            this.view.unWear.node.active = false;
            this.view.change.node.active = false;
            this.view.enhance.node.active = true;
            this.view.recycle.node.active = false;
        } else {
            this.view.unWear.node.active = false;
            this.view.change.node.active = false;
            this.view.enhance.node.active = false;
            this.view.recycle.node.active = true;
        }
    }

    start() {
        this.showInfo();
    }

    showInfo() {
        if (this._curData.id) {
            let info = GameMgr.dataModalMgr.getArtifactTableById(this._curData.id);
            cc.log(info)
            this.view.itemName.string = `${info.name}(${info.context})`;
            this.view.atk.string = `攻击:${info.atk}`;
            this.view.hp.string = `生命:${info.hp}`;
            this.view.def.string = `防御:${info.def}`;
            this.view.speed.string = `速度:${info.speed}`;
            this.view.itemDesc.string = "";

            let itemInfo = GameMgr.dataModalMgr.getItemInfoById(this._curData.id);
            this.view.infoNoe.spriteFrame = this.bgSpriteFrame[(info.quality - 1)];
            CocosHelper.setItemIcon(`ItemQuality/${itemInfo.quality}`, this.view.item.getComponent(cc.Sprite));
            CocosHelper.setItemIcon(`Items/${itemInfo.icon}`, this.view.item.getComponentInChildren(cc.Sprite));
            this.view.item.getComponentInChildren(cc.Label).string = "";
        }
    }

    reflashList() {
        // this.view.WJL.active = this._curData.mailList.length <= 0;
        // this.listView.numItems = 0;

        // this.view.WJL.active = this._curData.length<=0;
        // this.listView.numItems = Math.ceil(this._curData.length / 5);
    }

    //垂直列表渲染器
    onListRender(item: cc.Node, idx: number) {
        // let end = idx * 5 + 5;
        // let list = this._curData.slice(idx * 5, end);
        // item.getComponent(ItemBag).setData(list);
    }

    //拉到底了
    onReflashRender() {
    }

    bindBtnEvents() {
        this.view.close.addClick(() => {
            this.closeSelf();
        }, this)

        this.view.unWear.addClick(() => {
            cc.log("脱下")
        }, this)

        this.view.change.addClick(() => {
            cc.log("更换")
        }, this)

        this.view.enhance.addClick(() => {
            cc.log("强化")
            MoveingTips.popUp("功能未解锁");
        }, this)

        this.view.recycle.addClick(() => {
            cc.log("回收")
        }, this)
    }


    initNetEvents() {
        // EventCenter.on(GameMessageID.GET_BAG_INFO, this.getBagInfoCallback, this);
    }

    // update (dt) {}
}
