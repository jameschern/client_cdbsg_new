// Learn TypeScript:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/life-cycle-callbacks.html

import TradingPanel_Auto from "../../../AutoScripts/TradingPanel_Auto";
import ListUtil from "../../../Common/Components/ListUtil";
import { ModalType } from "../../../Common/Struct";
import { ModalOpacity } from "../../../Common/SysDefine";
import { UIWindow } from "../../../Common/UIForm";
import FormMgr from "../../../Manager/FormMgr";
import GameMgr from "../../../Manager/GameMgr";
import { EventCenter } from "../../../Net/EventCenter";
import { GameMessageID } from "../../../Net/GameMessageID";
import UIConfig from "../../../UIConfig";
import CocosHelper from "../../../Utils/CocosHelper";
import MoveingTips from "../../alert/MoveingTips";
import { ItemSpecies } from "../item/ItemInfo";
import ItemToggleTradingPanel from "./ItemToggleTradingPanel";
import ItemTradingPanel from "./ItemTradingPanel";

const { ccclass, property } = cc._decorator;

@ccclass
export default class TradingPanel extends UIWindow {

    view: TradingPanel_Auto;

    @property(ListUtil)
    listView: ListUtil = null;


    @property(cc.Node)
    selectItemNode: cc.Node = null;

    // LIFE-CYCLE CALLBACKS:
    _selectList = [];
    _selectItemId = 0;
    _selectMaxNumber = 0;
    _selectPrice = 0;
    _curData = null;
    _buyItemId = 0;

    _type = 0;
    _curPage = 0;
    _pageNum = 20;
    _isEnd = false;

    onLoad() {
        this.initNetEvents();
        this.bindBtnEvents();
        this.getTradingInfo();
    }

    start() {
        this.modalType = new ModalType(ModalOpacity.OpacityZero, false);
        this.getSelectItem();
        this.showMyCoin();
    }

    getTradingInfo() {
        if (this._selectItemId) {
            GameMgr.dataModalMgr.socketMar.send(GameMessageID.GetTradingInfo, { itemId: this._selectItemId, page: this._curPage, num: this._pageNum });
        } else {
            GameMgr.dataModalMgr.socketMar.send(GameMessageID.GetTradingInfo, { page: this._curPage, num: this._pageNum });
        }
    }

    getSelectItem() {
        this._selectList = GameMgr.dataModalMgr.getCanExchangeItems(-1);
        this.view.selectNode.getComponent(cc.ScrollView).content.children[0].getComponent(ItemToggleTradingPanel).setData();
        for (let i = 0; i < this._selectList.length; ++i) {
            let node = cc.instantiate(this.selectItemNode);
            node.getComponent(ItemToggleTradingPanel).setData(this._selectList[i]);
            this.view.selectNode.getComponent(cc.ScrollView).content.addChild(node);
        }
    }


    selectItem() {
        let index = CocosHelper.getContenerindex(this.view.selectNode.getComponent(cc.ScrollView).content);
        let itemName = this.view.selectNode.getComponent(cc.ScrollView).content.children[index].getComponent(ItemToggleTradingPanel).getItemName();
        let itemId = this.view.selectNode.getComponent(cc.ScrollView).content.children[index].getComponent(ItemToggleTradingPanel).getItemId();
        this.view.selectItemName.string = itemName;
        this._curPage = 0;
        this._pageNum = 20;
        this._curData.tradings = [];
        this._selectItemId = itemId;
        this._isEnd = false;
        this.getTradingInfo();
    }


    showBuyNode(data) {
        let info = GameMgr.dataModalMgr.getItemInfoAndItemPath({ id: data.itemId, type: ItemSpecies.material });
        CocosHelper.setItemIcon(`ItemQuality/${info.itemInfo.quality}`, this.view.buyItemQuality);
        CocosHelper.setItemIcon(`${info.path}${info.itemInfo.icon}`, this.view.buyItemQuality.node.getComponentInChildren(cc.Sprite));
        this.view.buyItemQuality.node.getComponentInChildren(cc.Label).string = data.itemNumber;
        this.view.buyItemNameLabel.string = info.itemInfo.name;
        this.view.priceCoinLabel.string = data.itemPrice;
        this._selectPrice = data.itemPrice;
        this._buyItemId = data.id;
        this._selectMaxNumber = data.itemNumber;
        this.view.buyEditBox.string = "1";
        this.view.buyCoinLabel.string = `${data.itemPrice} / ${GameMgr.dataModalMgr.userInfo.xianShi}`;
        this.view.buyNode.active = true;
    }

