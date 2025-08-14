// Learn TypeScript:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/life-cycle-callbacks.html

import ButtonPlus from "../../../Common/Components/ButtonPlus";
import FormMgr from "../../../Manager/FormMgr";
import { NativeMgr } from "../../../Manager/NativeMgr";
import { EventCenter } from "../../../Net/EventCenter";
import UIConfig from "../../../UIConfig";
import CocosHelper from "../../../Utils/CocosHelper";
import MoveingTips from "../../alert/MoveingTips";


const { ccclass, property } = cc._decorator;

@ccclass
export default class ExpertItem extends cc.Component {

    @property(ButtonPlus)
    btn_copy: ButtonPlus = null;
    @property(ButtonPlus)
    btn_copy2: ButtonPlus = null;

    @property(cc.Sprite)
    sp_icon: cc.Sprite = null;

    @property(cc.Label)
    lab_name: cc.Label = null;

    @property(cc.Label)
    lab_desc: cc.Label = null;
    @property(cc.Label)
    lab_desc2: cc.Label = null;

    userNo: number = 0;
    onLoad() {

    }
    start() {
        this.btn_copy.addClick(async () => {
            NativeMgr.copyTxt(this.lab_desc.string)
            MoveingTips.popUp("复制成功")
        }, this)
        this.btn_copy2.addClick(async () => {
            NativeMgr.copyTxt(this.lab_desc2.string)
            MoveingTips.popUp("复制成功")
        }, this)
    }
    setData(msg: any) {
        // this.item_index = index;
        this.userNo = msg.userNo;
        this.lab_name.string = msg.name;
        this.lab_desc.string = msg.ksAddress ?? '';
        this.lab_desc2.string = msg.dyAddress ?? '';
        CocosHelper.loadImage(msg.headImgUrl, this.sp_icon);
    }

    // update (dt) {}
}
