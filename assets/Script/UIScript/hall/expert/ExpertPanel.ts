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
export default class ExpertPanel extends UIWindow {

    @property(ListUtil)
    listView: ListUtil = null;

    @property(ButtonPlus)
	btn_apply: ButtonPlus = null;

    @property(ButtonPlus)
	btn_close: ButtonPlus = null;

    msgArr = [];

    onLoad() {
        this.bindBtnEvents();
        this.initNetEvents();
        GameMgr.dataModalMgr.socketMar.send(GameMessageID.GET_EXPERT_INFO, {});
    }




    public onShow(params: any): void {
        
    }


    //垂直列表渲染器
    onListRender(item: cc.Node, idx: number) {
        item.getComponent(ExpertItem).setData(this.msgArr[idx]);
    }

    //拉到底了
    onReflashRender() {
        console.log('onReflashRender')

    }


    bindBtnEvents() {
        this.btn_close.addClick(() => {
            this.closeSelf();
        }, this)

        this.btn_apply.addClick(async () => {
            await FormMgr.open(UIConfig.ExpertPanelPop)
        }, this)

    }


    getExpertInfo(msg:any) {
        this.msgArr = msg;
        this.listView.numItems = this.msgArr.length;;
    }
    initNetEvents() {
        EventCenter.on(GameMessageID.GET_EXPERT_INFO, this.getExpertInfo, this);
        // EventCenter.on(GameMessageID.UseItem, this.UseItemCallback, this);
    }

    // update (dt) {}
}
