// Learn TypeScript:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/life-cycle-callbacks.html

import MyJDCardPanel_Auto from "../../../AutoScripts/MyJDCardPanel_Auto";
import ButtonPlus from "../../../Common/Components/ButtonPlus";
import ListUtil from "../../../Common/Components/ListUtil";
import { ModalType } from "../../../Common/Struct";
import { ModalOpacity } from "../../../Common/SysDefine";
import { UIWindow } from "../../../Common/UIForm";
import GameMgr from "../../../Manager/GameMgr";
import { NativeMgr } from "../../../Manager/NativeMgr";
import { EventCenter } from "../../../Net/EventCenter";
import { GameMessageID } from "../../../Net/GameMessageID";

const {ccclass, property} = cc._decorator;

@ccclass
export default class MyJDCardPanel extends UIWindow {

    view:MyJDCardPanel_Auto;

    @property(ListUtil)
    listView: ListUtil = null;

    _curData = null;
    onLoad () {
        this.bindBtnEvents();
        this.initNetEvents();
        GameMgr.dataModalMgr.socketMar.send(GameMessageID.GetJDCard, {});
    }

    start () {
        this.modalType = new ModalType(ModalOpacity.OpacityHalf, false);
    }


    GetJDCardCallback(data) {
        this._curData = data;
        this.reflashList();
    }

    reflashList() {
        this.listView.numItems = this._curData.length;
    }

    //垂直列表渲染器
    onListRender(item: cc.Node, idx: number) {
        item.getChildByName("time").getComponent(cc.Label).string = this._curData[idx].exchangeTime;
        item.getChildByName("card").getComponentInChildren(cc.Label).string = this._curData[idx].cardNo;
        item.getChildByName("card").getComponentInChildren(ButtonPlus).addClick(()=>{
            NativeMgr.copyTxt(this._curData[idx].cardNo);
        },this);
        item.getChildByName("password").getComponentInChildren(cc.Label).string = this._curData[idx].password;
        item.getChildByName("password").getComponentInChildren(ButtonPlus).addClick(()=>{
            NativeMgr.copyTxt(this._curData[idx].password);
        },this);
    }

    //拉到底了
    onReflashRender() {
    }


    initNetEvents() {
        EventCenter.on(GameMessageID.GetJDCard, this.GetJDCardCallback, this);
    }

    
    bindBtnEvents() {
        this.view.close.addClick(() => {
            this.closeSelf();
        }, this)
    }

    // update (dt) {}
}
