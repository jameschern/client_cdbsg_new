// Learn TypeScript:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/life-cycle-callbacks.html

import BagPanel_Auto from "../../../AutoScripts/BagPanel_Auto";
import ListUtil from "../../../Common/Components/ListUtil";
import { UIFixed, UIWindow } from "../../../Common/UIForm";
import { BagMgr } from "../../../Manager/BagMgr";
import FormMgr from "../../../Manager/FormMgr";
import GameMgr from "../../../Manager/GameMgr";
import NoviceGuideMgr from "../../../Manager/NoviceGuideMgr";
import SoundMgr from "../../../Manager/SoundMgr";
import { EventCenter } from "../../../Net/EventCenter";
import { GameMessageID } from "../../../Net/GameMessageID";
import UIConfig from "../../../UIConfig";
import CocosHelper from "../../../Utils/CocosHelper";
import MoveingTips from "../../alert/MoveingTips";
import BagItem from "./BagItem";
import ItemBag from "./ItemBag";

const { ccclass, property } = cc._decorator;

enum BagType {
    material = 1,//材料
    pill = 2,//丹药
    other = 3,//其他
}

@ccclass
export default class BagPanel extends UIWindow {

    @property(ListUtil)
    listView: ListUtil = null;

    view: BagPanel_Auto;

    bagType = BagType.material;

    bagItemIndex: number = -1;


    private _curData = null;
    private _allData = null;

    onLoad() {
        BagMgr.ins.sortSetBagItem();
        this.bindBtnEvents();
        this.initNetEvents();
        this.reflashList(BagMgr.ins.materials.length);
        // this._itemRewardTipsPool = new cc.NodePool();
    }

    start() {
        this.updateBottomItem(-1)
    }

    changeType(target) {
        console.log('target:', target)
        // let type = target.node._name[target.node._name.length - 1];
        // this._bagType = type;

        // this.itemSplitByType();
    }

    public onShow(params: any): void {
        // GameMgr.dataModalMgr.socketMar.send(GameMessageID.BAG_INFO, {});
    }

    reflashList(length: number) {

        this.listView.numItems = length;

    }

    //垂直列表渲染器
    onListRender(item: cc.Node, idx: number) {
        // console.log('item:',item)
        // console.log('idx:',idx)
        let itemdata: any = null;

        switch (this.bagType) {
            case BagType.material:
                itemdata = BagMgr.ins.materials[idx]
                break;
            case BagType.pill:
                itemdata = BagMgr.ins.potions[idx]
                break;
            case BagType.other:
                itemdata = BagMgr.ins.others[idx]
                break;
            default:
                break;
        }
        item.getComponent(BagItem).setData(itemdata, idx);
    }

    //拉到底了
    onReflashRender() {
        console.log('onReflashRender')
        // if (this._serch) {
        //     this.getSerchMails();
        // } else {
        //     this.getMailInfo();
        // }
    }

    updateBagInfo(data) {

    }



    bindBtnEvents() {
        this.view.btn_close.addClick(() => {
            this.closeSelf();
        }, this)
        this.view.toggle1.node.on("click", () => {
            SoundMgr.inst.playEffect("Sounds/clickbtn");
            this.bagType = BagType.material;
            this.closeSelectItem();
            this.updateBottomItem(-1);
            this.reflashList(BagMgr.ins.materials.length);
        }, this)
        this.view.toggle2.node.on("click", () => {
            SoundMgr.inst.playEffect("Sounds/clickbtn");
            this.bagType = BagType.pill;
            this.closeSelectItem();
            this.updateBottomItem(-1);
            this.reflashList(BagMgr.ins.potions.length);
        }, this)
        this.view.toggle3.node.on("click", () => {
            SoundMgr.inst.playEffect("Sounds/clickbtn");
            this.bagType = BagType.other;
            this.closeSelectItem();
            this.updateBottomItem(-1);
            this.reflashList(BagMgr.ins.others.length);
        }, this)
        this.view.btn_sel.addClick(() => {
            if (this._curData) {
                // let info = GameMgr.dataModalMgr.getItemInfoById(this._curData.id)
                // this._curData.number
                GameMgr.dataModalMgr.socketMar.send(GameMessageID.SELL_ITEM, { itemId: this._curData.id, num: this._curData.number });
            }
        }, this)
    }


    initNetEvents() {
        EventCenter.on("clickBagItem", this.clickBagItem, this);
        EventCenter.on(GameMessageID.BAG_INFO, this.updateBagInfo, this);
        EventCenter.on(GameMessageID.SELL_ITEM, this.onSellItem, this);
    }

    onSellItem(msg) {
        MoveingTips.popUp("已出售");
        if (this.bagType == BagType.other) {
            BagMgr.ins.sortSetBagItem();
            this.reflashList(BagMgr.ins.others.length)
            this.updateBottomItem(-1)
        }
    }

    clickBagItem(index: number) {
        // if(this.bagItemIndex != -1) {
        //     let bagItem = this.view.bag_content.children[this.bagItemIndex].getComponent(BagItem);
        //     bagItem.bg_select.active = false;
        // }
        this.closeSelectItem();
        this.bagItemIndex = index;
        let item = this.view.bag_content.children[this.bagItemIndex].getComponent(BagItem);
        item.bg_select.active = true;
        this.updateBottomItem(this.bagItemIndex)
    }
    closeSelectItem() {

        if (this.bagItemIndex != -1) {
            let item = this.view.bag_content.children[this.bagItemIndex];
            if (item) {
                let bagItem = item.getComponent(BagItem);
                bagItem.bg_select.active = false;
            }

        }
    }
    updateBottomItem(nIndex: number) {
        let itemdata: any = null;
        switch (this.bagType) {
            case BagType.material:
                itemdata = BagMgr.ins.materials[nIndex]
                break;
            case BagType.pill:
                itemdata = BagMgr.ins.potions[nIndex]
                break;
            case BagType.other:
                itemdata = BagMgr.ins.others[nIndex]
                break;
            default:
                break;
        }
        this._curData = itemdata
        this.view.bag_item.active = false;
        this.view.item_name.string = "";
        this.view.item_desc.string = "";
        if (nIndex != -1) {
            this.view.bag_item.active = true;
            let itemInfo = GameMgr.dataModalMgr.getItemInfoById(itemdata.id);
            CocosHelper.setItemIcon(`Items/${itemInfo.id}`, this.view.bag_item.getChildByName("Img").getComponent(cc.Sprite));
            this.view.item_name.string = itemInfo.name;
            this.view.item_desc.string = itemInfo.context || "";
            this.view.bag_item.getChildByName("ProgressBar").active = false;
            this.view.bag_item.getChildByName("num").active = false;
            this.view.btn_sel.node.active = itemInfo.isSell == 1
        } else {
            this.view.btn_sel.node.active = false
        }

    }
    // update (dt) {}
}
