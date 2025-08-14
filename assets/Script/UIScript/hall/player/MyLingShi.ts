

import ButtonPlus from "../../../Common/Components/ButtonPlus";
import { UIScreen, UIWindow } from "../../../Common/UIForm";
import FormMgr from "../../../Manager/FormMgr";
import GameMgr from "../../../Manager/GameMgr";
import SoundMgr from "../../../Manager/SoundMgr";
import { GameMessageID } from "../../../Net/GameMessageID";
import UIConfig from "../../../UIConfig";

const { ccclass, property } = cc._decorator;

@ccclass
export default class MyLingShi extends UIWindow {

    @property(ButtonPlus)
    btn_exit: ButtonPlus = null;

    @property(ButtonPlus)
    btn_record: ButtonPlus = null;

    @property(cc.Toggle)
    toggle1: cc.Toggle = null;

    @property(cc.Toggle)
    toggle2: cc.Toggle = null;

    @property(cc.Toggle)
    toggle3: cc.Toggle = null;


    @property(cc.Label)
    lab_lingShi: cc.Label = null;

    @property(cc.Label)
    lab_xianShi: cc.Label = null;

    @property(cc.Label)
    lab_shenShi: cc.Label = null;

    capitalType:number = 1;
    // LIFE-CYCLE CALLBACKS:

    // onLoad () {}

    start() {
        // userId:GameMgr.dataModalMgr.userInfo.userId.toString(),
        this.bindBtnsEvent();
        this.initNetEvents();

        this.lab_lingShi.string = GameMgr.dataModalMgr.userInfo.lingShi.toString();
        this.lab_xianShi.string = GameMgr.dataModalMgr.userInfo.xianShi.toString();
        this.lab_shenShi.string = GameMgr.dataModalMgr.userInfo.shenShi.toString();
        // this.sendPropertyInfo(1)
    }

    bindBtnsEvent() {
        //返回
        this.btn_exit.addClick(async () => {
            this.onClose();
            console.log("返回")
        }, this)

        this.btn_record.addClick(async () => {
            await FormMgr.open(UIConfig.LingShiRecord,this.capitalType)
        }, this)

        this.toggle1.node.on("click", () => {
            SoundMgr.inst.playEffect("Sounds/clickbtn");
            this.capitalType = 1;
            // this.sendPropertyInfo(1)
        }, this)

        this.toggle2.node.on("click", () => {
            SoundMgr.inst.playEffect("Sounds/clickbtn");
            this.capitalType = 2;
            // this.sendPropertyInfo(2)
        }, this)

        this.toggle3.node.on("click", () => {
            SoundMgr.inst.playEffect("Sounds/clickbtn");
            this.capitalType = 3;
            // this.sendPropertyInfo(3);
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
