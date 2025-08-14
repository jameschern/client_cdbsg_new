// Learn TypeScript:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/life-cycle-callbacks.html

import TravelBagPanel_Auto from "../../../AutoScripts/TravelBagPanel_Auto";
import ListUtil from "../../../Common/Components/ListUtil";
import { ModalType } from "../../../Common/Struct";
import { ModalOpacity } from "../../../Common/SysDefine";
import { UIWindow } from "../../../Common/UIForm";
import FormMgr from "../../../Manager/FormMgr";
import GameMgr from "../../../Manager/GameMgr";
import { EventCenter } from "../../../Net/EventCenter";
import { GameMessageID } from "../../../Net/GameMessageID";
import UIConfig from "../../../UIConfig";
import ItemTravelBagPanel from "./ItemTravelBagPanel";

const { ccclass, property } = cc._decorator;

@ccclass
export default class TravelBagPanel extends UIWindow {

    view: TravelBagPanel_Auto;

    @property(ListUtil)
    listView: ListUtil = null;

    _curData = null;
    _type = 0;
    onLoad() {
        this.bindBtnEvents();
        this.initNetEvents();
    }

    public onShow(params: any): void {
        this._type = params;
        GameMgr.dataModalMgr.socketMar.send(GameMessageID.GetMyBag, { type: params });
    }

    start() {
        this.modalType = new ModalType(ModalOpacity.OpacityHalf, false);
    }

    reflashList() {
        this.listView.numItems = Math.ceil(this._curData.length / 5);
    }

    //垂直列表渲染器
    onListRender(item: cc.Node, idx: number) {
        let end = idx * 5 + 5;
        let list = this._curData.slice(idx * 5, end);
        item.getComponent(ItemTravelBagPanel).setData(list);
    }

    //拉到底了
    onReflashRender() {
    }

    GetMyBagCallback(data) {
        cc.log(data);
        this._curData = data.bag;
        this.reflashList();
    }

    ReceiveMyBagCallback(data){
        cc.log(data);
        FormMgr.open(UIConfig.GetRewardsTips,data);
        this.closeSelf();
    }


    bindBtnEvents() {
        this.view.close.addClick(() => {
            this.closeSelf();
        }, this)

        this.view.receive.addClick(() => {
            GameMgr.dataModalMgr.socketMar.send(GameMessageID.ReceiveMyBag, { type: this._type });
        }, this)
    }


    initNetEvents() {
        EventCenter.on(GameMessageID.GetMyBag, this.GetMyBagCallback, this);
        EventCenter.on(GameMessageID.ReceiveMyBag, this.ReceiveMyBagCallback, this);
    }

    // update (dt) {}
}
