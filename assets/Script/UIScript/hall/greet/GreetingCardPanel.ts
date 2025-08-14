// Learn TypeScript:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/life-cycle-callbacks.html

import GreetingCardPanel_Auto from "../../../AutoScripts/GreetingCardPanel_Auto";
import { ModalType } from "../../../Common/Struct";
import { ModalOpacity } from "../../../Common/SysDefine";
import { UIWindow } from "../../../Common/UIForm";
import { AdMgr } from "../../../Manager/AdMgr";
import FormMgr from "../../../Manager/FormMgr";
import UIConfig from "../../../UIConfig";

const { ccclass, property } = cc._decorator;

@ccclass
export default class GreetingCardPanel extends UIWindow {

    view: GreetingCardPanel_Auto;

    // LIFE-CYCLE CALLBACKS:

    onLoad() {
        this.bindBtnEvents();
    }

    start() {
        this.modalType = new ModalType(ModalOpacity.OpacityZero, false);
    }

    bindBtnEvents() {
        this.view.close.addClick(() => {
            this.closeSelf();
        }, this)

        this.view.cardRank.addClick(() => {
            FormMgr.open(UIConfig.GiftCardRankPanel);
        }, this)

        this.view.cardGift.addClick(() => {
            FormMgr.open(UIConfig.GiftCardPanel);
        }, this)

        this.view.cardMy.addClick(() => {
            FormMgr.open(UIConfig.MyCardPanel);
        }, this)

        
        this.view.description.addClick(() => {
            this.view.GameplayDescription.active = true;
        }, this)

        this.view.closeGameplayDescription.addClick(() => {
            this.view.GameplayDescription.active = false;
        }, this)
    }
}
