

import ButtonPlus from "../../../Common/Components/ButtonPlus";
import { UIScreen, UIWindow } from "../../../Common/UIForm";
import FormMgr from "../../../Manager/FormMgr";
import GameMgr from "../../../Manager/GameMgr";
import { EventCenter } from "../../../Net/EventCenter";
import { GameMessageID } from "../../../Net/GameMessageID";
import UIConfig from "../../../UIConfig";
import MoveingTips from "../../alert/MoveingTips";

const { ccclass, property } = cc._decorator;

@ccclass
export default class Vip extends UIWindow {

    @property(ButtonPlus)
    btn_close: ButtonPlus = null;

    @property(ButtonPlus)
    btn_buy: ButtonPlus = null;

    @property(cc.Label)
    lab_buy: cc.Label = null;

    buy_price: number = 98;

    // LIFE-CYCLE CALLBACKS:

    // onLoad () {}

    start() {

        this.bindBtnsEvent();
        this.initNetEvents();
        this.updateUserVip();
    }

    bindBtnsEvent() {
        //返回
        this.btn_close.addClick(async () => {
            this.onClose();
        }, this)


        this.btn_buy.addClick(async () => {
            // this.onClose();
            if (GameMgr.dataModalMgr.userInfo.vip1 != 0) {
                MoveingTips.popUp("已购买")
                return;
            }
            if (GameMgr.dataModalMgr.userInfo.xianShi >= this.buy_price) {
                GameMgr.dataModalMgr.socketMar.send(GameMessageID.OPEN_VIP, {});
            } else {
                MoveingTips.popUp("仙石不足")
            }
        }, this)


    }

    updateUserVip() {
        this.lab_buy.string = GameMgr.dataModalMgr.userInfo.vip1 != 0 ? "已购买" : "购买";
    }

    updateUserVipBack() {
        this.updateUserVip();
        MoveingTips.popUp("购买成功")
    }
    onClose() {
        this.closeSelf();
    }

    initNetEvents() {
        EventCenter.on("updateUserVip", this.updateUserVipBack, this);
    }

    // update (dt) {}
}
