// Learn TypeScript:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/life-cycle-callbacks.html

import ButtonPlus from "../../../Common/Components/ButtonPlus";
import FormMgr from "../../../Manager/FormMgr";
import GameMgr from "../../../Manager/GameMgr";
import { GameMessageID } from "../../../Net/GameMessageID";
import UIConfig from "../../../UIConfig";
import CocosHelper from "../../../Utils/CocosHelper";
import Alert from "../../alert/Alert";
import MoveingTips from "../../alert/MoveingTips";
import { ShopType } from "./ShopPanel";

const { ccclass, property } = cc._decorator;

@ccclass
export default class ItemShopPanel extends cc.Component {

    @property([cc.Node])
    itemList: cc.Node[] = new Array<cc.Node>(4);
    // LIFE-CYCLE CALLBACKS:

    // onLoad () {}

    start() {

    }

    setData(data) {
        for (let i = 0; i < this.itemList.length; ++i) {
            if (i < data.length) {
                let info = GameMgr.dataModalMgr.getItemInfoAndItemPath({ type: data[i].type, id: data[i].itemEquId });
                let itemQuality = this.itemList[i].getComponent(cc.Sprite);
                CocosHelper.setItemIcon(`ItemQuality/${info.itemInfo.quality}`, itemQuality);
                let itemImg = this.itemList[i].getChildByName("itemImg").getComponent(cc.Sprite);
                CocosHelper.setItemIcon(`${info.path}${info.itemInfo.icon}`, itemImg);
                let itemNum = this.itemList[i].getChildByName("itemNum").getComponent(cc.Label);
                itemNum.string = data[i].number;
                let soldout = this.itemList[i].getChildByName("soldout");
                let priceImg = this.itemList[i].getChildByName("price").getComponentInChildren(cc.Sprite);
                CocosHelper.setItemIcon(`Items/${data[i].shopType}`, priceImg);
                let priceNum = this.itemList[i].getChildByName("price").getComponentInChildren(cc.Label);
                priceNum.string = data[i].price;
                let btn = this.itemList[i].getComponent(ButtonPlus);
                if (data[i].number <= 0) {
                    soldout.active = true;
                    btn.interactable = false;
                } else {
                    soldout.active = false;
                    btn.interactable = true;
                }
                btn.addClick(() => {
                    FormMgr.open(UIConfig.ItemInfo, {
                        type: data[i].type, id: data[i].itemEquId, isBuy: {
                            shopType: data[i].shopType, price: data[i].price, callBack: () => {
                                GameMgr.dataModalMgr.socketMar.send(GameMessageID.ShopBuy, { shopType: data[i].shopType, id: data[i].id });
                            }
                        }
                    })
                    // Alert.popUp(0, "是否购买当前道具", (isSure) => {
                    //     if (isSure) {
                    //         cc.log("确定")
                    //     } else {
                    //         cc.log("取消")
                    //     }
                    // })

                }, this)
                this.itemList[i].active = true;
            } else {
                this.itemList[i].active = false;
            }
        }
    }

    // update (dt) {}
}
