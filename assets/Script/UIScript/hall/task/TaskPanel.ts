// Learn TypeScript:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/life-cycle-callbacks.html

import TaskPanel_Auto from "../../../AutoScripts/TaskPanel_Auto";
import ButtonPlus from "../../../Common/Components/ButtonPlus";
import ListUtil from "../../../Common/Components/ListUtil";
import { UIWindow } from "../../../Common/UIForm";
import { AdMgr } from "../../../Manager/AdMgr";
import FormMgr from "../../../Manager/FormMgr";
import GameMgr from "../../../Manager/GameMgr";
import { TaskMgr } from "../../../Manager/TaskMgr";
import { EventCenter } from "../../../Net/EventCenter";
import { GameMessageID } from "../../../Net/GameMessageID";
import UIConfig from "../../../UIConfig";
import CocosHelper from "../../../Utils/CocosHelper";
import TaskItem from "./TaskItem";

const { ccclass, property } = cc._decorator;

@ccclass
export default class TaskPanel extends UIWindow {

    view: TaskPanel_Auto;

    @property(ListUtil)
    listView: ListUtil = null;

    target_val = [0, 40, 70, 100]


    // LIFE-CYCLE CALLBACKS:

    _curData = null;

    onLoad() {
        this.bindBtnEvents();
        this.initNetEvents();
        //AdMgr.ShowBanner();
        GameMgr.AdSetMgr.showInsert();
        GameMgr.dataModalMgr.socketMar.send(GameMessageID.TASK_DETAILS, {});
    }

    start() {

        // GameMgr.dataModalMgr.socketMar.send(GameMessageID.TASK_INFO, {});
    }


    //垂直列表渲染器
    onListRender(item: cc.Node, idx: number) {
        item.getComponent(TaskItem).setData(TaskMgr.ins.taskList[idx]);
    }

    //拉到底了
    onReflashRender() {
    }



    updateTaskInfo(data) {
        TaskMgr.ins.ap = data.ap;
        TaskMgr.ins.apInfo = data.apInfo;
        TaskMgr.ins.taskList = data.taskList;
        this.listView.numItems = data.taskList.length;
        let index: number = 1;
        for (let ap in data.apInfo) {
            let reward = this.view.rewards[index];
            let item_light = reward.node.getChildByName("item_light");
            // let item_icon = reward.node.getChildByName("item_icon");
            let item_count = reward.node.getChildByName("item_count");
            let item_already = reward.node.getChildByName("item_already");
            item_count.getComponent(cc.Label).string = ap;
            item_already.active = data.apInfo[ap] == 2;
            item_light.active = TaskMgr.ins.ap >= Number(ap);
            index += 1;
        }
        // for(let i = 0; i < this.view.rewards.length; i++) {
        //     
        //     if(i == 0) {
        //         item_already.active = false;
        //     } else {
        //         item_already.active = data.apInfo[this.target_val[i]] == 2;
        //     }

        //     item_count.getComponent(cc.Label).string = TaskMgr.ins.apInfo[this.target_val[i]];
        //     item_light.active = TaskMgr.ins.ap >= TaskMgr.ins.apInfo[this.target_val[i]];
        // }

        this.view.progress.progress = TaskMgr.ins.ap / Number((Object.keys(data.apInfo)[Object.keys(data.apInfo).length - 1]));

    }

    initNetEvents() {
        EventCenter.on(GameMessageID.TASK_DETAILS, this.updateTaskInfo, this);
        EventCenter.on(GameMessageID.RECEIVE_TASK_REWARD, this.getReceiveTaskReward, this);
        EventCenter.on(GameMessageID.RECEIVE_ACTIVE_REWARD, this.getReceiveTaskReward, this);

    }

    getReceiveTaskReward(msg: any) {
        FormMgr.open(UIConfig.GetRewardsTips, msg.rewardInfo);
        GameMgr.dataModalMgr.socketMar.send(GameMessageID.TASK_DETAILS, {});
    }
    bindBtnEvents() {

        this.view.Close.addClick(() => {
            this.closeSelf();
        }, this)

        for (let i = 0; i < this.view.rewards.length; i++) {
            let reward = this.view.rewards[i];
            reward.addClick(this.onClickReward.bind(this, this.target_val[i], i), this)
        }

    }

    onClickReward(val: number, idx: number, event: Event) {

        if (TaskMgr.ins.ap >= val && val > 0) {
            GameMgr.dataModalMgr.socketMar.send(GameMessageID.RECEIVE_ACTIVE_REWARD, { ap: val });
        } else if (idx > 0) {
            FormMgr.open(UIConfig.TaskItemInfo, idx - 1);
        }
    }

    // update (dt) {}
}
