// Learn TypeScript:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/life-cycle-callbacks.html

import MilitaryInfoResultTips_Auto from "../../../../AutoScripts/MilitaryInfoResultTips_Auto";
import { ModalType } from "../../../../Common/Struct";
import { ModalOpacity } from "../../../../Common/SysDefine";
import { UITips, UIWindow } from "../../../../Common/UIForm";
import GameMgr from "../../../../Manager/GameMgr";

const { ccclass, property } = cc._decorator;

@ccclass
export default class MilitaryInfoResultTips extends UIWindow {

    view: MilitaryInfoResultTips_Auto;

    @property([cc.SpriteFrame])
    spr_bg: cc.SpriteFrame[] = new Array<cc.SpriteFrame>(2);

    @property([cc.SpriteFrame])
    spr_result: cc.SpriteFrame[] = new Array<cc.SpriteFrame>(2);

    onLoad() {

    }

    start() {

    }

    public onShow(params: any): void {
        this.modalType = new ModalType(ModalOpacity.OpacityHalf, true);
        if (params.winOrLose) {
            this.view.bg.spriteFrame = this.spr_bg[1];
            this.view.result.spriteFrame = this.spr_result[1];
        } else {
            this.view.bg.spriteFrame = this.spr_bg[0];
            this.view.result.spriteFrame = this.spr_result[0];
        }
        this.view.getcount.string = `x${params.winAmount}`;
        GameMgr.dataModalMgr.userInfo.xianShi += params.winAmount;
    }

    // update (dt) {}
}
