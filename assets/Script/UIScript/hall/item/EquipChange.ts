// Learn TypeScript:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/life-cycle-callbacks.html

import EquipChange_Auto from "../../../AutoScripts/EquipChange_Auto";
import ListUtil from "../../../Common/Components/ListUtil";
import { UIWindow } from "../../../Common/UIForm";
import GameMgr from "../../../Manager/GameMgr";
import CocosHelper from "../../../Utils/CocosHelper";
import EquipChangeItem from "./EquipChangeItem";

const { ccclass, property } = cc._decorator;

@ccclass
export default class EquipChange extends UIWindow {

    view: EquipChange_Auto;

    @property(ListUtil)
    listView: ListUtil = null;

    @property(cc.SpriteFrame)
    emptyEquip: cc.SpriteFrame = null;

    // LIFE-CYCLE CALLBACKS:

    _curData = null;
    _itemList = [];

    onLoad() {
        this.initNetEvents();
        this.bindBtnEvents();
    }

    start() {
        if (this._curData.id) {
            let itemInfo = GameMgr.dataModalMgr.getEquipInfoById(this._curData.id);
            if (!itemInfo) {
                cc.log(`读取不到配置表信息 ${this._curData.id}`)
                return;
            }
            CocosHelper.setItemIcon(`ItemQuality/${itemInfo.quality}`, this.view.ItemQuality);
            CocosHelper.setItemIcon(`Equip/equip_${itemInfo.icon}`, this.view.ItemImg);
            //装备评分
            this.view.ItemScore.string = itemInfo.score;
            this.view.curItemName.string = itemInfo.name;
        } else {
            this.view.ItemImg.spriteFrame = null;
            this.view.ItemQuality.spriteFrame = null;
            this.view.ItemScoreTitle.active = false;
            this.view.curItemName.string = "没有穿戴装备";
        }

        let allEuqipList = GameMgr.dataModalMgr.userInfo.getBackpackEquip();
        cc.log(allEuqipList)
        for (let i = 0; i < allEuqipList.length; ++i) {
            let equipInfo = GameMgr.dataModalMgr.getEquipInfoById(allEuqipList[i].id);
            if (equipInfo.position == this._curData.pos && this._curData.id != allEuqipList[i].id) {
                this._itemList.push(equipInfo);
            }
        }
        cc.log(this._itemList)
        this.reflashList();
    }

    public onShow(params: any): void {
        this._curData = params;
    }

    reflashList() {
        this.listView.numItems = this._itemList.length;
        // this.listView.numItems = Math.ceil(this._basicList.length / 2);

        // console.log(Math.ceil(this._basicList.length / 2))
    }

    //垂直列表渲染器
    onListRender(item: cc.Node, idx: number) {

        // let end = idx * 2 + 2;
        // let list = this._basicList.slice(idx * 2, end);
        item.getComponent(EquipChangeItem).setData(this._itemList[idx], this._curData.cardId);
        // item.children[1].getComponent(cc.Label).string = list[1];
    }



    //拉到底了
    onReflashRender() {
        // if (this._serch) {
        //     this.getSerchMails();
        // } else {
        //     this.getMailInfo();
        // }
    }

    initNetEvents() {

    }
    bindBtnEvents() {
        this.view.close.addClick(() => {
            this.closeSelf();
        }, this)
    }

    // update (dt) {}
}
