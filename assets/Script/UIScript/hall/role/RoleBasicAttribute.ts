// Learn TypeScript:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/life-cycle-callbacks.html

import RoleBasicAttribute_Auto from "../../../AutoScripts/RoleBasicAttribute_Auto";
import { ModalType } from "../../../Common/Struct";
import { ModalOpacity } from "../../../Common/SysDefine";
import { UIWindow } from "../../../Common/UIForm";

const {ccclass, property} = cc._decorator;

@ccclass
export default class RoleBasicAttribute extends UIWindow {
    view:RoleBasicAttribute_Auto;

    // LIFE-CYCLE CALLBACKS:

    // onLoad () {}
    _curData = null;

    public onShow(params: any): void {
        this.modalType = new ModalType(ModalOpacity.OpacityHalf, false);
        this._curData = params;
    }

    start () {
        this.view.close.addClick(()=>{
            this.closeSelf();
        },this)

        this.showBasicAttribute();
    }

    showBasicAttribute(){
        this.view.atk.string = this._curData.atk;
        this.view.hp.string = this._curData.hp;
        this.view.def.string = this._curData.def;
        this.view.speed.string = this._curData.speed;
        this.view.bj.string = this._curData.chc;
        this.view.bs.string = this._curData.chcImpact * 100 + "%";
        this.view.sb.string = this._curData.dodge;
        this.view.mz.string = this._curData.htt;
        this.view.lj.string = this._curData.combo;
        this.view.xx.string = this._curData.leech + "%";
        this.view.kb.string = this._curData.defChc;
    }

    // update (dt) {}
}
