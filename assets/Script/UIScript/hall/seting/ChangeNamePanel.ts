// Learn TypeScript:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/life-cycle-callbacks.html

import ChangeNamePanel_Auto from "../../../AutoScripts/ChangeNamePanel_Auto";
import { ModalType } from "../../../Common/Struct";
import { ModalOpacity } from "../../../Common/SysDefine";
import { UIWindow } from "../../../Common/UIForm";
import GameMgr from "../../../Manager/GameMgr";
import { EventCenter } from "../../../Net/EventCenter";
import { GameMessageID } from "../../../Net/GameMessageID";
import MoveingTips from "../../alert/MoveingTips";

const { ccclass, property } = cc._decorator;

@ccclass
export default class ChangeNamePanel extends UIWindow {

    view: ChangeNamePanel_Auto;
    onLoad() {

        this.bindBtnEvents();
        EventCenter.on(GameMessageID.ChangeName, (data) => {
            MoveingTips.popUp("昵称修改成功");
        }, this);
    }

    start() {
        this.modalType = new ModalType(ModalOpacity.OpacityHalf, false);
    }

    bindBtnEvents() {
        this.view.close.addClick(() => {
            this.closeSelf();
        }, this)

        this.view.sure.addClick(() => {
            let str = this.view.code.string;
            if (!str) {
                MoveingTips.popUp("输入昵称有误");
                return;
            }

            GameMgr.dataModalMgr.socketMar.send(GameMessageID.ChangeName, { name: str });
        }, this)
    }

    // update (dt) {}
}
