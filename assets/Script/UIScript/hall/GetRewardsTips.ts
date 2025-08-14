// Learn TypeScript:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/life-cycle-callbacks.html

import GetRewardsTips_Auto from "../../AutoScripts/GetRewardsTips_Auto";
import ButtonPlus from "../../Common/Components/ButtonPlus";
import ListUtil from "../../Common/Components/ListUtil";
import { ModalType } from "../../Common/Struct";
import { ModalOpacity } from "../../Common/SysDefine";
import { UIWindow } from "../../Common/UIForm";
import GameMgr from "../../Manager/GameMgr";
import CocosHelper from "../../Utils/CocosHelper";
import { ItemSpecies } from "./item/ItemInfo";

const { ccclass, property } = cc._decorator;

export enum ItemsId {
    exp = 0,//经验
    ID_PROP1 = 1,//灵石
    ID_PROP2 = 2,//仙石
    ID_PROP3 = 3,//神石
    ID_PROP4 = 4,//金果子
    ID_PROP5 = 5,//木果子
    ID_PROP6 = 6,//水果子
    ID_PROP7 = 7,//火果子
    ID_PROP8 = 8,//土果子
    ID_PROP9 = 9,//白玉花
    ID_PROP10 = 10,//天灵果
    ID_PROP11 = 11,//星海草
    ID_PROP12 = 12,//五行丹
    ID_PROP13 = 13,//初级聚灵丹
    ID_PROP14 = 14,//中级聚灵丹
    ID_PROP15 = 15,//高级聚灵丹
    ID_PROP16 = 16,//残破的宝藏
    ID_PROP17 = 17,//初级五行丹
    ID_PROP18 = 18,//中级五行丹
    ID_PROP19 = 19,//高级五行丹
    ID_PROP20 = 20,//体力丹
    ID_PROP21 = 21,//灵力丹
    ID_PROP22 = 22,//菩提果
    ID_PROP23 = 23,//补天草
    ID_PROP24 = 24,//宁神花
}
/**
 * 恭喜获得
 */
@ccclass
export default class GetRewardsTips extends UIWindow {

    view: GetRewardsTips_Auto;

    @property(cc.Node)
    itemNode: cc.Node = null;

    @property(cc.Node)
    item: cc.Node = null;

    _itemPool: cc.NodePool = null;
    _curData = null;
    _index = 1;
    onLoad() {
        this._itemPool = new cc.NodePool();
        this.node.getChildByName("mask").getComponent(ButtonPlus).addClick(async () => {
            this.view.bg.active = false;
            this.unschedule(this.showItems);
            await this.showAnim();
        }, this)
    }

    public onShow(params: any): void {
		cc.log("GetRewardsTips", params);
        this._curData = params;
        // this._curData = data;
        this.modalType = new ModalType(ModalOpacity.OpacityHigh, false);
    }

    start() {
        if (this._curData) {
            this.initItems();
            this.showItems();
        } else {
            this.closeSelf();
        }
    }

    initItems() {
        for (let i = 0; i < this._curData.length; ++i) {
            let node = cc.instantiate(this.itemNode);
            let info = GameMgr.dataModalMgr.getItemInfoAndItemPath(this._curData[i]);
            // CocosHelper.setItemIcon(`ItemQuality/${info.itemInfo.quality}`, node.getChildByName("itemQuality").getComponent(cc.Sprite));
            CocosHelper.setItemIcon(`${info.path}${info.itemInfo.icon}`, node.getChildByName("itemQuality").getComponentInChildren(cc.Sprite));
            node.getComponentInChildren(cc.Label).string = this._curData[i].number;
            this.view.ScrollView.getComponent(cc.ScrollView).content.addChild(node);
        }
    }

    async showItems() {
        let listView = this.view.ScrollView.getComponent(cc.ScrollView);

        if (this._index >= listView.content.childrenCount) {
            this.unschedule(this.showItems);
            return;
        }
        listView.content.children[this._index].active = true;
        listView.scrollTo(cc.v2(0, 0), 0.1);
        let spine = listView.content.children[this._index].getComponent(sp.Skeleton);
        // spine.setAnimation(0, "animation", false);
        spine.setCompleteListener(() => {
            listView.content.children[this._index].getChildByName("itemQuality").opacity = 255;
            this._index++;
            this.showItems();
        })
    }

    //垂直列表渲染器
    onListRender(item: cc.Node, idx: number) {
        let info = GameMgr.dataModalMgr.getItemInfoAndItemPath(this._curData[idx]);
        CocosHelper.setItemIcon(`ItemQuality/${info.itemInfo.quality}`, item.getChildByName("itemQuality").getComponent(cc.Sprite));
        CocosHelper.setItemIcon(`${info.path}${info.itemInfo.icon}`, item.getChildByName("itemQuality").getComponentInChildren(cc.Sprite));
        item.getComponentInChildren(cc.Label).string = this._curData[idx].number;
    }
    async showAnim() {
        await this.AsyncItemAnim();
        this.scheduleOnce(this.closeSelf, 0.5);
    }

