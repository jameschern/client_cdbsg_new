// Learn TypeScript:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/life-cycle-callbacks.html

import SoundPanel_Auto from "../../../AutoScripts/SoundPanel_Auto";
import { ModalType } from "../../../Common/Struct";
import { ModalOpacity } from "../../../Common/SysDefine";
import { UIWindow } from "../../../Common/UIForm";
import GameMgr from "../../../Manager/GameMgr";
import SoundMgr from "../../../Manager/SoundMgr";
import { EventCenter } from "../../../Net/EventCenter";
import { GameMessageID } from "../../../Net/GameMessageID";
import MoveingTips from "../../alert/MoveingTips";

const { ccclass, property } = cc._decorator;

@ccclass
export default class SoundPanel extends UIWindow {

    view: SoundPanel_Auto;

    onLoad() {
        this.bindBtnEvents();
        this.initNetEvents();
        this.view.musicSli.progress = this.view.musicbar.progress = SoundMgr.inst.getBGMVolume()
        this.view.effectSli.progress = this.view.effectbar.progress = SoundMgr.inst.getSFXVolume()
    }

    start() {
        this.modalType = new ModalType(ModalOpacity.OpacityHalf, false);
    }

    onSoundSlide(s: cc.Slider) {
        SoundMgr.inst.setBGMVolume(s.progress)
        this.view.musicbar.progress = s.progress
    }

    onEffectSlide(s: cc.Slider) {
        SoundMgr.inst.setSFXVolume(s.progress)
        this.view.effectbar.progress = s.progress
    }

    bindBtnEvents() {
        this.view.close.addClick(() => {
            this.closeSelf();
        }, this)

    }

    initNetEvents() {

    }

    // update (dt) {}
}
