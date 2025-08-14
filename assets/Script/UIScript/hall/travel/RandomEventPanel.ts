// Learn TypeScript:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/life-cycle-callbacks.html

import RandomEventPanel_Auto from "../../../AutoScripts/RandomEventPanel_Auto";
import { ModalType } from "../../../Common/Struct";
import { ModalOpacity } from "../../../Common/SysDefine";
import { UIWindow } from "../../../Common/UIForm";

const {ccclass, property} = cc._decorator;

@ccclass
export default class RandomEventPanel extends UIWindow {

    view:RandomEventPanel_Auto;
    onLoad () {
        this.view.close.addClick(()=>{
            this.closeSelf();
        },this);
    }

    public onShow(params: any): void {
        this.modalType = new ModalType(ModalOpacity.OpacityHalf, false);
    }

    start () {

    }

    // update (dt) {}
}
