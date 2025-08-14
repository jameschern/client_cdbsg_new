// Learn TypeScript:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/life-cycle-callbacks.html

import InvitationCodePanel_Auto from "../../../AutoScripts/InvitationCodePanel_Auto";
import { ModalType } from "../../../Common/Struct";
import { ModalOpacity } from "../../../Common/SysDefine";
import { UIWindow } from "../../../Common/UIForm";
import GameMgr from "../../../Manager/GameMgr";
import { EventCenter } from "../../../Net/EventCenter";
import { GameMessageID } from "../../../Net/GameMessageID";
import CocosHelper from "../../../Utils/CocosHelper";
import MoveingTips from "../../alert/MoveingTips";

const { ccclass, property } = cc._decorator;

@ccclass
export default class InvitationCodePanel extends UIWindow {

    view: InvitationCodePanel_Auto;

    onLoad() {
        this.bindBtnEvents();
        this.initNetEvents();
    }

    start() {
        this.modalType = new ModalType(ModalOpacity.OpacityHalf, false);
        // GameMgr.dataModalMgr.socketMar.send(GameMessageID.GetParentInfo, {});
    }

    bindBtnEvents() {
        this.view.close.addClick(() => {
            this.closeSelf();
        }, this)

        this.view.sure.addClick(() => {
            let userAccount = this.view.code.string;
            if (userAccount.length == 0) {
                MoveingTips.popUp("请输入邀请码!");
                return
            }
            GameMgr.dataModalMgr.socketMar.send(GameMessageID.SetParentInfo, { inviteCode: userAccount });
        }, this)
    }

    GetParentInfoCallback(data) {
        if (data.userNo) {
            MoveingTips.popUp("绑定成功");
            this.closeSelf()
            GameMgr.dataModalMgr.userInfo.parentNo = data.userNo;
            GameMgr.dataModalMgr.userInfo.parentId = data.userNo;
            // CocosHelper.loadImage(data.headImgUrl, this.view.headImg);
            // this.view.account.string = data.userNo;
            // this.view.playerName.string = data.name;
            // this.view.playerLv.string = "";
            // this.view.playerGuild.string = "";
            // this.view.playerPower.string = "";
            // this.view.playerPoint.string = "";
            // this.view.labelQQ.string = "";
            // this.view.labelWechat.string = "";
            // this.view.invitationCode.active = false;
            // this.view.parentInfo.active = true;
        } else {
            // this.view.invitationCode.active = true;
            // this.view.parentInfo.active = false;
        }
    }

    initNetEvents() {
        // EventCenter.on(GameMessageID.GetParentInfo, this.GetParentInfoCallback, this);
        EventCenter.on(GameMessageID.SetParentInfo, this.GetParentInfoCallback, this);
    }

    // update (dt) {}
}
