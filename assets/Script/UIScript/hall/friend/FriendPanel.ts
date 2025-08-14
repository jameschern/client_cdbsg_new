// Learn TypeScript:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/life-cycle-callbacks.html

import FriendPanel_Auto from "../../../AutoScripts/FriendPanel_Auto";
import ListUtil from "../../../Common/Components/ListUtil";
import { UIWindow } from "../../../Common/UIForm";
import { AdMgr } from "../../../Manager/AdMgr";
import FormMgr from "../../../Manager/FormMgr";
import GameMgr from "../../../Manager/GameMgr";
import { NativeMgr } from "../../../Manager/NativeMgr";
import SoundMgr from "../../../Manager/SoundMgr";
import { EventCenter } from "../../../Net/EventCenter";
import { GameMessageID } from "../../../Net/GameMessageID";
import UIConfig from "../../../UIConfig";
import CocosHelper from "../../../Utils/CocosHelper";
import MoveingTips from "../../alert/MoveingTips";
import FriendInfo from "./FriendInfo";
import ItemFriendPanel from "./ItemFriendPanel";

const { ccclass, property } = cc._decorator;

@ccclass
export default class FriendPanel extends UIWindow {

    view: FriendPanel_Auto;

    @property(ListUtil)
    listView: ListUtil = null;

    friend_type: number = 1;

    inviterInfo: any = null;
    canReceive: number = 0;
    onLoad() {
        this.initNetEvents();
        this.bindBtnEvents();
        // this.getFriendInfo();
        GameMgr.dataModalMgr.socketMar.send(GameMessageID.GET_FRIEND_INFO, { type: this.friend_type });
    }

    start() {

    }





    //垂直列表渲染器
    onListRender(item: cc.Node, idx: number) {
        // item.getComponent(ItemFriendPanel).setData(this._curData.userList[idx]);
    }

    //拉到底了
    onReflashRender() {

    }

    getFriendInfo(data: any) {
        this.canReceive = data.canReceive;
        this.inviterInfo = data.inviterInfo;
        this.view.day_proffer.string = data.today;
        this.view.total_proffer.string = data.all;
        this.view.receive_proffer.string = data.canReceive;
        this.view.friend_all.string = `成员人数：${data.friendAll}`;
        this.view.friend_skill.string = `技能人数：${data.friendSkill}`;
        this.view.friend_cultivate.string = `修炼人数：${data.friendXl}`;
        this.view.friend_info.active = false;
        this.view.inviter_name.string = data.inviterInfo.name;
        this.view.inviter_id.string = data.inviterInfo.userNo;
        this.view.inviter_code.string = data.inviterInfo.wx ?? '';
        CocosHelper.loadImage(data.inviterInfo.headImageUrl, this.view.inviter_icon.getComponent(cc.Sprite));
    }

    GetFriendRewardCallback(data) {
        // cc.log(data)
        MoveingTips.popUp("领取成功");
        GameMgr.dataModalMgr.socketMar.send(GameMessageID.GET_FRIEND_INFO, { type: this.friend_type });

    }

    searchFriendInfoById(data: any) {
        // FormMgr.open(UIConfig.FriendInfoPanel,data)
        this.view.friend_info.active = true;
        this.view.friend_info.getComponent(FriendInfo).setData(data)
        FormMgr.open(UIConfig.FriendSearchPop,data)
    }

    initNetEvents() {
        EventCenter.on(GameMessageID.GET_FRIEND_INFO, this.getFriendInfo, this);
        EventCenter.on(GameMessageID.GetFriendReward, this.GetFriendRewardCallback, this);
        EventCenter.on(GameMessageID.SEARCH_FRIEND_INFO_ID, this.searchFriendInfoById, this);
    }
    bindBtnEvents() {
        this.view.btn_close.addClick(() => {
            this.closeSelf();
        }, this);

        this.view.toggle1.node.on("click", () => {
            SoundMgr.inst.playEffect("Sounds/clickbtn");
            this.friend_type = 1;
            GameMgr.dataModalMgr.socketMar.send(GameMessageID.GET_FRIEND_INFO, { type: this.friend_type });
        }, this);

        this.view.toggle3.node.on("click", () => {
            SoundMgr.inst.playEffect("Sounds/clickbtn");
            this.friend_type = 2;
            GameMgr.dataModalMgr.socketMar.send(GameMessageID.GET_FRIEND_INFO, { type: this.friend_type });
        }, this);

        this.view.toggle2.node.on("click", () => {
            SoundMgr.inst.playEffect("Sounds/clickbtn");
            this.friend_type = 3;
            GameMgr.dataModalMgr.socketMar.send(GameMessageID.GET_FRIEND_INFO, { type: this.friend_type });
        }, this);

        this.view.btn_receive.addClick(() => {
            if (this.canReceive > 0) {
                GameMgr.dataModalMgr.socketMar.send(GameMessageID.GetFriendReward, {});
            }
        }, this);

        this.view.btn_search.addClick(() => {
            GameMgr.dataModalMgr.socketMar.send(GameMessageID.SEARCH_FRIEND_INFO_ID, { userNo: this.view.search_id.string });
        }, this);

        this.view.btn_copy_code.addClick(async () => {
            NativeMgr.copyTxt(this.view.inviter_code.string)
            MoveingTips.popUp("复制成功")
        }, this);

        this.view.friend_list.addClick(async () => {
            await FormMgr.open(UIConfig.FriendListPanel)
        }, this);

        this.view.btn_invite.addClick(async () => {
            await FormMgr.open(UIConfig.FriendPoster, {
                name: GameMgr.dataModalMgr.userInfo.userName,
                userNo: GameMgr.dataModalMgr.userInfo.userNo,
                headImageUrl: GameMgr.dataModalMgr.userInfo.headUrl
            })
        }, this);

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
