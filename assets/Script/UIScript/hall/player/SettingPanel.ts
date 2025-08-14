

import ButtonPlus from "../../../Common/Components/ButtonPlus";
import { UIScreen, UIWindow } from "../../../Common/UIForm";
import FormMgr from "../../../Manager/FormMgr";
import GameMgr from "../../../Manager/GameMgr";
import { EventCenter } from "../../../Net/EventCenter";
import { GameMessageID } from "../../../Net/GameMessageID";
import UIConfig from "../../../UIConfig";
import CocosHelper from "../../../Utils/CocosHelper";
import Alert from "../../alert/Alert";
import MoveingTips from "../../alert/MoveingTips";

const { ccclass, property } = cc._decorator;

@ccclass
export default class SettingPanel extends UIWindow {

    @property(ButtonPlus)
    btn_nick: ButtonPlus = null;

    @property(ButtonPlus)
    btn_exit: ButtonPlus = null;

    @property(ButtonPlus)
    btn_exit_login: ButtonPlus = null;

    @property(ButtonPlus)
    btn_del: ButtonPlus = null;

    @property(ButtonPlus)
    btn_contact: ButtonPlus = null;

    @property(ButtonPlus)
    btn_private: ButtonPlus = null;

    @property(ButtonPlus)
    btn_useragree: ButtonPlus = null;



    // LIFE-CYCLE CALLBACKS:

    // onLoad () {}

    start() {

        this.bindBtnsEvent();
        this.initNetEvents();

    }

    bindBtnsEvent() {
        //用户协议
        this.btn_useragree.addClick(() => {
            FormMgr.open(UIConfig.UserArgeementPanel)
        }, this)
        //隐私
        this.btn_private.addClick(() => {
            FormMgr.open(UIConfig.PrivacyPolicyPanel)
        }, this)
        //联系方式
        this.btn_contact.addClick(() => {
            FormMgr.open(UIConfig.MyContact)
        }, this)
        //注销
        this.btn_del.addClick(() => {
            FormMgr.open(UIConfig.CancelAccountPanel)
        }, this)
        //修改昵称
        this.btn_nick.addClick(() => {
            FormMgr.open(UIConfig.ChangeNamePanel)
        }, this)
        //返回
        this.btn_exit.addClick(async () => {
            this.onClose();
            console.log("返回")
        }, this)

        //退出登陆
        this.btn_exit_login.addClick(async () => {
            console.log("退出登陆")
            CocosHelper.setStorage("gameToken", "");
            GameMgr.dataModalMgr.socketMar.backToLogin(false);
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
        EventCenter.on(GameMessageID.DEL_ACCOUNT, () => {
            MoveingTips.popUp("账号已注销!")
            CocosHelper.setStorage("gameToken", "");
            GameMgr.dataModalMgr.socketMar.backToLogin(true);
        }, this);
    }

    // update (dt) {}
}
