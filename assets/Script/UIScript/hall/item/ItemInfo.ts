// Learn TypeScript:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/life-cycle-callbacks.html

import ItemInfo_Auto from "../../../AutoScripts/ItemInfo_Auto";
import ListUtil from "../../../Common/Components/ListUtil";
import { ModalType } from "../../../Common/Struct";
import { ModalOpacity } from "../../../Common/SysDefine";
import { UIWindow } from "../../../Common/UIForm";
import FormMgr from "../../../Manager/FormMgr";
import GameMgr from "../../../Manager/GameMgr";
import NoviceGuideMgr from "../../../Manager/NoviceGuideMgr";
import { GameMessageID } from "../../../Net/GameMessageID";
import UIConfig from "../../../UIConfig";
import CocosHelper from "../../../Utils/CocosHelper";

const { ccclass, property } = cc._decorator;


export enum ItemSpecies {
    currency = 1,//货币
    material = 2,//材料
    pill = 3,//丹药
    other = 4,//其他
}


export enum EquipPos {
    artifact = 0,
    weapon = 1,
    jacket = 2,
    belt = 3,
    Shoes = 4,
    horse = 5,
}

@ccclass
export default class ItemInfo extends UIWindow {

    view: ItemInfo_Auto;
    // LIFE-CYCLE CALLBACKS:

    @property(ListUtil)
    listView: ListUtil = null;

    _basicList = [];
    _maxCount = 0;

    _curData = null;
    onLoad() {
        this.initNetEvents();
        this.bindBtnEvents();
    }


    public onShow(params: any): void {
        this._curData = params;
        this.modalType = new ModalType(ModalOpacity.OpacityHalf, false);
    }


    start() {

        let info = GameMgr.dataModalMgr.getItemInfoAndItemPath(this._curData);
        let node = null;
        let itemInfo = null;

        // if (this._curData.type == ItemSpecies.equip) {
        //     node = this.view.equipInfoNode;
        //     node.active = true;
        //     itemInfo = GameMgr.dataModalMgr.getEquipInfoById(this._curData.id);
        //     //星级
        //     let starsNode = node.getChildByName("itemQuality").getChildByName("starNode");
        //     for (let i = 0; i < starsNode.childrenCount; ++i) {
        //         if (i < itemInfo.starLv) {
        //             starsNode.children[i].active = true;
        //         } else {
        //             starsNode.children[i].active = false;
        //         }
        //     }
        //     //装备类型
        //     switch (itemInfo.position) {
        //         case EquipPos.weapon:
        //             node.getChildByName("equipPointTitle").getComponentInChildren(cc.Label).string = "武器";
        //             break;
        //         case EquipPos.jacket:
        //             node.getChildByName("equipPointTitle").getComponentInChildren(cc.Label).string = "上衣";
        //             break;
        //         case EquipPos.belt:
        //             node.getChildByName("equipPointTitle").getComponentInChildren(cc.Label).string = "腰带";
        //             break;
        //         case EquipPos.Shoes:
        //             node.getChildByName("equipPointTitle").getComponentInChildren(cc.Label).string = "鞋子";
        //             break;
        //     }

        //     //装备评分
        //     node.getChildByName("equipScoreTitle").getComponentInChildren(cc.Label).string = itemInfo.score;

        //     let basic = JSON.parse(itemInfo.basicAttribute);
        //     cc.log(basic)
        //     this.checkBasic(basic)

        //     if (this._curData.isWear) {
        //         this.view.BtnOff.node.active = true;
        //         this.view.BtnOn.node.active = true;
        //     } else {
        //         this.view.BtnOff.node.active = false;
        //         this.view.BtnOn.node.active = false;
        //     }
        // }

        if (this._curData.type == ItemSpecies.material || this._curData.type == ItemSpecies.pill || this._curData.type == ItemSpecies.other) {
            node = this.view.itemInfoNode;
            node.active = true;
            itemInfo = GameMgr.dataModalMgr.getItemInfoById(this._curData.id);
            if (!this._curData.isBuy && itemInfo.isUse && !this._curData.onlyShow) {
                this.view.AllUse.node.active = true;
                this.view.AllUse.node.getComponentInChildren(cc.Label).string = "使用";
                this.view.selectNumNode.active = true;
                this._maxCount = GameMgr.dataModalMgr.userInfo.getItemCount(this._curData.id);
            } else {
                this.view.AllUse.node.active = false;
            }
        }

        // if (this._curData.type == ItemSpecies.shard) {
        //     node = this.view.itemInfoNode;
        //     node.active = true;
        //     itemInfo = GameMgr.dataModalMgr.getItemInfoById(this._curData.id);
        //     if (!this._curData.isBuy && itemInfo.isUse && !this._curData.onlyShow) {
        //         this.view.AllUse.node.active = true;
        //         this.view.AllUse.node.getComponentInChildren(cc.Label).string = "合成";
        //         this.view.selectNumNode.active = true;
        //         this._maxCount = (GameMgr.dataModalMgr.userInfo.getItemCount(this._curData.id) / itemInfo.synNumber) | 0;
        //     } else {
        //         this.view.AllUse.node.active = false;
        //     }
        // }


        CocosHelper.setItemIcon(`ItemQuality/${info.itemInfo.quality}`, node.getChildByName("itemQuality").getComponent(cc.Sprite));
        CocosHelper.setItemIcon(`${info.path}${info.itemInfo.icon}`, node.getChildByName("itemQuality").getComponentInChildren(cc.Sprite));
        if (!this._curData.onlyShow) {
            node.getChildByName("itemNumberTitle").getComponentInChildren(cc.Label).string = GameMgr.dataModalMgr.userInfo.getItemCount(this._curData.id);
        } else {
            node.getChildByName("itemNumberTitle").active = false;
        }
        node.getChildByName("itemName").getComponent(cc.Label).string = itemInfo.name;
        //道具描述
        node.getChildByName("itemDesc").getComponent(cc.Label).string = itemInfo.context;

        if (this._curData.isBuy) {
            node.getChildByName("priceNode").getComponentInChildren(cc.Label).string = this._curData.isBuy.price;
            CocosHelper.setItemIcon(`Items/${this._curData.isBuy.shopType}`, node.getChildByName("priceNode").getComponentInChildren(cc.Sprite));
            node.getChildByName("priceNode").active = true;
            this.view.Buy1.node.active = true;
            this.view.Buy2.node.active = true;
        } else {
            this.view.Buy1.node.active = false;
            this.view.Buy2.node.active = false;
            node.getChildByName("priceNode").active = false;
        }
    }

