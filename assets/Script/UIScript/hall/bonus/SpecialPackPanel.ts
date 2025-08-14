// Learn TypeScript:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/life-cycle-callbacks.html

import SpecialPackPanel_Auto from "../../../AutoScripts/SpecialPackPanel_Auto";
import ListUtil from "../../../Common/Components/ListUtil";
import { ModalType } from "../../../Common/Struct";
import { ModalOpacity } from "../../../Common/SysDefine";
import { UIWindow } from "../../../Common/UIForm";
import FormMgr from "../../../Manager/FormMgr";
import GameMgr from "../../../Manager/GameMgr";
import { EventCenter } from "../../../Net/EventCenter";
import { GameMessageID } from "../../../Net/GameMessageID";
import UIConfig from "../../../UIConfig";
import ItemSpecialPackPanel from "./ItemSpecialPackPanel";

const {ccclass, property} = cc._decorator;

@ccclass
export default class SpecialPackPanel extends UIWindow {
    view:SpecialPackPanel_Auto;

    @property(ListUtil)
    listView: ListUtil = null;

    _curData = null;

    onLoad () {
        this.initNetEvents();
        this.bindBtnEvents();
        GameMgr.dataModalMgr.socketMar.send(GameMessageID.TodayGift, {});
    }

    start () {
        this.modalType = new ModalType(ModalOpacity.OpacityHalf, false);
    }

    reflashList() {
        this.listView.numItems = this._curData.length;
    }

    //垂直列表渲染器
    onListRender(item: cc.Node, idx: number) {
        item.getComponent(ItemSpecialPackPanel).setData(this._curData[idx]);
    }

    //拉到底了
    onReflashRender() {
    }

    GetTodayGiftInfoCallback(data){
        this._curData = data;
        this.reflashList();
    }

    BuyGiftCallback(data){
        GameMgr.dataModalMgr.socketMar.send(GameMessageID.TodayGift, {});
        FormMgr.open(UIConfig.GetRewardsTips,data.reward);
    }

    initNetEvents() {
        EventCenter.on(GameMessageID.TodayGift, this.GetTodayGiftInfoCallback, this);
        EventCenter.on(GameMessageID.BuyGift, this.BuyGiftCallback, this);
    }
    bindBtnEvents() {
        this.view.close.addClick(() => {
            this.closeSelf();
        }, this);
    }


    // update (dt) {}
}
