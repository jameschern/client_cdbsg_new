// Learn TypeScript:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/life-cycle-callbacks.html

import WarHorsePanel_Auto from "../../../AutoScripts/WarHorsePanel_Auto";
import ListUtil from "../../../Common/Components/ListUtil";
import { ModalType } from "../../../Common/Struct";
import { ModalOpacity } from "../../../Common/SysDefine";
import { UIWindow } from "../../../Common/UIForm";
import { AdMgr } from "../../../Manager/AdMgr";
import GameMgr from "../../../Manager/GameMgr";
import { EventCenter } from "../../../Net/EventCenter";
import { GameMessageID } from "../../../Net/GameMessageID";
import ItemWarHorsePanel from "./ItemWarHorsePanel";

const { ccclass, property } = cc._decorator;

@ccclass
export default class WarHorsePanel extends UIWindow {

    view: WarHorsePanel_Auto;

    @property(ListUtil)
    listView: ListUtil = null;

    _curData = null;
    onLoad() {
        this.bindBtnEvents();
        this.initNetEvents();
        GameMgr.dataModalMgr.socketMar.send(GameMessageID.GetHorseList, {});
    }

    public onShow(params: any): void {

    }

    start() {
        this.modalType = new ModalType(ModalOpacity.OpacityZero, false);
    }

    reflashList() {
        this.listView.numItems = 4;
    }

    //垂直列表渲染器
    onListRender(item: cc.Node, idx: number) {
        let end = idx * 2 + 2;
        let list = this._curData.slice(idx * 2, end);
        item.getComponent(ItemWarHorsePanel).setData(list);
    }

    //拉到底了
    onReflashRender() {
    }

    GetHorseListCallback(data) {
        cc.log(data);
        this._curData = data;
        this._curData.sort((a, b) => {
            return b.power - a.power;
        })
        this.reflashList();
    }

    UpdateHorseInfo(){
        GameMgr.dataModalMgr.socketMar.send(GameMessageID.GetHorseList, {});
    }

    bindBtnEvents() {
        this.view.close.addClick(() => {
            this.closeSelf();
        }, this)

        
        this.view.description.addClick(() => {
            this.view.GameplayDescription.active = true;
        }, this)

        this.view.closeGameplayDescription.addClick(() => {
            this.view.GameplayDescription.active = false;
        }, this)
    }

    initNetEvents() {
        EventCenter.on(GameMessageID.GetHorseList, this.GetHorseListCallback, this);
        EventCenter.on("UpdateHorseInfo", this.UpdateHorseInfo, this);
    }
}
