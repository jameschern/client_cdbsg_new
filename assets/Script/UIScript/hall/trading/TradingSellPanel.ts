// Learn TypeScript:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/life-cycle-callbacks.html

import TradingSellPanel_Auto from "../../../AutoScripts/TradingSellPanel_Auto";
import ButtonPlus from "../../../Common/Components/ButtonPlus";
import ListUtil from "../../../Common/Components/ListUtil";
import { ModalType } from "../../../Common/Struct";
import { ModalOpacity } from "../../../Common/SysDefine";
import { UIWindow } from "../../../Common/UIForm";
import { AdMgr } from "../../../Manager/AdMgr";
import FormMgr from "../../../Manager/FormMgr";
import GameMgr from "../../../Manager/GameMgr";
import { EventCenter } from "../../../Net/EventCenter";
import { GameMessageID } from "../../../Net/GameMessageID";
import UIConfig from "../../../UIConfig";
import CocosHelper from "../../../Utils/CocosHelper";
import MoveingTips from "../../alert/MoveingTips";
import { ItemSpecies } from "../item/ItemInfo";

const { ccclass, property } = cc._decorator;

@ccclass
export default class TradingSellPanel extends UIWindow {

    view: TradingSellPanel_Auto;

    @property(ListUtil)
    listView: ListUtil = null;

    _curData = null;
    _curPage = 0;
    _pageNum = 20;

    _isEnd = false;

    // LIFE-CYCLE CALLBACKS:

    onLoad() {
        this.initNetEvents();
        this.bindBtnEvents();
        //AdMgr.ShowBanner();
        GameMgr.AdSetMgr.showInsert();
        this.getMyTradingInfo();
    }

    start() {
        this.modalType = new ModalType(ModalOpacity.OpacityHalf, false);
    }

    getMyTradingInfo() {
        GameMgr.dataModalMgr.socketMar.send(GameMessageID.GetMyTradingInfo, { page: this._curPage, num: this._pageNum });
    }

    GetMyTradingInfoCallback(data) {
        if (!this._curData) {
            this._curData = data;
            if (data.tradings.length <= 0) {
                this._isEnd = true;
            }
        } else {
            if (data.tradings.length > 0) {
                this._curData.tradings = this._curData.tradings.concat(data.tradings);
            } else {
                this._isEnd = true;
            }
        }
        this.reflashList();
    }

    TradingUpCallback() {
        this._curPage = 0;
        this._curData = null;
        this._isEnd = false;
        this.getMyTradingInfo();
    }

    TradingDownCallback(data) {
        cc.log(data);
        // GameMgr.dataModalMgr.userInfo.addItemCount({itemId:data.})
        MoveingTips.popUp("下架成功");
    }

    reflashList() {
        this.listView.numItems = this._curData.tradings.length;
    }

    //垂直列表渲染器
    onListRender(item: cc.Node, idx: number) {
        let data = this._curData.tradings[idx];
        let info = GameMgr.dataModalMgr.getItemInfoAndItemPath({ id: data.itemId, type: ItemSpecies.material });
        let itemNode = item.getChildByName("itemQuality");
        CocosHelper.setItemIcon(`ItemQuality/${info.itemInfo.quality}`, itemNode.getComponent(cc.Sprite));
        CocosHelper.setItemIcon(`${info.path}${info.itemInfo.icon}`, itemNode.getComponentInChildren(cc.Sprite));
        itemNode.getComponentInChildren(cc.Label).string = data.itemAllNumber;
        item.getChildByName("sellCount").getComponent(cc.Label).string = data.itemNumber;
        item.getChildByName("price").getComponent(cc.Label).string = data.itemPrice;
        item.getChildByName("delistBtn").getComponent(ButtonPlus).addClick(() => {
            GameMgr.dataModalMgr.socketMar.send(GameMessageID.TradingDown, { tradingId: data.id });
        }, this);
    }

    //拉到底了
    onReflashRender() {
        if (this._isEnd) return;
        this._curPage += 1;
        this.getMyTradingInfo();
    }


    bindBtnEvents() {
        this.view.close.addClick(() => {
            this.closeSelf();
        }, this);

        this.view.sell.addClick(() => {
            cc.log("出售")
            FormMgr.open(UIConfig.SelectSellItemPanel);
        }, this);
    }

    initNetEvents() {
        EventCenter.on(GameMessageID.GetMyTradingInfo, this.GetMyTradingInfoCallback, this);
        EventCenter.on(GameMessageID.TradingDown, this.TradingDownCallback, this);
        EventCenter.on(GameMessageID.TradingUp, this.TradingUpCallback, this);
    }

    // update (dt) {}
}
