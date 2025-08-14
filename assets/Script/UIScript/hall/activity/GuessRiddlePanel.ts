// Learn TypeScript:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/life-cycle-callbacks.html

import GuessRiddlePanel_Auto from "../../../AutoScripts/GuessRiddlePanel_Auto";
import { ModalType } from "../../../Common/Struct";
import { ModalOpacity } from "../../../Common/SysDefine";
import { UIWindow } from "../../../Common/UIForm";
import FormMgr from "../../../Manager/FormMgr";
import GameMgr from "../../../Manager/GameMgr";
import { EventCenter } from "../../../Net/EventCenter";
import { GameMessageID } from "../../../Net/GameMessageID";
import UIConfig from "../../../UIConfig";
import MoveingTips from "../../alert/MoveingTips";

const { ccclass, property } = cc._decorator;

@ccclass
export default class GuessRiddlePanel extends UIWindow {

    view: GuessRiddlePanel_Auto;

    onLoad() {
        this.initNetEvents();
        this.bindBtnEvents();
    }

    start() {
        this.modalType = new ModalType(ModalOpacity.OpacityHalf, false);
    }

    public onShow(params: any): void {
        this.showInfo(params);
    }

    showInfo(params) {
        this.view.editBox.placeholder = `(${params.tips})`;
        this.view.tips.string = `谜面:${params.dm}`;
    }

    CaiDengMiReceiveCallback(data){
        if(!data.result){
            MoveingTips.popUp("回答错误");
        }else{
            FormMgr.open(UIConfig.GetRewardsTips,data.reward);
        }
        this.closeSelf();
    }

    initNetEvents() {
        EventCenter.on(GameMessageID.CaiDengMiReceive, this.CaiDengMiReceiveCallback, this);
    }

    bindBtnEvents() {
        this.view.close.addClick(() => {
            this.closeSelf();
        }, this)

        this.view.receive.addClick(() => {
            let str = this.view.editBox.string;
            GameMgr.dataModalMgr.socketMar.send(GameMessageID.CaiDengMiReceive, {answer:str});
        }, this)
    }

    // update (dt) {}
}
