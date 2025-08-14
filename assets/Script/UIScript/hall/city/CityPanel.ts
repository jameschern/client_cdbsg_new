// Learn TypeScript:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/life-cycle-callbacks.html

import CityPanel_Auto from "../../../AutoScripts/CityPanel_Auto";
import { UIFixed } from "../../../Common/UIForm";
import FormMgr from "../../../Manager/FormMgr";
import UIConfig from "../../../UIConfig";

const { ccclass, property } = cc._decorator;

@ccclass
export default class CityPanel extends UIFixed {

    view:CityPanel_Auto;

    start() {
        this.bindBtnEvents();
    }



    bindBtnEvents() {
        this.view.yskc.addClick(() => {
            FormMgr.open(UIConfig.JadeFarmPanel)
        }, this)

        this.view.yytx.addClick(() => {
            FormMgr.open(UIConfig.TravelWorldPanel)
        }, this)

       
        this.view.zmy.addClick(() => {
            FormMgr.open(UIConfig.WarHorsePanel)
        }, this)

        this.view.ftcq.addClick(() => {
            FormMgr.open(UIConfig.GreetingCardPanel)
        }, this)

        this.view.jyh.addClick(() => {
            FormMgr.open(UIConfig.TradingPanel)
        }, this)

        this.view.xs.addClick(() => {
            FormMgr.open(UIConfig.MissionPanel)
        }, this)
    }

    // update (dt) {}
}
