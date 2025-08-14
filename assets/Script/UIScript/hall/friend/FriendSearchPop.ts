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

const { ccclass, property } = cc._decorator;



@ccclass
export default class FriendSearchPop extends UIWindow {


    @property(ButtonPlus)
    btn_close: ButtonPlus = null;

    @property(cc.Sprite)
    head: cc.Sprite = null;

    @property(cc.Label)
    nick: cc.Label = null;

    @property(cc.Label)
    lbid: cc.Label = null;

    @property(cc.Label)
    lb_today: cc.Label = null;

    @property(cc.Label)
    lb_all: cc.Label = null;


    data: any = null

    onLoad() {
        this.bindBtnEvents();
        this.initNetEvents();

    }

    public onShow(params: any): void {
        this.data = params
    }

    protected start(): void {
        if (this.data) {
            this.nick.string = this.data.name
            this.lbid.string = 'id:' + this.data.userNo
            CocosHelper.loadImage(this.data.headImageUrl, this.head)
            this.lb_today.string = this.data.todayIncome
            this.lb_all.string = this.data.allIncome
        }
    }

    bindBtnEvents() {
        this.btn_close.addClick(() => {
            this.closeSelf();
        }, this)
    }

    initNetEvents() {

    }

    // update (dt) {}
}
