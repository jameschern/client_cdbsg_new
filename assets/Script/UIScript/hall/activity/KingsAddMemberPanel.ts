// Learn TypeScript:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/life-cycle-callbacks.html

import KingsAddMemberPanel_Auto from "../../../AutoScripts/KingsAddMemberPanel_Auto";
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
export default class KingsAddMemberPanel extends UIWindow {

    view: KingsAddMemberPanel_Auto;

    @property([cc.SpriteFrame])
    headKuangSpriteFrame: cc.SpriteFrame[] = Array<cc.SpriteFrame>(4);

    _searchId = "";
    onLoad() {

        this.initNetEvents();
        this.bindBtnEvents();
    }

    start() {
        this.modalType = new ModalType(ModalOpacity.OpacityHalf, false);
    }

    searchId() {
        let targetId = this.view.searchId.string;
        cc.log(targetId);
        if (targetId == GameMgr.dataModalMgr.userInfo.userNo) {
            MoveingTips.popUp("不能添加自己");
            return;
        }
        if (targetId && targetId != this._searchId) {
            GameMgr.dataModalMgr.socketMar.send(GameMessageID.SerchUserInfo, { userNo: targetId });
        }
        if (!targetId) {
            MoveingTips.popUp("玩家ID有误");
        }
    }

    SerchUserInfoCallback(data) {
        this.view.searchInfoId.string = data.userInfo.userNo;
        this.view.searchInfoName.string = data.userInfo.name;
        CocosHelper.loadImage(data.userInfo.headImgUrl, this.view.headImg);
        this.view.headKuang.spriteFrame = this.headKuangSpriteFrame[data.roleId];
        this.view.searchInfo.active = true;
        this._searchId = data.userInfo.userNo;
    }

    KingsAddMemberCallback(data) {
        MoveingTips.popUp("添加成功");
    }

    initNetEvents() {
        EventCenter.on(GameMessageID.SerchUserInfo, this.SerchUserInfoCallback, this);
        EventCenter.on(GameMessageID.KingsAddMember, this.KingsAddMemberCallback, this);
    }

    bindBtnEvents() {
        this.view.close.addClick(() => {
            this.closeSelf();
        }, this)

        this.view.btnSearch.addClick(() => {
            this.searchId();
        }, this);

        this.view.sureAdd.addClick(() => {
            GameMgr.dataModalMgr.socketMar.send(GameMessageID.KingsAddMember, { userNo: this._searchId });
        }, this);
    }

    // update (dt) {}
}
