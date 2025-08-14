// Learn TypeScript:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/life-cycle-callbacks.html

import BuyGoodNumberPanel_Auto from "../../../AutoScripts/BuyGoodNumberPanel_Auto";
import ListUtil from "../../../Common/Components/ListUtil";
import { ModalType } from "../../../Common/Struct";
import { ModalOpacity } from "../../../Common/SysDefine";
import { UIWindow } from "../../../Common/UIForm";
import GameMgr from "../../../Manager/GameMgr";
import { EventCenter } from "../../../Net/EventCenter";
import { GameMessageID } from "../../../Net/GameMessageID";
import MoveingTips from "../../alert/MoveingTips";
import ItemBuyGoodNumberPanel from "./ItemBuyGoodNumberPanel";

const { ccclass, property } = cc._decorator;

@ccclass
export default class BuyGoodNumberPanel extends UIWindow {

    view: BuyGoodNumberPanel_Auto;

    @property(ListUtil)
    listView: ListUtil = null;

    _curData = null;

    onLoad() {
        this.initNetEvents();
        this.bindBtnEvents();
        GameMgr.dataModalMgr.socketMar.send(GameMessageID.GetGoodNumberInfo, {});
    }

    start() {
        this.modalType = new ModalType(ModalOpacity.OpacityHalf, false);
    }

    reflashList() {
        this.listView.numItems = Math.ceil(this._curData.goodNoList.length / 2);
    }

    //垂直列表渲染器
    onListRender(item: cc.Node, idx: number) {
        let end = idx * 2 + 2;
        let list = this._curData.goodNoList.slice(idx * 2, end);
        item.getComponent(ItemBuyGoodNumberPanel).setData(list);
    }

    //拉到底了
    onReflashRender() {
    }

    GetGoodNumberInfoCallback(data) {
        if (data.isHasHeadBox) {
            data.goodNoList.unshift({ goodNo: "", price: data.headBoxMoney, disCount: data.HeadBoxDisCount, id: "" });
        }
        this._curData = data;
        this.reflashList();
    }
    BuyGoodNumberCallback(data){
        MoveingTips.popUp("购买成功");
        GameMgr.dataModalMgr.userInfo.changeUserNo(data.goodNo);
        GameMgr.dataModalMgr.socketMar.send(GameMessageID.GetGoodNumberInfo, {});
    }

    BuyGoodSpriteCallback(data){
        MoveingTips.popUp("提交购买申请成功，请等待审核");
    }

    initNetEvents() {
        EventCenter.on(GameMessageID.GetGoodNumberInfo, this.GetGoodNumberInfoCallback, this);
        EventCenter.on(GameMessageID.BuyGoodNumber, this.BuyGoodNumberCallback, this);
        EventCenter.on(GameMessageID.BuyGoodSprite, this.BuyGoodSpriteCallback, this);
    }

    bindBtnEvents() {
        this.view.close.addClick(() => {
            this.closeSelf();
        }, this)
    }

    // update (dt) {}
}
