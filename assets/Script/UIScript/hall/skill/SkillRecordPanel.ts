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
import SkillRecordItem from "./SkillRecordItem";

const { ccclass, property } = cc._decorator;



@ccclass
export default class SkillRecordPanel extends UIWindow {

    @property(ListUtil)
    listView: ListUtil = null;

    @property(ButtonPlus)
	btn_close: ButtonPlus = null;

    skill_record = [];
    onLoad() {
        this.bindBtnEvents();
        this.initNetEvents();

    }


    public onShow(params: any): void {
        GameMgr.dataModalMgr.socketMar.send(GameMessageID.SKILL_RECORD, {});
    }

 

    //垂直列表渲染器
    onListRender(item: cc.Node, idx: number) {
        item.getComponent(SkillRecordItem).setData(this.skill_record[idx]);
    }

    //拉到底了
    onReflashRender() {
        console.log('onReflashRender')
        // if (this._serch) {
        //     this.getSerchMails();
        // } else {
        //     this.getMailInfo();
        // }
    }

    bindBtnEvents() {
        this.btn_close.addClick(() => {
            this.closeSelf();
        }, this)

    }
    getSkillRecord(msg:any) {
        this.skill_record = msg;
        this.listView.numItems = msg.length;

    }

    initNetEvents() {
        EventCenter.on(GameMessageID.SKILL_RECORD, this.getSkillRecord, this);
    }


    // update (dt) {}
}
