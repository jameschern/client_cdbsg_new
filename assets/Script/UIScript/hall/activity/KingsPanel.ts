// Learn TypeScript:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/life-cycle-callbacks.html

import KingsPanel_Auto from "../../../AutoScripts/KingsPanel_Auto";
import ListUtil from "../../../Common/Components/ListUtil";
import { ModalType } from "../../../Common/Struct";
import { ModalOpacity } from "../../../Common/SysDefine";
import { UIWindow } from "../../../Common/UIForm";
import FormMgr from "../../../Manager/FormMgr";
import GameMgr from "../../../Manager/GameMgr";
import { EventCenter } from "../../../Net/EventCenter";
import { GameMessageID } from "../../../Net/GameMessageID";
import UIConfig from "../../../UIConfig";
import MoveingTips from "../../alert/MoveingTips";
import ItemKingsPanel from "./ItemKingsPanel";

const { ccclass, property } = cc._decorator;

@ccclass
export default class KingsPanel extends UIWindow {

    view: KingsPanel_Auto;

    @property(ListUtil)
    listView: ListUtil = null;

    _curData = null;

    onLoad() {
        this.initNetEvents();
        this.bindBtnEvents();

        GameMgr.dataModalMgr.socketMar.send(GameMessageID.GetKingsInfo, {});
    }

    start() {
        this.modalType = new ModalType(ModalOpacity.OpacityHalf, false);

        if(GameMgr.dataModalMgr.userInfo.roleId != 3){
            this.view.addPlayer.node.active = false;
        }else{
            this.view.addPlayer.node.active = true;
        }
    }

    reflashList() {
        this.listView.numItems = this._curData.members.length;
    }

    //垂直列表渲染器
    onListRender(item: cc.Node, idx: number) {
        item.getComponent(ItemKingsPanel).setData(this._curData.members[idx]);
    }

    //拉到底了
    onReflashRender() {
    }

    GetKingsInfoCallback(data) {
        this._curData = data;
        this.reflashList();
    }

    KingsAddMemberCallback(){
        GameMgr.dataModalMgr.socketMar.send(GameMessageID.GetKingsInfo, {});
    }

    ReveiceKingsInfoCallback(data){
        MoveingTips.popUp("领取成功");
        GameMgr.dataModalMgr.socketMar.send(GameMessageID.GetKingsInfo, {});
    }


    initNetEvents() {
        EventCenter.on(GameMessageID.GetKingsInfo, this.GetKingsInfoCallback, this);
        EventCenter.on(GameMessageID.KingsAddMember, this.KingsAddMemberCallback, this);
        EventCenter.on(GameMessageID.ReveiceKingsInfo, this.ReveiceKingsInfoCallback, this);
    }

    bindBtnEvents() {
        this.view.close.addClick(() => {
            this.closeSelf();
        }, this)

        this.view.groupInfo.addClick(()=>{
            FormMgr.open(UIConfig.KingsInfoPanel);
        },this)

        this.view.personInfo.addClick(()=>{
            FormMgr.open(UIConfig.KingsInfoPanel);
        },this)

        this.view.addPlayer.addClick(()=>{
            FormMgr.open(UIConfig.KingsAddMemberPanel);
        },this)
    }

    // update (dt) {}
}
