// Learn TypeScript:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/life-cycle-callbacks.html

import FriendInfoPanel_Auto from "../../../AutoScripts/FriendInfoPanel_Auto";
import { UIWindow } from "../../../Common/UIForm";
import CocosHelper from "../../../Utils/CocosHelper";

const {ccclass, property} = cc._decorator;

@ccclass
export default class FriendInfoPanel extends UIWindow {

    view:FriendInfoPanel_Auto;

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
        this.view.friendshipDay.string = this._curData.todayFriendNumber;
        this.view.friendshipAll.string = this._curData.allFriendNumber;

        this.view.earningsDay.string = this._curData.todayIncome;
        this.view.earningsAll.string = this._curData.allIncome;

        this.view.playDay.string = this._curData.todaySw;
        this.view.playAll.string = this._curData.allSw;

        this.view.registTime.string = this._curData.registTime;
        this.view.loginTime.string = this._curData.loginTime;
        this.view.labelQQ.string = this._curData.qq;
        this.view.labelWechat.string = this._curData.wx;

        this.view.parentId.string = this._curData.parentUserNo;
        this.view.allFriend.string =  this._curData.hisAllFriend;

        this.view.isCash.string = this._curData.isCash ? "有效" : "无效";
    }

    initNetEvents() {
    }
    bindBtnEvents() {
        this.view.close.addClick(() => {
            this.closeSelf();
        }, this);
    }

    // update (dt) {}
}
