// Learn TypeScript:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/life-cycle-callbacks.html

import ButtonPlus from "../../../Common/Components/ButtonPlus";
import FormMgr from "../../../Manager/FormMgr";
import { SectMgr } from "../../../Manager/SectMgr";
import UIConfig from "../../../UIConfig";
import CocosHelper from "../../../Utils/CocosHelper";

const { ccclass, property } = cc._decorator;

@ccclass
export default class SectRankItem extends cc.Component {

    // @property(ButtonPlus)
    // btn_link: ButtonPlus = null;

    @property(cc.Label)
    lab_rank: cc.Label = null;

    // @property(cc.Label)
    // lab_role: cc.Label = null;

    @property(cc.Sprite)
    sp_icon: cc.Sprite = null;

    @property(cc.Label)
    sect_name: cc.Label = null;

    sect_data:any = null;
    // onLoad () {}
    
    start() {
        // this.btn_link.addClick(() => {
        //     // FormMgr.open(UIConfig.SectLink)
        //     FormMgr.open(UIConfig.SectSetJob,this.sect_data)
        // }, this)
    }

    setData(data:any ,idx:number) {
        this.sect_data = data;
        CocosHelper.loadImage(data.avatar, this.sp_icon);
        this.sect_name.string = data.name;
        this.lab_rank.string = `${idx+1}`;
    }

    // update (dt) {}
}
