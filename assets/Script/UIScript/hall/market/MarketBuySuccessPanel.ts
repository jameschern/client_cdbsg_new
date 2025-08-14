

import ButtonPlus from "../../../Common/Components/ButtonPlus";
import { UIScreen, UIWindow } from "../../../Common/UIForm";
import { CultivateMgr } from "../../../Manager/CultivateMgr";
import FormMgr from "../../../Manager/FormMgr";
import GameMgr from "../../../Manager/GameMgr";
import { GameMessageID } from "../../../Net/GameMessageID";
import UIConfig from "../../../UIConfig";
import CocosHelper from "../../../Utils/CocosHelper";

const {ccclass, property} = cc._decorator;

@ccclass
export default class MarketBuySuccessPanel extends UIWindow {
    
    // @property(cc.Node)
    // sp_icon:cc.Node = null;

    @property(cc.Label)
    lab_name:cc.Label = null;

    @property(ButtonPlus)
    btn_close: ButtonPlus = null;

    @property(ButtonPlus)
    btn_ok: ButtonPlus = null;

    @property(sp.Skeleton)
    sp_role:sp.Skeleton = null

    @property(sp.SkeletonData)
    roleEffect:sp.SkeletonData[] = [];
    // LIFE-CYCLE CALLBACKS:
    itemId:number = 0;
    // onLoad () {}

    start () {

        this.bindBtnsEvent();
        this.initNetEvents();

        this.sp_role.skeletonData = this.roleEffect[CultivateMgr.ins.getRoleIndex(this.itemId)];
        this.sp_role.setAnimation(0, "idle", true);
    }

    public onShow(params: any): void {
        let item = GameMgr.dataModalMgr.getItemInfoById(params[0].id);
        this.itemId = item.id;
        this.lab_name.string = item.name;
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
