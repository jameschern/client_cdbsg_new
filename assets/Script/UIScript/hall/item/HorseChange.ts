// Learn TypeScript:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/life-cycle-callbacks.html

import HorseChange_Auto from "../../../AutoScripts/HorseChange_Auto";
import ListUtil from "../../../Common/Components/ListUtil";
import { ModalType } from "../../../Common/Struct";
import { ModalOpacity } from "../../../Common/SysDefine";
import { UIWindow } from "../../../Common/UIForm";
import GameMgr from "../../../Manager/GameMgr";
import { EventCenter } from "../../../Net/EventCenter";
import { GameMessageID } from "../../../Net/GameMessageID";
import ItemHorseChange from "./ItemHorseChange";

const { ccclass, property } = cc._decorator;

@ccclass
export default class HorseChange extends UIWindow {

    view: HorseChange_Auto;

    @property(ListUtil)
    listView: ListUtil = null;

    _curData = null;
    _horseId = 0;
    _cardId = 0;

    onLoad() {
        this.bindBtnEvents();
        this.initNetEvents();
        GameMgr.dataModalMgr.socketMar.send(GameMessageID.GetHorseList, {});
    }

    public onShow(params: any): void {

        this._horseId = params.horseId;
        this._cardId = params.cardId;
    }

    start() {
        this.modalType = new ModalType(ModalOpacity.OpacityHalf, false);
    }

    reflashList() {
        this.listView.numItems = this._curData.length;
    }

    //垂直列表渲染器
    onListRender(item: cc.Node, idx: number) {
        item.getComponent(ItemHorseChange).setData(this._curData[idx], this._horseId, this._cardId);
    }

    //拉到底了
    onReflashRender() {
    }

    GetHorseListCallback(data) {
        this._curData = data;
        this.reflashList();
    }

    bindBtnEvents() {
        this.view.close.addClick(() => {
            this.closeSelf();
        }, this)
    }

    initNetEvents() {
        EventCenter.on(GameMessageID.GetHorseList, this.GetHorseListCallback, this);
    }
}
