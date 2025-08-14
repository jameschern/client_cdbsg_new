// Learn TypeScript:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/life-cycle-callbacks.html

import JadeInfoPanel_Auto from "../../../AutoScripts/JadeInfoPanel_Auto";
import ListUtil from "../../../Common/Components/ListUtil";
import { ModalType } from "../../../Common/Struct";
import { ModalOpacity } from "../../../Common/SysDefine";
import { UIWindow } from "../../../Common/UIForm";
import FormMgr from "../../../Manager/FormMgr";
import GameMgr from "../../../Manager/GameMgr";
import { EventCenter } from "../../../Net/EventCenter";
import { GameMessageID } from "../../../Net/GameMessageID";
import UIConfig from "../../../UIConfig";
import CocosHelper from "../../../Utils/CocosHelper";
import MoveingTips from "../../alert/MoveingTips";
import ItemJadeInfoPanel from "./ItemJadeInfoPanel";

const { ccclass, property } = cc._decorator;


@ccclass
export default class JadeInfoPanel extends UIWindow {
    view: JadeInfoPanel_Auto;

    @property([cc.SpriteFrame])
    JadeSpriteFrame: cc.SpriteFrame[] = Array<cc.SpriteFrame>();
    // LIFE-CYCLE CALLBACKS:

    @property(ListUtil)
    listView: ListUtil = null;

    _jadeIndex = 0;
    // _curData = { status: 0, isMining: 0, endTime: 0, output: [], costMoney: 0 };
    _curData = null;
    _jadeInfo = null;
    onLoad() {
        this.bindBtnEvents();
        this.initNetEvents();
    }

    public onShow(params: any): void {
        this._jadeIndex = params.jadeIndex;
        GameMgr.dataModalMgr.socketMar.send(GameMessageID.JadeGetInfoByIndex, { index: this._jadeIndex });
    }

    start() {
        this.modalType = new ModalType(ModalOpacity.OpacityHalf, false);
    }

    showHoe() {
        let info = GameMgr.dataModalMgr.getItemInfoAndItemPath({ id: this._curData.useItem, type: 1 });
        let count = GameMgr.dataModalMgr.userInfo.getItemCount(this._curData.useItem);
        CocosHelper.setItemIcon(`ItemQuality/${info.itemInfo.quality}`, this.view.hoe);
        CocosHelper.setItemIcon(`${info.path}${info.itemInfo.icon}`, this.view.hoe.node.getComponentInChildren(cc.Sprite));
        this.view.hoe.node.getComponentInChildren(cc.Label).string = count;
    }

    showInfo() {
        let mineTable = GameMgr.dataModalMgr.getMineTableByIndex(this._jadeIndex);
        if (!this._curData.status) {
            //未激活
            this.view.miningTime.active = false;
            if (this._curData.output[0].number > 0) {
                this.view.gatherBtn.node.active = true;
                this.view.mineBtn.node.active = false;
                this.view.jadeActive.node.active = false;
            } else {
                this.view.gatherBtn.node.active = false;
                this.view.mineBtn.node.active = false;
                this.view.jadeActive.node.active = true;
            }
            this._curData.output = mineTable.reward;
            this.view.activeNeedCoin.string = `${mineTable.costMoney} / ${GameMgr.dataModalMgr.userInfo.xianShi | 0}`;
            if (mineTable.costItem.length > 0) {
                let num = GameMgr.dataModalMgr.userInfo.getItemCount(mineTable.costItem[0].id);
                let itemInfo = GameMgr.dataModalMgr.getItemInfoById(mineTable.costItem[0].id);
                CocosHelper.setItemIcon(`Items/${itemInfo.icon}`, this.view.needItemImg);
                this.view.activeNeedItem.string = `${mineTable.costItem[0].number} / ${num}`;
            }
            this.view.jadeSprite.spriteFrame = this.JadeSpriteFrame[0];
            this.view.jadeTime.getComponent(cc.Label).string = `未激活`;
            this.view.tips.string = `可获得`;
        } else {
            this.view.jadeSprite.spriteFrame = this.JadeSpriteFrame[1];
            this.view.tips.string = `已获得`;
            this.schedule(this.refreshTime, 1)
            if (this._curData.isMining) {
                this.view.gatherBtn.node.active = true;
                this.view.mineBtn.node.active = true;
                this.view.jadeActive.node.active = false;
                this.refreshMiningTime();
                this.schedule(this.refreshMiningTime, 1);
                this.view.miningTime.active = true;
            } else {
                if (this._curData.output[0].number > 0) {
                    this.view.gatherBtn.node.active = true;
                    this.view.mineBtn.node.active = true;
                    this.view.jadeActive.node.active = false;
                } else {
                    this.view.gatherBtn.node.active = true;
                    this.view.mineBtn.node.active = true;
                    this.view.jadeActive.node.active = false;
                }
                this.view.miningTime.active = false;
            }
        }
        this.view.jadeInfo.active = true;
        this.showHoe();
        this.reflashList();
        this.refreshTime();
        this.showJadeLv();
    }

