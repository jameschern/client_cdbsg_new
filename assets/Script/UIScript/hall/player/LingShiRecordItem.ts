// Learn TypeScript:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/life-cycle-callbacks.html

import ButtonPlus from "../../../Common/Components/ButtonPlus";
import { CultivateMgr } from "../../../Manager/CultivateMgr";
import FormMgr from "../../../Manager/FormMgr";
import GameMgr from "../../../Manager/GameMgr";
import { EventCenter } from "../../../Net/EventCenter";
import { GameMessageID } from "../../../Net/GameMessageID";
import UIConfig from "../../../UIConfig";
import CocosHelper from "../../../Utils/CocosHelper";
import MoveingTips from "../../alert/MoveingTips";

const { ccclass, property } = cc._decorator;

@ccclass
export default class LingShiRecordItem extends cc.Component {


    @property(cc.Label)
    lab_name: cc.Label = null;

    @property(cc.Sprite)
    item_icon: cc.Sprite = null;

    @property(cc.Label)
    lab_time: cc.Label = null;

    @property(cc.Label)
    lab_num: cc.Label = null;


    // LIFE-CYCLE CALLBACKS:

    // onLoad () {}

    start() {
        this.bindBtnsEvent();
        this.initNetEvents();

    }

    bindBtnsEvent() {

    }



    initNetEvents() {

    }
    setData(msg: any, rType: number, tType: number) {
        let itemInfo = GameMgr.dataModalMgr.getItemInfoById(msg.itemId ?? msg.type);
        CocosHelper.setItemIcon(`Items/${itemInfo.id}`, this.item_icon);
        if (rType != 4) {
            this.lab_name.string = msg.sourceType//itemInfo.name;
            this.lab_time.string = msg.createTime;
            this.lab_num.string = msg.amount;
        } else {
            this.lab_time.string = msg.createDate;
            if (tType == 2) {
                this.lab_name.string = "转赠" + msg.toDonationUserName;
                this.lab_num.string = `-${msg.amount + msg.fee}`;
            } else {
                this.lab_name.string = `${msg.toDonationUserName}转赠`;
                this.lab_num.string = `+${msg.amount}`;
            }
        }

    }

    // update (dt) {}
}
