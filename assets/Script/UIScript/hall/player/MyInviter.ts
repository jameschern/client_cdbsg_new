

import ButtonPlus from "../../../Common/Components/ButtonPlus";
import { UIScreen, UIWindow } from "../../../Common/UIForm";
import FormMgr from "../../../Manager/FormMgr";
import { NativeMgr } from "../../../Manager/NativeMgr";
import UIConfig from "../../../UIConfig";
import CocosHelper from "../../../Utils/CocosHelper";
import MoveingTips from "../../alert/MoveingTips";

const {ccclass, property} = cc._decorator;

@ccclass
export default class MyInviter extends UIWindow {
    
    @property(ButtonPlus)
    btn_close: ButtonPlus = null;

    @property(cc.Sprite)
	head_img: cc.Sprite = null;

    @property(cc.Label)
	player_name: cc.Label = null;

    @property(cc.Label)
	lab_wx: cc.Label = null;

    @property(cc.Label)
	lab_qq: cc.Label = null;

    @property(ButtonPlus)
    btn_copy_wx: ButtonPlus = null;

    @property(ButtonPlus)
    btn_copy_qq: ButtonPlus = null;



    // LIFE-CYCLE CALLBACKS:

    // onLoad () {}
    public onShow(params: any): void {
        console.log('params:',params)
        this.updateinfo(params);
    }
    start () {

        this.bindBtnsEvent();
        this.initNetEvents();
    }
    updateinfo(msg) {
        this.player_name.string = msg.name;
        this.lab_wx.string = msg.wechatId || "";
        this.lab_qq.string = msg.qq || "";
        CocosHelper.loadImage(msg.headImageUrl, this.head_img);
    }
    bindBtnsEvent() {
        //返回
        this.btn_close.addClick(async () => {
            this.onClose();
        }, this)

        //复制微信号 
        this.btn_copy_wx.addClick(async () => {
            NativeMgr.copyTxt(this.lab_wx.string)
            MoveingTips.popUp("复制成功");
        }, this)

        //复制qq号 
        this.btn_copy_qq.addClick(async () => {
            NativeMgr.copyTxt(this.lab_qq.string)
            MoveingTips.popUp("复制成功");
        }, this)

        
    }

    onClose() {
        this.closeSelf();
    }

    initNetEvents() {

    }

    // update (dt) {}
}
