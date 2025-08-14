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

const { ccclass, property } = cc._decorator;

@ccclass
export default class ItemSpecialPackPanel extends cc.Component {

    @property(cc.Label)
    lab_title: cc.Label = null;

    @property(cc.Label)
    lab_titleTips: cc.Label = null;

    @property(cc.Node)
    rewardNode: cc.Node = null;

    @property(ButtonPlus)
    btn_buy: ButtonPlus = null;

    @property(ButtonPlus)
    btn_soldOut: ButtonPlus = null;

    @property(cc.Label)
    lab_buy: cc.Label = null;

    @property(cc.Label)
    lab_refreshTime: cc.Label = null;

    @property(cc.Sprite)
    spr_coinType: cc.Sprite = null;



    // LIFE-CYCLE CALLBACKS:

    // onLoad () {}

    start() {

    }

    setData(data) {
        this.lab_title.string = data.name;
        this.lab_titleTips.string = `限购:(${data.buyNumber}/${data.maxNumber})`;
        this.lab_buy.string = `x${data.price} 购买`;
        this.lab_refreshTime.string = `刷新时间:${data.updateTime}`;
        CocosHelper.setItemIcon(`Items/${data.useItem}`,this.spr_coinType);

        if (data.buyNumber < data.maxNumber) {
            this.btn_soldOut.node.active = false;
            this.btn_buy.node.active = true;
        } else {
            this.btn_soldOut.node.active = true;
            this.btn_buy.node.active = false;
        }

        for (let i = 0; i < this.rewardNode.childrenCount; ++i) {
            if (i < data.itemInfo.length) {
                let info = GameMgr.dataModalMgr.getItemInfoAndItemPath(data.itemInfo[i]);
                CocosHelper.setItemIcon(`ItemQuality/${info.itemInfo.quality}`, this.rewardNode.children[i].getComponent(cc.Sprite));
                CocosHelper.setItemIcon(`${info.path}${info.itemInfo.icon}`, this.rewardNode.children[i].getComponentInChildren(cc.Sprite));
                this.rewardNode.children[i].getComponentInChildren(cc.Label).string = data.itemInfo[i].number;
                this.rewardNode.children[i].getComponent(ButtonPlus).addClick(() => {
                    FormMgr.open(UIConfig.ItemInfo, {
                        id: data.itemInfo[i].id,
                        type: data.itemInfo[i].type,
                        onlyShow: true,
                    })
                }, this)
                this.rewardNode.children[i].active = true;
            } else {
                this.rewardNode.children[i].active = false;
            }
        }

        this.btn_buy.addClick(() => {
            GameMgr.dataModalMgr.socketMar.send(GameMessageID.BuyGift, { giftId: data.id });
        }, this)

    }

    // update (dt) {}
}
