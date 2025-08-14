

import ButtonPlus from "../../../Common/Components/ButtonPlus";
import { UIScreen, UIWindow } from "../../../Common/UIForm";
import FormMgr from "../../../Manager/FormMgr";
import GameMgr from "../../../Manager/GameMgr";
import { GameMessageID } from "../../../Net/GameMessageID";
import UIConfig from "../../../UIConfig";
import CocosHelper from "../../../Utils/CocosHelper";

const { ccclass, property } = cc._decorator;

@ccclass
export default class MarketBuySuccessPanel extends UIWindow {

    @property(cc.Node)
    sp_icon: cc.Node = null;

    @property(cc.Label)
    lab_name: cc.Label = null;

    @property(cc.Label)
    lab_count: cc.Label = null;

    @property(ButtonPlus)
    btn_close: ButtonPlus = null;

    @property(ButtonPlus)
    btn_ok: ButtonPlus = null;


    // LIFE-CYCLE CALLBACKS:

    // onLoad () {}

    start() {

        this.bindBtnsEvent();
        this.initNetEvents();

    }

    public onShow(params: any): void {
        let item = GameMgr.dataModalMgr.getItemInfoById(params[0].id);
        CocosHelper.setItemIcon(`Items/${item.id}`, this.sp_icon.getComponent(cc.Sprite));
        this.lab_name.string = item.name;
        this.lab_count.string = `x${params[0].number}`
    }

    bindBtnsEvent() {
        //返回
        this.btn_close.addClick(async () => {
            this.onClose();

        }, this)

        this.btn_ok.addClick(async () => {
            this.onClose();
        }, this)
    }

    onClose() {
        this.closeSelf();
    }


    initNetEvents() {
        // EventCenter.on("changeCheckPoint", this.changeCurCheckPoint, this);

    }

    // update (dt) {}
}
