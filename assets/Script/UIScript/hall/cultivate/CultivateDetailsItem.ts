// Learn TypeScript:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/life-cycle-callbacks.html

import ButtonPlus from "../../../Common/Components/ButtonPlus";
import { CultivateMgr } from "../../../Manager/CultivateMgr";
import GameMgr from "../../../Manager/GameMgr";
import { EventCenter } from "../../../Net/EventCenter";
import { GameMessageID } from "../../../Net/GameMessageID";
import CocosHelper from "../../../Utils/CocosHelper";
import MoveingTips from "../../alert/MoveingTips";

const { ccclass, property } = cc._decorator;

@ccclass
export default class CultivateDetailsItem extends cc.Component {

    @property(cc.Label)
    lab_tili: cc.Label = null;

    @property(cc.Label)
    lab_name: cc.Label = null;

    @property(cc.Sprite)
    item_icon: cc.Sprite = null;

    @property(cc.Sprite)
    sp_flag: cc.Sprite = null;

    @property(ButtonPlus)
    btn_click: ButtonPlus = null;

    @property(cc.Label)
    lab_click: cc.Label = null;

    // LIFE-CYCLE CALLBACKS:
    seatIndex: number = 0;
    itemId: number = 0;
    // onLoad () {}
    start() {
        this.bindBtnsEvent();
        this.initNetEvents();
    }

    bindBtnsEvent() {
        this.btn_click.addClick(async () => {
            // console.log('btn_click');
            let data = {
                index: this.seatIndex,
                itemId: this.itemId
            }
            GameMgr.dataModalMgr.socketMar.send(GameMessageID.CULTIVATE_PLACE_PLAYER, data);
        }, this)

    }



    initNetEvents() {
        // EventCenter.on("changeCheckPoint", this.changeCurCheckPoint, this);
        // EventCenter.on("AliPayAuthCode", this.sendAuthCode, this);
        // EventCenter.on(GameMessageID.GetAuthInfo, this.getAuthInfo, this);
        // EventCenter.on(GameMessageID.GetQQQUN, this.GetQQQUNCallback, this);
        // EventCenter.on(GameMessageID.SKILL_HEARTBEAT, this.skillHeartbeat, this);
    }
    setData(idx: number, seatIndex: number) {
        let seats = CultivateMgr.ins.seat_playerId;
        this.seatIndex = seatIndex;
        let item = GameMgr.dataModalMgr.getItemInfoById(seats[idx]);
        this.itemId = item.id;
        this.lab_name.string = item.name;
        CocosHelper.setItemIcon(`Items/${seats[idx]}`, this.item_icon);
        let seat = CultivateMgr.ins.getCurSeatInfo(seatIndex);
        this.lab_click.string = seat.tierId ? "替 换" : "修 炼";
    }


    // update (dt) {}
}
