// Learn TypeScript:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/life-cycle-callbacks.html

import SetingPanel_Auto from "../../../AutoScripts/SetingPanel_Auto";
import { UIWindow } from "../../../Common/UIForm";
import { AdMgr } from "../../../Manager/AdMgr";
import FormMgr from "../../../Manager/FormMgr";
import GameMgr from "../../../Manager/GameMgr";
import { NativeMgr } from "../../../Manager/NativeMgr";
import SoundMgr from "../../../Manager/SoundMgr";
import UIConfig from "../../../UIConfig";
import CocosHelper from "../../../Utils/CocosHelper";

const { ccclass, property } = cc._decorator;

@ccclass
export default class SetingPanel extends UIWindow {
    view: SetingPanel_Auto;

    // LIFE-CYCLE CALLBACKS:

    onLoad() {
        this.initNetEvents();
        this.bindBtnEvents();
        //AdMgr.ShowBanner();
        GameMgr.AdSetMgr.showInsert();
    }

    start() {
        let bgV = CocosHelper.getStorage("bgmVolume");
        if (bgV == null) {
            bgV = 1;
        }
        if (bgV <= 0) {
            this.view.music.isChecked = false;
        } else {
            this.view.music.isChecked = true;
        }
        let sfV = CocosHelper.getStorage("sfxVolume");
        if (sfV == null) {
            sfV = 1;
        }
        if (sfV <= 0) {
            this.view.audio.isChecked = false;
        } else {
            this.view.audio.isChecked = true;
        }
    }

    initNetEvents() {
        // EventCenter.on(GameMessageID.MissionList, this.MissionListCallback, this);/
    }

    bindBtnEvents() {
        this.view.close.addClick(() => {
            this.closeSelf();
        }, this);

        this.view.quitGame.addClick(() => {
            cc.log("退出游戏");
            CocosHelper.setStorage("gameToken", "");
            GameMgr.dataModalMgr.socketMar.backToLogin(true);
            // NativeMgr.logOutWx();
        }, this)

        this.view.userArgeement.addClick(() => {
            cc.log("用户协议");
            FormMgr.open(UIConfig.UserArgeementPanel)
        }, this)

        this.view.privacyPolicy.addClick(() => {
            cc.log("隐私政策");
            FormMgr.open(UIConfig.PrivacyPolicyPanel)
        }, this)

        this.view.redeemCode.addClick(() => {
            cc.log("兑换码");
            FormMgr.open(UIConfig.RedeemCodePanel)
        }, this)

        this.view.invitationCode.addClick(() => {
            cc.log("邀请码");
            FormMgr.open(UIConfig.InvitationCodePanel)
        }, this)

        this.view.socialInfo.addClick(() => {
            cc.log("社交信息");
            FormMgr.open(UIConfig.SocialInfoPanel)
        }, this)

        this.view.realName.addClick(() => {
            cc.log("实名信息");
            FormMgr.open(UIConfig.RealInfoPanel)
        }, this)

        this.view.cancelAccount.addClick(() => {
            cc.log("注销账号");
            FormMgr.open(UIConfig.CancelAccountPanel)
        }, this)

        this.view.myCard.addClick(()=>{
            FormMgr.open(UIConfig.MyJDCardPanel);
        },this)

    }

    onToggleAudio() {
        SoundMgr.inst.playEffect("Sounds/clickbtn");
        if(this.view.audio.isChecked == false){
            this.view.audio.isChecked = false;
            SoundMgr.inst.setSFXVolume(0);
        }else{
            this.view.audio.isChecked = true;
            SoundMgr.inst.setSFXVolume(1);
        }
    }


    onToggleMusic() {
        cc.log(this.view.music.isChecked)
        SoundMgr.inst.playEffect("Sounds/clickbtn");
        if(this.view.music.isChecked == false){
            this.view.music.isChecked = false;
            SoundMgr.inst.setBGMVolume(0);
        }else{
            this.view.music.isChecked = true;
            SoundMgr.inst.setBGMVolume(1);
        }
    }

    // update (dt) {}
}
