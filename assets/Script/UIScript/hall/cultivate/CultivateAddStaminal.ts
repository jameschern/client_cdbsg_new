

import ButtonPlus from "../../../Common/Components/ButtonPlus";
import { UIScreen, UIWindow } from "../../../Common/UIForm";
import { CultivateMgr } from "../../../Manager/CultivateMgr";
import FormMgr from "../../../Manager/FormMgr";
import GameMgr from "../../../Manager/GameMgr";
import { EventCenter } from "../../../Net/EventCenter";
import { GameMessageID } from "../../../Net/GameMessageID";
import UIConfig from "../../../UIConfig";
import CocosHelper from "../../../Utils/CocosHelper";
import MoveingTips from "../../alert/MoveingTips";

const {ccclass, property} = cc._decorator;

@ccclass
export default class CultivateAddStaminal extends UIWindow {
    
    @property(ButtonPlus)
    btn_close: ButtonPlus = null;

    @property(cc.Node)
    item_icon: cc.Node = null;

    @property(cc.RichText)
    desc_text: cc.RichText = null;

    @property(ButtonPlus)
    btn_cancel: ButtonPlus = null;

    @property(ButtonPlus)
    btn_ok: ButtonPlus = null;

    addSpeedItem:number = 0;
    seatIndex:number = 0;
    // LIFE-CYCLE CALLBACKS:

    // onLoad () {}

    start () {

        this.bindBtnsEvent();
        this.initNetEvents();
        this.updateAddStaminal();
    }

    public onShow(params: any): void {

        this.seatIndex = params.seatIndex,
        this.addSpeedItem = params.addSpeedItem
    }

    updateAddStaminal() {
        CocosHelper.setItemIcon(`Items/${this.addSpeedItem}`, this.item_icon.getComponent(cc.Sprite));
        let itemInfo = GameMgr.dataModalMgr.getItemInfoById(this.addSpeedItem);
        this.desc_text.string = `<color=#FFFFFF>本次加速产出需消耗${itemInfo.name}</c><color=#FFE483>X1</color></c>`
    }
    bindBtnsEvent() {
        //返回
        this.btn_close.addClick(async () => {
            this.onClose();
        }, this)

        this.btn_cancel.addClick(async () => {
			this.onClose();
        }, this)

        this.btn_ok.addClick(async () => {
            let count = GameMgr.dataModalMgr.userInfo.getItemCount(this.addSpeedItem)
            if (1 > count) {
                MoveingTips.popUp("道具不足");
                return;
            }
			GameMgr.dataModalMgr.socketMar.send(GameMessageID.CULTIVATE_PILL_REVUP, {index:this.seatIndex});
        }, this)
    }

    onClose() {
        this.closeSelf();
    }
    cultivatePillRevup(data) {
        this.onClose();
    }
    initNetEvents() {
        EventCenter.on(GameMessageID.CULTIVATE_PILL_REVUP, this.cultivatePillRevup, this);
    }

    // update (dt) {}
}
