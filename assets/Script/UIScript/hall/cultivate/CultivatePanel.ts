

import ButtonPlus from "../../../Common/Components/ButtonPlus";
import ListUtil from "../../../Common/Components/ListUtil";
import { UIFixed } from "../../../Common/UIForm";
import { CultivateMgr } from "../../../Manager/CultivateMgr";
import FormMgr from "../../../Manager/FormMgr";
import GameMgr from "../../../Manager/GameMgr";
import UIManager from "../../../Manager/UIManager";
import { EventCenter } from "../../../Net/EventCenter";
import { GameMessageID } from "../../../Net/GameMessageID";
import UIConfig from "../../../UIConfig";
import CocosHelper from "../../../Utils/CocosHelper";
import MoveingTips from "../../alert/MoveingTips";
import CultivateItem from "./CultivateItem";

const { ccclass, property } = cc._decorator;

@ccclass
export default class CultivatePanel extends UIFixed {

    // @property(ListUtil)
    // listView: ListUtil = null;
    @property(cc.Node)
    arr_item: cc.Node = null;
    @property(cc.Prefab)
    item: cc.Prefab = null;
    @property(cc.Label)
    lab_count: cc.Label = null;
    @property(ButtonPlus)
    btn_collect: ButtonPlus = null;
    @property(sp.Skeleton)
    collectAni: sp.Skeleton = null;

    onEnable(): void {
        GameMgr.dataModalMgr.socketMar.send(GameMessageID.GET_CULTIVATE_INFO, {});
    }

    onLoad() {
        this.bindBtnsEvent();
        this.initNetEvents();
    }

    start() {

    }

    //垂直列表渲染器
    onListRender(item: cc.Node, idx: number) {


        item.getComponent(CultivateItem).setData(idx);
    }

    //拉到底了
    onReflashRender() {

    }

    // initInfo() {

    // }
    getCultivateInfo(msg: any) {
        CultivateMgr.ins.seats = msg.seats;

        // this.arr_item.removeAllChildren();
        for (let i = 0; i < msg.seats.length; i++) {
            let new_item = this.arr_item.children[i] ?? cc.instantiate(this.item);
            new_item.getComponent(CultivateItem).setData(i);
            if (new_item.parent == null)
                this.arr_item.addChild(new_item);
        }
        this.lab_count.string = msg.allAmount || 0 + "颗";
        // this.updateCultivateInfo(0);
        // this.listView.numItems = msg.seats.length;

    }

    cultivatePlacePlayer(msg: any) {
        console.log('main place')
        for (let i = 0; i < CultivateMgr.ins.seats.length; i++) {
            let seat = CultivateMgr.ins.seats[i];
            if (seat.seatIndex == msg.index) {
                msg.seatIndex = msg.index
                msg.nowHp = msg.hp
                CultivateMgr.ins.seats[i] = msg;
            }
            let item = this.arr_item.children[i];
            item.getComponent(CultivateItem).setData(i)

        }
    }


    cultivateGetReward(msg: any) {
        if (msg.getAmount > 0) {
            this.collectAni.node.active = true
            this.collectAni.setAnimation(0, 'gather', false)
            this.collectAni.setCompleteListener(() => {
                this.collectAni.node.active = false
                EventCenter.emit('playFlyItemCollect')
            })
            MoveingTips.popUp("收取成功");
            GameMgr.dataModalMgr.socketMar.send(GameMessageID.GET_CULTIVATE_INFO, {});
        }
    }



    initNetEvents() {
        EventCenter.on(GameMessageID.GET_CULTIVATE_INFO, this.getCultivateInfo, this);
        EventCenter.on(GameMessageID.CULTIVATE_PLACE_PLAYER, this.cultivatePlacePlayer, this);
        EventCenter.on(GameMessageID.CULTIVATE_GET_REWARD, this.cultivateGetReward, this);

        // EventCenter.on("clickCultivateItem", this.updateCultivateInfo, this);
    }

    bindBtnsEvent() {

        // this.btn_exit.addClick(async () => {
        //     this.closeSelf();
        // }, this)

        this.btn_collect.addClick(async () => {
            // this.cultivateGetReward({getAmount:100})
            GameMgr.dataModalMgr.socketMar.send(GameMessageID.CULTIVATE_GET_REWARD, {});
        }, this)


    }

    async onClickCultivate(index: number, event) {
        console.log('index:', index, "event:", event);
        // console.log('打开CultivateDetailsPanel');
        await FormMgr.open(UIConfig.CultivateDetailsPanel)
    }



    // update (dt) {}
}
