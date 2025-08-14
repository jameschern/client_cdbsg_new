import ButtonPlus from "../../../Common/Components/ButtonPlus";
import ListUtil from "../../../Common/Components/ListUtil";
import { UIWindow } from "../../../Common/UIForm";
import GameMgr from "../../../Manager/GameMgr";
import SoundMgr from "../../../Manager/SoundMgr";
import { EventCenter } from "../../../Net/EventCenter";
import { GameMessageID } from "../../../Net/GameMessageID";
import FriendListItem from "./FriendListItem";

const { ccclass, property } = cc._decorator;

@ccclass
export default class FriendListPanel extends UIWindow {

    @property(ButtonPlus)
    btn_close: ButtonPlus = null;
    @property(ListUtil)
    listView: ListUtil = null;
    @property(cc.Toggle)
    toggle1: cc.Toggle = null;
    @property(cc.Toggle)
    toggle2: cc.Toggle = null;
    @property(cc.Toggle)
    toggle3: cc.Toggle = null;
    
    friend_list = [];

    curPage:number = 0;//当前页
    pageNumber:number = 100//每页多少数据
    friend_type: number = 1;

    onLoad() {
        this.initNetEvents();
        this.bindBtnEvents();
        this.sendFriendList();
    }

    start() {

    }

    //垂直列表渲染器
    onListRender(item: cc.Node, idx: number) {
        item.getComponent(FriendListItem).setData(this.friend_list[idx]);
    }

    //拉到底了
    onReflashRender() {

    }

    getFriendList(msg: any) {
        this.friend_list = msg.userList;
        this.listView.numItems = msg.userList.length;
    }

    initNetEvents() {

        EventCenter.on(GameMessageID.GET_FRIEND_LIST, this.getFriendList, this);
    }
    bindBtnEvents() {
        this.btn_close.addClick(() => {
            this.closeSelf();
        }, this);

        this.toggle1.node.on("click", () => {
            SoundMgr.inst.playEffect("Sounds/clickbtn");
            this.friend_type = 1;
            this.sendFriendList();
        }, this);

        this.toggle3.node.on("click", () => {
            SoundMgr.inst.playEffect("Sounds/clickbtn");
            this.friend_type = 2;
            this.sendFriendList();
        }, this);

        this.toggle2.node.on("click", () => {
            SoundMgr.inst.playEffect("Sounds/clickbtn");
            this.friend_type = 3;
            this.sendFriendList();
        }, this);
    }

    sendFriendList() {
        let data = {
            type: this.friend_type,
            page:this.curPage,
            number:this.pageNumber
        }
        GameMgr.dataModalMgr.socketMar.send(GameMessageID.GET_FRIEND_LIST, data);
    }

    // update (dt) {}
}
