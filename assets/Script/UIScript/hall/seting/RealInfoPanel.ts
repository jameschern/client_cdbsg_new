// Learn TypeScript:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/life-cycle-callbacks.html

import RealInfoPanel_Auto from "../../../AutoScripts/RealInfoPanel_Auto";
import { ModalType } from "../../../Common/Struct";
import { ModalOpacity } from "../../../Common/SysDefine";
import { UIWindow } from "../../../Common/UIForm";
import FormMgr from "../../../Manager/FormMgr";
import GameMgr from "../../../Manager/GameMgr";
import NoviceGuideMgr from "../../../Manager/NoviceGuideMgr";
import { EventCenter } from "../../../Net/EventCenter";
import { GameMessageID } from "../../../Net/GameMessageID";
import UIConfig from "../../../UIConfig";
import CocosHelper from "../../../Utils/CocosHelper";
import MoveingTips from "../../alert/MoveingTips";

const { ccclass, property } = cc._decorator;

@ccclass
export default class RealInfoPanel extends UIWindow {

    view: RealInfoPanel_Auto;
    _isFirst = false;
    onLoad() {
        this.bindBtnEvents();
        this.initNetEvents();
        GameMgr.dataModalMgr.socketMar.send(GameMessageID.GetChangeRealInfoMoney, {});
    }
    start() {
        this.modalType = new ModalType(ModalOpacity.OpacityHalf, false);
        this.showRealInfo();
    }

    showRealInfo() {
        let userInfo = GameMgr.dataModalMgr.userInfo;
        if (userInfo.authentication) {
            this.view.realName.string = userInfo.realName;
            let left = userInfo.idCard.substring(0, 4);
            let right = userInfo.idCard.substring(14);
            this.view.realNumber.string = left + "**********" + right;
            this.view.realInfo.active = true;
            this.view.bindReal.active = false;
            this.view.changeReal.active = false;
            this.view.close.node.active = true;
        } else {
            this.view.realInfo.active = false;
            this.view.bindReal.active = true;
            this.view.close.node.active = false;
            if (GameMgr.dataModalMgr.userInfo.realNameReward) {
                for (let i = 0; i < this.view.realNameRewards.childrenCount; ++i) {
                    if (i < GameMgr.dataModalMgr.userInfo.realNameReward.length) {
                        let info = GameMgr.dataModalMgr.getItemInfoAndItemPath(GameMgr.dataModalMgr.userInfo.realNameReward[i]);
                        CocosHelper.setItemIcon(`ItemQuality/${info.itemInfo.quality}`, this.view.realNameRewards.children[i].getComponent(cc.Sprite));
                        CocosHelper.setItemIcon(`${info.path}${info.itemInfo.icon}`, this.view.realNameRewards.children[i].getComponentInChildren(cc.Sprite));
                        this.view.realNameRewards.children[i].getComponentInChildren(cc.Label).string = GameMgr.dataModalMgr.userInfo.realNameReward[i].number;
                        this.view.realNameRewards.children[i].active = true;
                    } else {
                        this.view.realNameRewards.children[i].active = false;
                    }
                }
            }
            this._isFirst = true;
        }
    }

    ChangeRealInfoCallback(data) {
        cc.log(data);
        GameMgr.dataModalMgr.userInfo.realName = data.realName;
        GameMgr.dataModalMgr.userInfo.idCard = data.idCard;
        GameMgr.dataModalMgr.userInfo.authentication = 1;
        this.showRealInfo();
        if(GameMgr.dataModalMgr.userInfo.realNameReward){
            FormMgr.open(UIConfig.GetRewardsTips, GameMgr.dataModalMgr.userInfo.realNameReward);
            // MoveingTips.popUp("修改成功");
        }else{
            GameMgr.dataModalMgr.socketMar.send(GameMessageID.GetChangeRealInfoMoney, {});
            MoveingTips.popUp("修改成功");
        }
    }

    GetChangeRealInfoMoneyCallback(data) {
        this.view.authChangeLabel.string = `x${data.money} 修改`;
    }

    bindBtnEvents() {
        this.view.close.addClick(() => {
            if (this._isFirst) {
                NoviceGuideMgr.initGuide();
            }
            this.closeSelf();
        }, this)

        this.view.auth.addClick(() => {
            cc.log("实名认证")
            GameMgr.dataModalMgr.socketMar.send(GameMessageID.ChangeRealInfo, { realName: this.view.bindName.string, idCard: this.view.bindId.string });
        }, this)

        this.view.changeBtn.addClick(() => {
            this.view.realInfo.active = false;
            this.view.changeReal.active = true;
        }, this)

        this.view.authChange.addClick(()=>{
            GameMgr.dataModalMgr.socketMar.send(GameMessageID.ChangeRealInfo, { realName: this.view.changeName.string, idCard: this.view.changeId.string });
        },this)
    }


    initNetEvents() {
        EventCenter.on(GameMessageID.ChangeRealInfo, this.ChangeRealInfoCallback, this);
        EventCenter.on(GameMessageID.GetChangeRealInfoMoney, this.GetChangeRealInfoMoneyCallback, this);
    }
}
