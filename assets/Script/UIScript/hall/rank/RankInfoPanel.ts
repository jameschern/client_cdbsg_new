// Learn TypeScript:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/life-cycle-callbacks.html

import RankInfoPanel_Auto from "../../../AutoScripts/RankInfoPanel_Auto";
import { UIWindow } from "../../../Common/UIForm";
import { NativeMgr } from "../../../Manager/NativeMgr";
import CocosHelper from "../../../Utils/CocosHelper";

const {ccclass, property} = cc._decorator;

@ccclass
export default class RankInfoPanel extends UIWindow {

    view:RankInfoPanel_Auto;

    _curData = null;
    onLoad () {
        this.initNetEvents();
        this.bindBtnEvents();
    }

    public onShow(params: any): void {
        this._curData = params;
    }

    start () {
        this.showInfo();
    }

    showInfo(){
        if(this._curData.isVip1){
            this.view.week.active = true;
        }else{
            this.view.week.active = false;
        }
        if(this._curData.isVip2){
            this.view.month.active = true;
        }else{
            this.view.month.active = false;
        }
        this.view.playerName.string = this._curData.name;
        this.view.account.string = this._curData.userNo;
        CocosHelper.loadImage(this._curData.headImageUrl,this.view.headImg);

        // this.view.registTime.string = this._curData.registTime;
        // this.view.loginTime.string = this._curData.loginTime;
        this.view.labelQQ.string = this._curData.qq;
        this.view.labelWechat.string = this._curData.wx;
    }

    initNetEvents() {
    }
    bindBtnEvents() {
        this.view.close.addClick(() => {
            this.closeSelf();
        }, this);

        this.view.copyUserNo.addClick(()=>{
            if(this._curData){
                NativeMgr.copyTxt(this._curData.userNo);
            }
        },this)
    }
}
