// Learn TypeScript:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/life-cycle-callbacks.html

import BagPanel_Auto from "../../../AutoScripts/BagPanel_Auto";
import ButtonPlus from "../../../Common/Components/ButtonPlus";
import ListUtil from "../../../Common/Components/ListUtil";
import { UIFixed, UIWindow } from "../../../Common/UIForm";
import FormMgr from "../../../Manager/FormMgr";
import GameMgr from "../../../Manager/GameMgr";
import NoviceGuideMgr from "../../../Manager/NoviceGuideMgr";
import { EventCenter } from "../../../Net/EventCenter";
import { GameMessageID } from "../../../Net/GameMessageID";
import UIConfig from "../../../UIConfig";
import CocosHelper from "../../../Utils/CocosHelper";
import ExpertItem from "./ExpertItem";

const { ccclass, property } = cc._decorator;



@ccclass
export default class ExpertPanelPop extends UIWindow {


    @property(ButtonPlus)
    btn_sure: ButtonPlus = null;

    @property(ButtonPlus)
    btn_close: ButtonPlus = null;

    @property(cc.EditBox)
    edit_link: cc.EditBox = null;

    @property(cc.EditBox)
    edit_link2: cc.EditBox = null;


    onLoad() {
        this.bindBtnEvents();
        this.initNetEvents();

    }




    public onShow(params: any): void {

    }




    bindBtnEvents() {
        this.btn_close.addClick(() => {
            this.closeSelf();
        }, this)

        this.btn_sure.addClick(() => {
            let data = {
                platform: cc.sys.os,
                ksAddress: this.edit_link.string,
                dyAddress: this.edit_link2.string
            }
            GameMgr.dataModalMgr.socketMar.send(GameMessageID.APPLY_EXPERT, data);
        }, this)

    }


    getApplyExpert(msg: any) {
        // console.log('msg:', msg)
        this.closeSelf()
        // this.msgArr = msg;
        // this.listView.numItems = this.msgArr.length;;
    }
    initNetEvents() {
        EventCenter.on(GameMessageID.APPLY_EXPERT, this.getApplyExpert, this);
    }

    // update (dt) {}
}
