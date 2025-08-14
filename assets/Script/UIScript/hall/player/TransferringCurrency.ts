

import ButtonPlus from "../../../Common/Components/ButtonPlus";
import { UIScreen, UIWindow } from "../../../Common/UIForm";
import FormMgr from "../../../Manager/FormMgr";
import GameMgr from "../../../Manager/GameMgr";
import { EventCenter } from "../../../Net/EventCenter";
import { GameMessageID } from "../../../Net/GameMessageID";
import UIConfig from "../../../UIConfig";
import CocosHelper from "../../../Utils/CocosHelper";
import MoveingTips from "../../alert/MoveingTips";

const { ccclass, property } = cc._decorator;

@ccclass
export default class TransferringCurrency extends UIWindow {

    @property(ButtonPlus)
    btn_close: ButtonPlus = null;

    @property(cc.EditBox)
    playerId: cc.EditBox = null;

    @property(ButtonPlus)
    btn_search: ButtonPlus = null;

    @property(cc.Node)
    player_info: cc.Node = null;

    @property(cc.Sprite)
    player_icon: cc.Sprite = null;

    @property(cc.Label)
    player_name: cc.Label = null;

    @property(cc.Label)
    player_id: cc.Label = null;

    @property(cc.Sprite)
    item_icon: cc.Sprite = null;

    @property(ButtonPlus)
    btn_expand: ButtonPlus = null;

    @property(ButtonPlus)
    btn_retract: ButtonPlus = null;

    @property(cc.Label)
    my_num: cc.Label = null;

    @property(cc.Label)
    lab_stone: cc.Label = null;

    @property(cc.Node)
    itemArr: cc.Node = null;

    @property(ButtonPlus)
    item1: ButtonPlus = null;

    @property(ButtonPlus)
    item2: ButtonPlus = null;

    @property(cc.EditBox)
    edit_gift: cc.EditBox = null;

    @property(cc.Label)
    lab_count: cc.Label = null;

    @property(cc.Label)
    lab_fee: cc.Label = null;

    @property(cc.Label)
    lab_total: cc.Label = null;

    @property(cc.Label)
    lab_num1: cc.Label = null;

    @property(cc.Label)
    lab_num2: cc.Label = null;

    @property(ButtonPlus)
    btn_exchange: ButtonPlus = null;

    @property(ButtonPlus)
    btn_record: ButtonPlus = null;

    stoneType: number = 1

    // LIFE-CYCLE CALLBACKS:

    // onLoad () {}

    start() {

        this.bindBtnsEvent();
        this.initNetEvents();
        this.updateTransferring();
    }

    updateTransferring() {
        // this.player_info.active = false;
        let str: string = "";
        let stoneId: number = 2;
        this.lab_num1.string = GameMgr.dataModalMgr.userInfo.xianShi.toString()
        this.lab_num2.string = GameMgr.dataModalMgr.userInfo.shenShi.toString()
        if (this.stoneType == 1) {
            stoneId = 2;
            str = `${GameMgr.dataModalMgr.userInfo.xianShi.toString()}`;
            this.lab_stone.string = "赠送仙石数："
        } else {
            stoneId = 3;
            str = `${GameMgr.dataModalMgr.userInfo.shenShi.toString()}`;
            this.lab_stone.string = "赠送神石数："
        }
        this.lab_count.string = this.edit_gift.string;
        this.lab_fee.string = (Number(this.edit_gift.string) * 0.08).toFixed(2);
        this.lab_total.string = (Number(this.edit_gift.string) + Number(this.edit_gift.string) * 0.08).toFixed(2);
        CocosHelper.setItemIcon(`Items/${stoneId}`, this.item_icon);
        this.my_num.string = str;
    }

    bindBtnsEvent() {
        //返回
        this.btn_close.addClick(async () => {
            this.onClose();
            console.log("返回")
        }, this)

        this.btn_expand.addClick(async () => {
            this.itemArr.active = !this.itemArr.active;
            this.btn_retract.node.active = true;
            this.btn_expand.node.active = false;
        }, this)

        this.btn_search.addClick(async () => {
            GameMgr.dataModalMgr.socketMar.send(GameMessageID.RECIPOENT_INFO, { userNo: this.playerId.string });
        }, this)


        this.btn_retract.addClick(async () => {
            this.btn_retract.node.active = false;
            this.btn_expand.node.active = true;
            this.itemArr.active = !this.itemArr.active;
        }, this)

        this.item1.addClick(async () => {
            this.stoneType = 1;
            this.updateTransferring();
            this.itemArr.active = !this.itemArr.active;
        }, this)

        this.item2.addClick(async () => {
            this.stoneType = 2;
            this.updateTransferring();
            this.itemArr.active = !this.itemArr.active;
        }, this)


        this.edit_gift.node.on("editing-did-ended", function (event) {
            let num = parseInt(event.string) || 1
            num = num - num % 10
            this.edit_gift.string = num;
            this.updateTransferring();
        }, this)

        this.btn_exchange.addClick(async () => {
            if (this.stoneType == 1) {
                if (Number(this.edit_gift.string) > GameMgr.dataModalMgr.userInfo.xianShi) {
                    MoveingTips.popUp("仙石不足");
                    return
                }
            } else {
                if (Number(this.edit_gift.string) > GameMgr.dataModalMgr.userInfo.shenShi) {
                    MoveingTips.popUp("神石不足");
                    return
                }
            }
            if (this.playerId.string) {
                let amount = parseInt(this.edit_gift.string) || 0
                if (amount <= 0) {
                    MoveingTips.popUp("请输入正确的数量");
                    return
                }
                let data = {
                    toUserNo: this.playerId.string,
                    id: GameMgr.dataModalMgr.userInfo.userId,
                    type: this.stoneType,
                    amount: amount
                }
                GameMgr.dataModalMgr.socketMar.send(GameMessageID.SEND_MAIL, data);
            }

        }, this)

        this.btn_record.addClick(() => {
            FormMgr.open(UIConfig.LingShiRecord, 4)
        }, this)
    }

    onClose() {
        this.closeSelf();
    }

    sendMail() {
        MoveingTips.popUp("支援成功")
        this.closeSelf();
    }

    initNetEvents() {
        EventCenter.on(GameMessageID.RECIPOENT_INFO, this.recipoentInfo, this);
        EventCenter.on(GameMessageID.SEND_MAIL, this.sendMail, this);
    }
    recipoentInfo(msg: any) {
        this.player_info.active = true;
        CocosHelper.loadImage(msg.userInfo.headImgUrl, this.player_icon);
        this.player_name.string = msg.userInfo.name;
        this.player_id.string = msg.userInfo.userNo;
        console.log("msg:", msg)
    }
    // update (dt) {}
}