    refreshTime() {
        let curTime = CocosHelper.getCurrentTime();
        let lastTime = Math.floor((this._curData.endTime - curTime) / 1000);
        if (lastTime > 0) {
            this.view.jadeTime.getComponent(cc.Label).string = `${CocosHelper.rankGetLastTime(lastTime)}`;
        } else {
            this.view.jadeTime.getComponent(cc.Label).string = `未激活`;
            this.unschedule(this.refreshTime);
        }

    }

    refreshMiningTime() {

        let endTime = this._curData.minEndTime;
        let curTime = CocosHelper.getCurrentTime();

        let lastTime = Math.floor((endTime - curTime) / 1000);

        if (lastTime > 0) {
            this.view.miningTime.getChildByName("time").getComponent(cc.Label).string = `${CocosHelper.rankGetLastTime(lastTime)}`;
        } else {
            this.unschedule(this.refreshMiningTime);
        }

    }

    showJadeLv() {
        switch (Number(this._jadeIndex)) {
            case 0:
                this.view.lvLabel.string = "初级矿场";
                this.view.lvLabel.node.color = cc.color(255, 255, 255);
                break;
            case 1:
                this.view.lvLabel.string = "初级矿场";
                this.view.lvLabel.node.color = cc.color(255, 255, 255);
                break;
            case 2:
                this.view.lvLabel.string = "中级矿场";
                this.view.lvLabel.node.color = cc.color(0, 255, 0);
                break;
            case 3:
                this.view.lvLabel.string = "中级矿场";
                this.view.lvLabel.node.color = cc.color(0, 255, 0);
                break;
            case 4:
                this.view.lvLabel.string = "高级矿场";
                this.view.lvLabel.node.color = cc.color(185, 100, 255);
                break;
            case 5:
                this.view.lvLabel.string = "高级矿场";
                this.view.lvLabel.node.color = cc.color(185, 100, 255);
                break;
            case 6:
                this.view.lvLabel.string = "特级矿场";
                this.view.lvLabel.node.color = cc.color(255, 153, 18);
                break;
            case 7:
                this.view.lvLabel.string = "特级矿场";
                this.view.lvLabel.node.color = cc.color(255, 153, 18);
                break;
            default:
                break;
        }
    }

    reflashList() {
        // this.listView.numItems = this._curData.output.length;
        this.listView.numItems = Math.ceil(this._curData.output.length / 5);
    }

    //垂直列表渲染器
    onListRender(item: cc.Node, idx: number) {
        let end = idx * 5 + 5;
        let list = this._curData.output.slice(idx * 5, end);
        item.getComponent(ItemJadeInfoPanel).setData(list);
    }

    //拉到底了
    onReflashRender() {
    }

    JadeOpenMineCallback(data) {
        cc.log(data)
        MoveingTips.popUp("已成功激活矿场");
        this._curData = data;
        this.showInfo();
    }
    JadeGetInfoByIndexCallback(data) {
        this._curData = data;
        this.showInfo();
    }

    JadeGatherCallback(data) {
        FormMgr.open(UIConfig.GetRewardsTips, data);
        GameMgr.dataModalMgr.socketMar.send(GameMessageID.JadeGetInfoByIndex, { index: this._jadeIndex });
    }

    JadeMiningCallback(data) {
        GameMgr.dataModalMgr.socketMar.send(GameMessageID.JadeGetInfoByIndex, { index: this._jadeIndex });
    }

    bindBtnEvents() {
        this.view.close.addClick(() => {
            this.closeSelf();
        }, this)
        this.view.mineBtn.addClick(() => {
            cc.log("开采")
            FormMgr.open(UIConfig.MiningJadePanel, { jadeIndex: this._jadeIndex, jadeInfo: this._curData });
        }, this)
        this.view.lvUpBtn.addClick(() => {
            cc.log("升级")
            // GameMgr.dataModalMgr.socketMar.send(GameMessageID.JadeLvUpMine, { index: 0 });
        }, this)
        this.view.jadeActive.addClick(() => {
            cc.log("激活")
            GameMgr.dataModalMgr.socketMar.send(GameMessageID.JadeOpenMine, { index: this._jadeIndex });
        }, this)
        this.view.gatherBtn.addClick(() => {
            cc.log("收集")
            GameMgr.dataModalMgr.socketMar.send(GameMessageID.JadeGather, { index: this._jadeIndex });
        }, this)
    }

    initNetEvents() {
        EventCenter.on(GameMessageID.JadeOpenMine, this.JadeOpenMineCallback, this);
        EventCenter.on(GameMessageID.JadeGetInfoByIndex, this.JadeGetInfoByIndexCallback, this);
        EventCenter.on(GameMessageID.JadeGather, this.JadeGatherCallback, this);
        EventCenter.on(GameMessageID.JadeMining, this.JadeMiningCallback, this);
    }

}