    async AsyncItemAnim() {
        return new Promise(async (resolve, reject) => {
            for (let i = 0; i < this._curData.length; ++i) {
                // if (this._curData[i].type == ItemSpecies.equip) {
                //     let path = "Equip/equip_";
                //     let itemInfo = GameMgr.dataModalMgr.getEquipInfoById(this._curData[i].id);
                //     this.showItemAnim(path, itemInfo.quality, itemInfo.icon);
                //     continue;
                // }
                if (this._curData[i].type == ItemSpecies.currency || this._curData[i].type == ItemSpecies.material || this._curData[i].type == ItemSpecies.pill || this._curData[i].type == ItemSpecies.other) {//|| this._curData[i].type == ItemSpecies.shard
                    // if (this._curData[i].id == 0) {
                    //     this.scheduleOnce(this.showExpAnim, 0);
                    //     // GameMgr.dataModalMgr.userInfo.addUserLvExp(this._curData[i].number)
                    //     continue;
                    // }
                    // if (this._curData[i].id == 1) {
                    //     // this.scheduleOnce(this.showCoinAnim, 0);
                    //     this.showCoinAnim(1)
                    //     continue;
                    // }
                    // if (this._curData[i].id == 2) {
                    //     // this.scheduleOnce(this.showCoinAnim, 0);
                    //     this.showCoinAnim(2)
                    //     continue;
                    // }
                    // if (this._curData[i].id == 3) {
                    //     // this.scheduleOnce(this.showCoinAnim, 0);
                    //     this.showCoinAnim(3)
                    //     continue;
                    // }
                    // if (this._curData[i].id == 6) {
                    //     continue;
                    // }
                    let itemInfo = GameMgr.dataModalMgr.getItemInfoById(this._curData[i].id);
                    this.showItemAnim("Items/", itemInfo.quality, itemInfo.icon);
                }
            }
            resolve(true);
        })
    }

    // async showGoldAnim() {
    //     for (let i = 0; i < 5; ++i) {
    //         // await CocosHelper.sleepSync(0.05);
    //         let node = this.getItemNode();
    //         CocosHelper.stopTween(node);
    //         node.position = cc.v3(0, 0);
    //         CocosHelper.setItemIcon(`Items/${ItemsId.ID_PROP2}`, node.getComponentInChildren(cc.Sprite));
    //         node.getComponent(cc.Sprite).enabled = false;
    //         this.node.addChild(node);
    //         node.active = true;
    //         //贝塞尔曲线
    //         // CocosHelper.runTweenSync(node, cc.tween().bezierTo(0.3, cc.v2(150, 0), cc.v2(300, 300), cc.v2(0, 585)).call(() => {
    //         //     node.active = false;
    //         //     this.removeItemNode(node);
    //         // }))
    //         let limitX = Math.floor(Math.random() * 300);
    //         let limitY = Math.floor(Math.random() * 300);

    //         CocosHelper.runTweenSync(node, cc.tween().to(0.3, { position: cc.v2(limitX, limitY), scale: 1 }, cc.easeOut(3.0)).to(0.2, { position: cc.v2(200, 585), scale: 0.5 }).call(() => {
    //             node.active = false;
    //             this.removeItemNode(node);
    //         }))
    //     }
    // }

    // async showCoinAnim() {
    //     for (let i = 0; i < 5; ++i) {
    //         // await CocosHelper.sleepSync(0.05);
    //         let node = this.getItemNode();
    //         CocosHelper.stopTween(node);
    //         node.position = cc.v3(0, 0);
    //         let itemInfo = GameMgr.dataModalMgr.getItemInfoById(ItemsId.ID_PROP1);
    //         CocosHelper.setItemIcon(`Items/${itemInfo.icon}`, node.getComponentInChildren(cc.Sprite));
    //         node.getComponent(cc.Sprite).enabled = false;
    //         this.node.addChild(node);
    //         node.active = true;
    //         //贝塞尔曲线
    //         // CocosHelper.runTweenSync(node, cc.tween().bezierTo(0.3, cc.v2(150, 0), cc.v2(300, 300), cc.v2(0, 585)).call(() => {
    //         //     node.active = false;
    //         //     this.removeItemNode(node);
    //         // }))
    //         let limitX = Math.floor(Math.random() * 300);
    //         let limitY = Math.floor(Math.random() * 300);

    //         CocosHelper.runTweenSync(node, cc.tween().to(0.3, { position: cc.v2(limitX, limitY), scale: 1 }, cc.easeOut(3.0)).to(0.2, { position: cc.v2(0, 585), scale: 0.5 }).call(() => {
    //             node.active = false;
    //             this.removeItemNode(node);
    //         }))
    //     }
    // }

