// Learn TypeScript:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/life-cycle-callbacks.html

import InvitePursePanel_Auto from "../../../AutoScripts/InvitePursePanel_Auto";
import ListUtil from "../../../Common/Components/ListUtil";
import { ModalType } from "../../../Common/Struct";
import { ModalOpacity } from "../../../Common/SysDefine";
import { UIWindow } from "../../../Common/UIForm";
import GameMgr from "../../../Manager/GameMgr";
import { EventCenter } from "../../../Net/EventCenter";
import { GameMessageID } from "../../../Net/GameMessageID";
import MoveingTips from "../../alert/MoveingTips";
import ItemInvitePursePanel from "./ItemInvitePursePanel";

const { ccclass, property } = cc._decorator;

@ccclass
export default class InvitePursePanel extends UIWindow {

    view: InvitePursePanel_Auto;

    @property(ListUtil)
    listView: ListUtil = null;

    _curData = null;
    onLoad() {
        this.bindBtnEvents();
        this.initNetEvents();
        GameMgr.dataModalMgr.socketMar.send(GameMessageID.GetPurseInfo, {});
    }

    start() {
        this.modalType = new ModalType(ModalOpacity.OpacityHalf, false);
    }

    GetPurseInfoCallback(data) {
        this._curData = data;
        this.view.time.string = data.userInviteInfo.endTime;
        this.reflashList();
    }

    ReceivePurseCallback(data){
        MoveingTips.popUp("领取成功");
        GameMgr.dataModalMgr.socketMar.send(GameMessageID.GetPurseInfo, {});
    }

    reflashList() {
        this._curData.inviteReward.sort((a, b) => {
            return a.id - b.id;
        })
        this.listView.numItems = this._curData.inviteReward.length;
    }

    //垂直列表渲染器
    onListRender(item: cc.Node, idx: number) {
        item.getComponent(ItemInvitePursePanel).setData(this._curData, idx);
    }

    //拉到底了
    onReflashRender() {
    }

    bindBtnEvents() {
        this.view.close.addClick(() => {
            this.closeSelf();
        }, this)
    }


    initNetEvents() {
        EventCenter.on(GameMessageID.GetPurseInfo, this.GetPurseInfoCallback, this);
        EventCenter.on(GameMessageID.ReceivePurse, this.ReceivePurseCallback, this);
    }


    // update (dt) {}
}
