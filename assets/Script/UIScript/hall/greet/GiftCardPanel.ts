// Learn TypeScript:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/life-cycle-callbacks.html

import GiftCardPanel_Auto from "../../../AutoScripts/GiftCardPanel_Auto";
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
export default class GiftCardPanel extends UIWindow {

    view: GiftCardPanel_Auto;

    @property([cc.SpriteFrame])
    cardCloseSpriteFrames: cc.SpriteFrame[] = Array<cc.SpriteFrame>(3);

    @property([cc.SpriteFrame])
    cardOpenSpriteFrames: cc.SpriteFrame[] = Array<cc.SpriteFrame>(3);

    @property([cc.SpriteFrame])
    cardTextSpriteFrames: cc.SpriteFrame[] = Array<cc.SpriteFrame>(3);

    @property([cc.SpriteFrame])
    HeadKuangSpriteFrames: cc.SpriteFrame[] = Array<cc.SpriteFrame>(4);

    _cardType = 0;
    _targetId = 0;

    onLoad() {
        this.bindBtnEvents();
        this.initNetEvents();
    }
    start() {
        this.modalType = new ModalType(ModalOpacity.OpacityZero, false);
        this.showMyInfo();
    }

    showGiftNode() {
        this.view.cardClose.spriteFrame = this.cardCloseSpriteFrames[this._cardType];
        this.view.cardOpen.spriteFrame = this.cardOpenSpriteFrames[this._cardType];
        this.view.cardNode.active = false;
        this.view.giftNode.active = true;
    }

    showMyInfo() {
        let name = GameMgr.dataModalMgr.userInfo.userName ? GameMgr.dataModalMgr.userInfo.userName.slice(0, 4) : " ";
        this.view.myName.string = name + `(${GameMgr.dataModalMgr.userInfo.userNo})`;
        CocosHelper.loadImage(GameMgr.dataModalMgr.userInfo.headUrl, this.view.myHeadImg);
    }

    showTargetInfo(data) {
        // let name = data.name ? data.name.slice(0, 4) : " ";
        // this.view.targetName.string = name + `(${data.userNo})`;
        this.view.targetName.string = `${data.name}\n(${data.userNo})`;
        CocosHelper.loadImage(data.headImgUrl, this.view.targetHeadImg);
        this._targetId = data.userNo;
        // if (data.isPop) {
        //     this.view.isPopUp.active = true;
        // } else {
        //     this.view.isPopUp.active = false;
        // }

        this.view.isPopUp.getComponent(cc.Sprite).spriteFrame = this.HeadKuangSpriteFrames[data.roleId];
    }

    showGiftAnim() {
        this.view.cardOpen.node.active = false;
        this.view.cardClose.node.active = true;
        CocosHelper.runTweenSync(this.view.cardClose.node, cc.tween().to(0.1, { scale: 0.5 }).bezierTo(0.2, cc.v2(0, 0), cc.v2(-200, 200), cc.v2(750, 1000)).call(() => {
            this.view.cardNode.active = true;
            this.view.giftNode.active = false;
            this.view.cardOpen.node.active = true;
            this.view.cardClose.node.active = false;
            this.view.cardClose.node.scale = 1;
            this.view.cardClose.node.position = cc.v3(0, 0, 0);
        }))
    }

    changeTargetId() {
        let targetId = this.view.targetId.string;
        cc.log(targetId);
        if (targetId == GameMgr.dataModalMgr.userInfo.userNo) {
            MoveingTips.popUp("不能赠送给自己");
            return;
        }
        if (targetId && targetId != this._targetId.toString()) {
            GameMgr.dataModalMgr.socketMar.send(GameMessageID.SerchUserInfo, { userNo: targetId });
        }
        if (!targetId) {
            MoveingTips.popUp("玩家ID有误");
        }

    }

    changeItemNum() {
        let num = Number(this.view.itemCount.string) | 0;
        if (num <= 0) {
            num = 1;
            MoveingTips.popUp("赠送数量有误");
            // return;
        }
        this.view.itemCount.string = num.toString();
        this.view.itemNum.string = num.toString();
        
        let coin = Math.floor(num * 100 * 1.08);
        if(GameMgr.dataModalMgr.userInfo.roleId == 2 || GameMgr.dataModalMgr.userInfo.roleId == 3){
            coin = Math.floor(num * 100);
        }
        this.view.btnGiftLabel.string = `x${coin} 赠送`;
        if (GameMgr.dataModalMgr.userInfo.xianShi >= coin) {
            this.view.btnGift.interactable = true;
        } else {
            this.view.btnGift.interactable = false;
        }
    }

    changeCardType(event) {
        let index = event.node._name[event.node._name.length - 1];
        this._cardType = index;
        switch (index) {
            case "0":
                this.view.text.spriteFrame = this.cardTextSpriteFrames[0];
                break;
            case "1":
                this.view.text.spriteFrame = this.cardTextSpriteFrames[1];
                break;
            case "2":
                this.view.text.spriteFrame = this.cardTextSpriteFrames[2];
                break;
        }
        this.showGiftNode();
    }

    SerchUserInfoCallback(data) {
        cc.log(data)
        this.view.targetId.node.active = false;
        this.view.targetName.node.active = true;
        this.view.search.node.active = false;
        this.view.edit.node.active = true;
        this.showTargetInfo(data.userInfo)
    }

    GiftCardCallback(data) {
        this.showGiftAnim();
        MoveingTips.popUp("赠送成功");
    }

    bindBtnEvents() {
        this.view.close.addClick(() => {
            this.closeSelf();
        }, this)

        this.view.closeGiftNode.addClick(() => {
            this.view.cardNode.active = true;
            this.view.giftNode.active = false;
        }, this)

        this.view.btnGift.addClick(() => {
            let itemNum = Number(this.view.itemNum.string);
            if (itemNum > 0 && this._targetId) {
                GameMgr.dataModalMgr.socketMar.send(GameMessageID.GiftCard, { toUserNo: this._targetId, flowerNumber: itemNum, cardType: this._cardType });
            } else {
                MoveingTips.popUp("玩家ID或道具数量有误");
            }
        }, this)

        this.view.edit.addClick(() => {
            // this.view.editNode.active = !this.view.editNode.active;
            this.view.targetId.node.active = true;
            this.view.targetName.node.active = false;
            this.view.search.node.active = true;
            this.view.edit.node.active = false;

            // if (this.view.editNode.active) {
            //     this.view.targetName.node.active = false;
            //     this.view.btnGift.node.active = false;
            //     this.view.edit.node.active = false;
            // } else {
            //     this.view.targetName.node.active = true;
            //     this.view.btnGift.node.active = true;
            // }
        }, this)

        this.view.search.addClick(() => {
            this.changeTargetId();
        }, this)

        this.view.sureCount.addClick(() => {
            this.changeItemNum();
        }, this)
    }

    initNetEvents() {
        EventCenter.on(GameMessageID.SerchUserInfo, this.SerchUserInfoCallback, this);
        EventCenter.on(GameMessageID.GiftCard, this.GiftCardCallback, this);
    }

}