    changeBuyEditBox() {
        let num = Number(this.view.buyEditBox.string);
        if (num > this._selectMaxNumber) {
            num = this._selectMaxNumber
        }
        if (num < 1) {
            num = 1;
        }
        this.view.buyEditBox.string = num.toString();
        this.view.buyCoinLabel.string = `${this._selectPrice * num} / ${GameMgr.dataModalMgr.userInfo.xianShi}`;
    }

    showMyCoin() {
        this.view.myCoinNum.string = GameMgr.dataModalMgr.userInfo.xianShi.toString();
    }

    TradingBuyCallback(data) {
        MoveingTips.popUp("购买成功");
        this.view.buyNode.active = false;
        this._curPage = 0;
        this._pageNum = 20;
        this._curData.tradings = [];
        this._isEnd = false;
        this.getTradingInfo();
        this.showMyCoin();
    }

    GetTradingInfoCallback(data) {
        cc.log(data)
        if (!this._curData) {
            this._curData = data;
        } else {
            if (data.tradings.length > 0) {
                this._curData.tradings = this._curData.tradings.concat(data.tradings);
            } else {
                this._isEnd = true;
            }
        }
        this.reflashList();
    }

    reflashList() {
        this.listView.numItems = Math.ceil(this._curData.tradings.length / 4);
    }

    //垂直列表渲染器
    onListRender(item: cc.Node, idx: number) {
        let end = idx * 4 + 4;
        let list = this._curData.tradings.slice(idx * 4, end);
        // item.getComponent(ItemBag).setData(list);

        item.getComponent(ItemTradingPanel).setData(list);
    }

    //拉到底了
    onReflashRender() {
        if (this._isEnd) return;
        this._curPage += 1;
        this.getTradingInfo();
    }



    bindBtnEvents() {
        this.view.close.addClick(() => {
            this.closeSelf();
        }, this);

        this.view.mySell.addClick(() => {
            cc.log("我的出售")
            FormMgr.open(UIConfig.TradingSellPanel)
        }, this)

        this.view.myRecord.addClick(() => {
            cc.log("我的记录")
            FormMgr.open(UIConfig.TradingRecordPanel)
        }, this)

        this.view.selectBtn.addClick(() => {
            this.view.selectNode.active = !this.view.selectNode.active;
        }, this)

        this.view.closeBuyNode.addClick(() => {
            this.view.buyNode.active = false;
        }, this)

        this.view.buy.addClick(() => {
            cc.log("购买")

            let num = this.view.buyEditBox.string;
            GameMgr.dataModalMgr.socketMar.send(GameMessageID.TradingBuy, { tradingId: this._buyItemId, num: num });
        }, this)

        this.view.buyAdd.addClick(() => {
            let num = Number(this.view.buyEditBox.string);
            num = (num + 1) > this._selectMaxNumber ? this._selectMaxNumber : (num + 1);
            this.view.buyEditBox.string = num.toString();
            this.view.buyCoinLabel.string = `${this._selectPrice * num} / ${GameMgr.dataModalMgr.userInfo.xianShi}`;
        }, this);

        this.view.buySub.addClick(() => {
            let num = Number(this.view.buyEditBox.string);
            num = (num - 1) < 1 ? 1 : (num - 1);
            this.view.buyEditBox.string = num.toString();
            this.view.buyCoinLabel.string = `${this._selectPrice * num} / ${GameMgr.dataModalMgr.userInfo.xianShi}`;
        }, this);
    }

    initNetEvents() {
        EventCenter.on(GameMessageID.GetTradingInfo, this.GetTradingInfoCallback, this);
        EventCenter.on(GameMessageID.TradingBuy, this.TradingBuyCallback, this);
    }

    // update (dt) {}
}