    reflashList() {
        this.listView.numItems = Math.ceil(this._basicList.length / 2);
    }

    //垂直列表渲染器
    onListRender(item: cc.Node, idx: number) {
        let end = idx * 2 + 2;
        let list = this._basicList.slice(idx * 2, end);
        item.children[0].getComponent(cc.Label).string = list[0] ? list[0] : "";
        item.children[1].getComponent(cc.Label).string = list[1] ? list[1] : "";
    }

    //拉到底了
    onReflashRender() {
    }

    checkBasic(data) {
        Object.keys(data).forEach(element => {
            switch (element) {
                case "atk":
                    this._basicList.push(`攻击：${data[element]}`);
                    break;
                case "def":
                    this._basicList.push(`防御：${data[element]}`);
                    break;
                case "hp":
                    this._basicList.push(`生命：${data[element]}`);
                    break;
                case "chc":
                    this._basicList.push(`暴击：${data[element]}`);
                    break;
                case "chclmpact":
                    this._basicList.push(`暴伤：${data[element]}`);
                    break;
                case "defChc":
                    this._basicList.push(`抗暴：${data[element]}`);
                    break;
                case "htt":
                    this._basicList.push(`命中：${data[element]}`);
                    break;
                case "dodge":
                    this._basicList.push(`闪避：${data[element]}`);
                    break;
                case "afb":
                    this._basicList.push(`反击：${data[element]}`);
                    break;
                case "combo":
                    this._basicList.push(`连击：${data[element]}`);
                    break;
                case "leech":
                    this._basicList.push(`吸血：${data[element]}`);
                    break;
                case "speed":
                    this._basicList.push(`速度：${data[element]}`);
                    break;
            }
        })
        this.reflashList();
    }

    changeUseNum(add) {
        let num = Number(this.view.selectEdit.string) ? Number(this.view.selectEdit.string) : 1;

        if (add) {
            num = (num + 1) > this._maxCount ? this._maxCount : (num + 1);
        } else {
            num = (num - 1) < 1 ? 1 : (num - 1);
        }
        this.view.selectEdit.string = num.toString();
    }

    checkUseNum() {
        let num = Number(this.view.selectEdit.string) ? Number(this.view.selectEdit.string) : 1;
        if (num > this._maxCount) {
            num = this._maxCount;
        }
        if (num <= 0) {
            num = 1;
        }
        this.view.selectEdit.string = Math.abs(num).toString();
    }

    initNetEvents() {

    }
    bindBtnEvents() {
        this.view.close1.addClick(() => {
            this.closeSelf();
        }, this)

        this.view.close2.addClick(() => {
            this.closeSelf();
        }, this)


        this.view.AllUse.addClick(() => {
            cc.log("全部使用");
            GameMgr.dataModalMgr.socketMar.send(GameMessageID.UseItem, { itemId: this._curData.id, useNumber: this.view.selectEdit.string });
        }, this)

        this.view.BtnOff.addClick(() => {
            cc.log("脱下");
            GameMgr.dataModalMgr.socketMar.send(GameMessageID.UnWear, { cardId: this._curData.cardId, equId: this._curData.id });
        }, this)

        this.view.BtnOn.addClick(() => {
            cc.log("替换");
            FormMgr.open(UIConfig.EquipChange, this._curData);

        }, this)

        this.view.Buy1.addClick(() => {
            this._curData.isBuy.callBack();
        }, this)

        this.view.Buy2.addClick(() => {
            this._curData.isBuy.callBack();
        }, this)

        this.view.add.addClick(() => {
            cc.log("+")
            this.changeUseNum(true)
        }, this)

        this.view.sub.addClick(() => {
            cc.log("-")
            this.changeUseNum(false)
        }, this)

        this.view.max.addClick(() => {
            this.view.selectEdit.string = this._maxCount.toString();
        }, this)
    }

    // update (dt) {}
}
