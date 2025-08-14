// Learn TypeScript:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/life-cycle-callbacks.html

import ButtonPlus from "../../../Common/Components/ButtonPlus";
import FormMgr from "../../../Manager/FormMgr";
import GameMgr from "../../../Manager/GameMgr";
import { GameMessageID } from "../../../Net/GameMessageID";
import UIConfig from "../../../UIConfig";
import CocosHelper from "../../../Utils/CocosHelper";
import MoveingTips from "../../alert/MoveingTips";

const { ccclass, property } = cc._decorator;

@ccclass
export default class TaskItem extends cc.Component {

    @property(cc.Label)
    item_count: cc.Label = null;

    @property(cc.Node)
    item_icon: cc.Node = null;

    @property(cc.Label)
    lab_desc: cc.Label = null;

    @property(cc.ProgressBar)
    progress: cc.ProgressBar = null;

    @property(cc.Label)
    bar_count: cc.Label = null;

    @property(ButtonPlus)
    btn_click: ButtonPlus = null;

    @property(cc.Label)
    btn_lab: cc.Label = null;

    taskId: number = 0;
    // LIFE-CYCLE CALLBACKS:
    status: number = 0;
    // onLoad () {}

    start() {
        this.btn_click.addClick(() => {
            switch (this.status) {
                case 0:
                    console.log('前 往')
                    this.taskNavi()
                    FormMgr.close(UIConfig.TaskPanel)
                    break;
                case 1:
                    GameMgr.dataModalMgr.socketMar.send(GameMessageID.RECEIVE_TASK_REWARD, { taskId: this.taskId });
                    break;
                case 2:
                    MoveingTips.popUp("已领取")
                    break;
                default:
                    break;
            }


        }, this)
    }

    taskNavi() {
        switch (this.taskId) {
            case 6://签到
                FormMgr.open(UIConfig.SignPanel)
                break
            case 2://炼制
                FormMgr.open(UIConfig.RefinePanel)
                break
            case 5://2大逃杀
                FormMgr.open(UIConfig.SelectGamesPanel)
                break
            case 1://使用灵力丹
                FormMgr.open(UIConfig.ExpMpQuickPanelPop, 2)
                break
            case 4://5大逃杀
                FormMgr.open(UIConfig.SelectGamesPanel)
                break
            case 3://宝藏
                FormMgr.open(UIConfig.TreasurePanel)
                break
        }
    }

    setData(data: any) {
        this.status = data.status;
        this.taskId = data.id;
        switch (data.status) {
            case 0:
                this.btn_lab.string = "前 往";
                this.btn_click.interactable = true;
                break;
            case 1:
                this.btn_lab.string = "领 取";
                this.btn_click.interactable = true;
                break;
            case 2:
                this.btn_lab.string = "已领取";
                this.btn_click.interactable = false;
                break;
        }
        this.lab_desc.string = `${data.context}(${data.schedule}/${data.condition})`;
        this.progress.progress = data.schedule / data.condition;
        this.bar_count.string = `${data.schedule}/${data.condition}`;
        let reward = data.reward[0];
        this.item_count.string = reward.number;
        CocosHelper.setItemIcon(`Items/${reward.id}`, this.item_icon.getComponent(cc.Sprite));
    }

    // update (dt) {}
}
