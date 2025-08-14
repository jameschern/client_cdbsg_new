// Learn TypeScript:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/life-cycle-callbacks.html

import SelectSellItemPanel_Auto from "../../../AutoScripts/SelectSellItemPanel_Auto";
import ButtonPlus from "../../../Common/Components/ButtonPlus";
import ListUtil from "../../../Common/Components/ListUtil";
import { ModalType } from "../../../Common/Struct";
import { ModalOpacity } from "../../../Common/SysDefine";
import { UIWindow } from "../../../Common/UIForm";
import GameMgr from "../../../Manager/GameMgr";
import { EventCenter } from "../../../Net/EventCenter";
import { GameMessageID } from "../../../Net/GameMessageID";
import CocosHelper from "../../../Utils/CocosHelper";
import MoveingTips from "../../alert/MoveingTips";
import ItemSelectSellItemPanel from "./ItemSelectSellItemPanel";

const { ccclass, property } = cc._decorator;

@ccclass
export default class SelectSellItemPanel extends UIWindow {

    view: SelectSellItemPanel_Auto;

    @property(ListUtil)
    listView: ListUtil = null;

    _curSelectItemId = 0;
    _curSelectItemMaxCount = 0;
    _curData = [];
    onLoad() {
        this.bindBtnEvents();
        this.initNetEvents();
    }

    start() {
        this.modalType = new ModalType(ModalOpacity.OpacityHalf, false);
        this.checkSellItemInfo();
        this.reflashList();
    }

    selectSellItem(id) {
        for (let i = 0; i < this._curData.length; ++i) {
            if (this._curData[i].id == id) {
                this._curSelectItemId = id;
                this._curSelectItemMaxCount = this._curData[i].count;
                let itemInfo = GameMgr.dataModalMgr.getItemInfoById(id);
                cc.log(itemInfo)
                CocosHelper.setRoleIcon(`Items/${this._curData[i].icon}`, this.view.itemQuality.getComponentInChildren(cc.Sprite));
                CocosHelper.setRoleIcon(`ItemQuality/${this._curData[i].quality}`, this.view.itemQuality.getComponent(cc.Sprite));
                this.view.itemName.string = this._curData[i].itemName;
                this.view.itemCount.string = this._curData[i].count;
                this.view.sellNum.string = "1";
                this.view.sellPrice.string = itemInfo.tradPrice;
            }
        }
    }

    checkSellItemInfo() {
        let list = GameMgr.dataModalMgr.getCanExchangeItems(-1);
        for (let i = 0; i < list.length; ++i) {
            let count = GameMgr.dataModalMgr.userInfo.getItemCount(list[i].id);
            if (count > 0) {
                this._curData.push({ id: list[i].id, count: count, quality: list[i].quality, icon: list[i].icon, itemName: list[i].name });
            }
        }
        this.reflashList();
    }

    changeSellNum() {
        let num = Number(this.view.sellNum.string);
        if (num <= 0) {
            num = 1;
        }
        if (num > this._curSelectItemMaxCount) {
            num = this._curSelectItemMaxCount;
        }
        this.view.sellNum.string = num.toString();
    }

    changeSellPrice() {
        let num = Number(this.view.sellPrice.string);
        if (num <= 0) {
            num = 1;
        }
        this.view.sellPrice.string = num.toString();
    }

    TradingUpCallback(data) {
        cc.log(data);
        MoveingTips.popUp("上架成功");
        GameMgr.dataModalMgr.userInfo.subItemCount(data);
        this.closeSelf();
    }

    reflashList() {
        this.listView.numItems = Math.ceil(this._curData.length / 5);
    }

    //垂直列表渲染器
    onListRender(item: cc.Node, idx: number) {
        let end = idx * 5 + 5;
        let list = this._curData.slice(idx * 5, end);
        item.getComponent(ItemSelectSellItemPanel).setData(list);
    }

    //拉到底了
    onReflashRender() {
    }

    bindBtnEvents() {
        this.view.close.addClick(() => {
            this.closeSelf();
        }, this)

        this.view.itemQuality.addClick(() => {
            this.view.selectItemNode.active = true;
        }, this)

        this.view.selectItemNode.getComponent(ButtonPlus).addClick(() => {
            this.view.selectItemNode.active = false;
        }, this)

        this.view.sell.addClick(() => {
            cc.log("出售")
            if (this._curSelectItemId == 0 || this._curSelectItemMaxCount <= 0) {
                MoveingTips.popUp("请选择要出售的道具及数量");
                return;
            }
            GameMgr.dataModalMgr.socketMar.send(GameMessageID.TradingUp, { price: parseFloat(this.view.sellPrice.string), itemId: this._curSelectItemId, num: Number(this.view.sellNum.string) });
        }, this)

        this.view.sellNumAdd.addClick(() => {
            let num = Number(this.view.sellNum.string);
            num = (num + 1) > this._curSelectItemMaxCount ? this._curSelectItemMaxCount : num + 1;
            this.view.sellNum.string = num.toString();
        }, this)

        this.view.sellNumSub.addClick(() => {
            let num = Number(this.view.sellNum.string);
            num = (num - 1) <= 0 ? 1 : num - 1;
            this.view.sellNum.string = num.toString();
        }, this)
    }

    initNetEvents() {
        EventCenter.on(GameMessageID.TradingUp, this.TradingUpCallback, this);
    }
}
