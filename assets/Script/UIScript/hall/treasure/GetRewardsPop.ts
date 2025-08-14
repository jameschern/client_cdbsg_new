import { UIWindow } from "../../../Common/UIForm";
import FormMgr from "../../../Manager/FormMgr";
import UIConfig from "../../../UIConfig";



const { ccclass, property } = cc._decorator;

@ccclass
export default class GetRewardsPop extends UIWindow {



    //恭喜获得
    // _curData = null;
    onLoad() {
        this.initNetEvents();
        this.bindBtnEvents();

    }

    start() {

    }

   

    initNetEvents() {
        // EventCenter.on(GameMessageID.GetFriendInfo, this.GetFriendInfoCallback, this);
        // EventCenter.on(GameMessageID.GetFriendReward, this.GetFriendRewardCallback, this);
        // EventCenter.on(GameMessageID.SearchFriendInfo, this.SearchFriendInfoCallback, this);
    }
    bindBtnEvents() {
        // this.view.btn_close.addClick(() => {
        //     this.closeSelf();
        // }, this);

        // this.view.friend_list.addClick(async () => {
        //     await FormMgr.open(UIConfig.FriendListPanel)
        // }, this);

        // this.view.btn_invite.addClick(async () => {
        //     await FormMgr.open(UIConfig.FriendPoster)
        // }, this);

        // this.view.oneClickReward.addClick(() => {
        //     if (Number(this.view.labFriend.string) < 20 && Number(this.view.labIncome.string) < 20) {
        //         MoveingTips.popUp("当前没有可领取的道具")
        //         return;
        //     }

        //     GameMgr.dataModalMgr.socketMar.send(GameMessageID.GetFriendReward, {});
        // }, this)

        // this.view.searchBtn.addClick(()=>{
        //     let str = this.view.searchEditBox.string;
        //     if(str){
        //         GameMgr.dataModalMgr.socketMar.send(GameMessageID.SearchFriendInfo, {userNo:str});
        //     }else{
        //         MoveingTips.popUp("请输入正确的玩家账号")
        //     }
        // },this)
    }

    // update (dt) {}
}