    async showCoinAnim(currency:number) {
        for (let i = 0; i < 5; ++i) {
            // await CocosHelper.sleepSync(0.05);
            let node = this.getItemNode();
            CocosHelper.stopTween(node);
            node.position = cc.v3(0, 0);
            let itemInfo = GameMgr.dataModalMgr.getItemInfoById(currency);
            CocosHelper.setItemIcon(`Items/${itemInfo.icon}`, node.getComponentInChildren(cc.Sprite));
            node.getComponent(cc.Sprite).enabled = false;
            this.node.addChild(node);
            node.active = true;
            //贝塞尔曲线
            // CocosHelper.runTweenSync(node, cc.tween().bezierTo(0.3, cc.v2(150, 0), cc.v2(300, 300), cc.v2(0, 585)).call(() => {
            //     node.active = false;
            //     this.removeItemNode(node);
            // }))
            let limitX = Math.floor(Math.random() * 300);
            let limitY = Math.floor(Math.random() * 300);

            CocosHelper.runTweenSync(node, cc.tween().to(0.3, { position: cc.v2(limitX, limitY), scale: 1 }, cc.easeOut(3.0)).to(0.2, { position: cc.v2(0, 585), scale: 0.5 }).call(() => {
                node.active = false;
                this.removeItemNode(node);
            }))
        }
    }

    async showExpAnim() {
        for (let i = 0; i < 5; ++i) {
            // await CocosHelper.sleepSync(0.05);
            let node = this.getItemNode();
            CocosHelper.stopTween(node);
            node.position = cc.v3(0, 0);
            CocosHelper.setItemIcon(`Items/${ItemsId.exp}`, node.getComponentInChildren(cc.Sprite));
            node.getComponent(cc.Sprite).enabled = false;
            this.node.addChild(node);
            node.active = true;

            //贝塞尔曲线
            // CocosHelper.runTweenSync(node, cc.tween().bezierTo(0.3, cc.v2(-150, 0), cc.v2(-300, 300), cc.v2(-300, 565)).call(() => {
            //     node.active = false;
            //     this.removeItemNode(node);
            // }))

            let limitX = Math.floor(Math.random() * -300);
            let limitY = Math.floor(Math.random() * 300);

            CocosHelper.runTweenSync(node, cc.tween().to(0.3, { position: cc.v2(limitX, limitY), scale: 1 }, cc.easeOut(3.0)).to(0.2, { position: cc.v2(-300, 565), scale: 0.5 }).call(() => {
                node.active = false;
                this.removeItemNode(node);
            }))
        }
    }

    showItemAnim(path, quality, img) {
        let node = this.getItemNode();
        CocosHelper.stopTween(node);
        node.position = cc.v3(0, 0);
        node.getComponent(cc.Sprite).enabled = true;
        // CocosHelper.setItemIcon(`ItemQuality/${quality}`, node.getComponent(cc.Sprite));
        CocosHelper.setItemIcon(`${path}${img}`, node.getComponentInChildren(cc.Sprite));
        this.node.addChild(node);
        node.active = true;

        let limitX = Math.floor(Math.random() * (300 + 300) + 1) - 300;
        let limitY = Math.floor(Math.random() * -300);

        CocosHelper.runTweenSync(node, cc.tween().to(0.3, { position: cc.v2(limitX, limitY), scale: 1 }, cc.easeOut(3.0)).to(0.2, { position: cc.v2(235, -595), scale: 0.5 }).call(() => {
            node.active = false;
            this.removeItemNode(node);
        }))

        // CocosHelper.runTweenSync(node, cc.tween().to(0.5, { position: cc.v2(235, -595), angle: 360 * 3 }).call(() => {
        // }))
    }

    // showRoleExpAnim() {
    //     if (this._curExpNumer >= this._maxNum) {
    //         this.unschedule(this.showCoinAnim);
    //         return;
    //     }
    //     let node = this.getItemNode();
    //     let itemInfo = GameMgr.dataModalMgr.getItemInfoById(ItemsId.exp);
    //     CocosHelper.setItemIcon(`Items/${itemInfo.icon}`, this.item.getComponentInChildren(cc.Sprite));
    //     node.getComponent(cc.Sprite).enabled = false;
    //     this.node.addChild(node);
    //     node.active = true;
    //     CocosHelper.runTweenSync(node, cc.tween().bezierTo(0.5, cc.v2(0, 0), cc.v2(100, 100), cc.v2(-300, 565)).call(() => {
    //         node.active = false;
    //         node.position = cc.v3(0, 0);
    //         this.removeItemNode(node);
    //     }))
    //     this._curExpNumer++;
    // }

    getItemNode() {
        if (this._itemPool.size() > 0) {
            return this._itemPool.get();
        } else {
            return cc.instantiate(this.item);
        }
    }
    removeItemNode(np: cc.Node) {
        this._itemPool.put(np);
    }

}
