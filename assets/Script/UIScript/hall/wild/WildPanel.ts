// Learn TypeScript:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/life-cycle-callbacks.html

import WildPanel_Auto from "../../../AutoScripts/WildPanel_Auto";
import { UIFixed } from "../../../Common/UIForm";
import FormMgr from "../../../Manager/FormMgr";
import UIConfig from "../../../UIConfig";

const { ccclass, property } = cc._decorator;

@ccclass
export default class WildPanel extends UIFixed {

    view: WildPanel_Auto;
    // LIFE-CYCLE CALLBACKS:

    onLoad() {
        this.initNetEvents();
        this.bindBtnEvents();
    }

    start() {

    }


    initNetEvents() {

    }
    bindBtnEvents() {
        
        this.view.gf.addClick(() => {
            FormMgr.open(UIConfig.SmithyPanel)
        }, this)


        this.view.mt.addClick(() => {
            FormMgr.open(UIConfig.ShopPanel)
        }, this)

        this.view.rcfb.addClick(() => {
            FormMgr.open(UIConfig.DailyChallengePanel)
        }, this)

        this.view.ywc.addClick(() => {
            FormMgr.open(UIConfig.ArenaPanel)
        }, this)

        this.view.slzt.addClick(() => {
            FormMgr.open(UIConfig.TowerPanel)
        }, this)

        this.view.tswf.addClick(() => {
            FormMgr.open(UIConfig.SelectGamesPanel)
        }, this)
    }

    // update (dt) {}
}
