

import ButtonPlus from "../../../Common/Components/ButtonPlus";
import { UIScreen, UIWindow } from "../../../Common/UIForm";
import { CultivateMgr } from "../../../Manager/CultivateMgr";
import FormMgr from "../../../Manager/FormMgr";
import GameMgr from "../../../Manager/GameMgr";
import UIConfig from "../../../UIConfig";

const {ccclass, property} = cc._decorator;

@ccclass
export default class FairyDetailsPanel extends UIWindow {
    
    @property(ButtonPlus)
    btn_exit: ButtonPlus = null;

    @property(cc.Label)
    lab_name: cc.Label = null;

    @property(cc.Label)
    lab_desc: cc.Label = null;

    @property(cc.Label)
    lab_day: cc.Label = null;

    @property(cc.Label)
    lab_count: cc.Label = null;

    @property(sp.Skeleton)
    sp_role:sp.Skeleton = null

    @property(sp.SkeletonData)
    roleEffect:sp.SkeletonData[] = [];

    params:any = null;
    // LIFE-CYCLE CALLBACKS:

    // onLoad () {}

    start () {

        this.bindBtnsEvent();
        this.initNetEvents();
        let itemInfo = GameMgr.dataModalMgr.getItemInfoById(this.params.itemId);
        this.lab_name.string = itemInfo.name;
        this.lab_count.string = this.params.price;
        this.lab_desc.string = itemInfo.context;
        this.sp_role.skeletonData = this.roleEffect[CultivateMgr.ins.getRoleIndex(this.params.itemId)];
        this.sp_role.setAnimation(0, "idle", true);

    }

    public onShow(params: any): void {
        this.params = params;
    }

    bindBtnsEvent() {
        //返回
        this.btn_exit.addClick(async () => {
            this.onClose();
			console.log("返回")
        }, this)

        
    }

    onClose() {
        this.closeSelf();
    }

    initNetEvents() {
        // EventCenter.on("changeCheckPoint", this.changeCurCheckPoint, this);
        // EventCenter.on("AliPayAuthCode", this.sendAuthCode, this);
        // EventCenter.on(GameMessageID.GetAuthInfo, this.getAuthInfo, this);
        // EventCenter.on(GameMessageID.GetQQQUN, this.GetQQQUNCallback, this);
        // EventCenter.on(GameMessageID.SKILL_HEARTBEAT, this.skillHeartbeat, this);
    }

    // update (dt) {}
}
