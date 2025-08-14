// Learn TypeScript:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/life-cycle-callbacks.html

import AchievementsPanel_Auto from "../../../AutoScripts/AchievementsPanel_Auto";
import ButtonPlus from "../../../Common/Components/ButtonPlus";
import ListUtil from "../../../Common/Components/ListUtil";
import { ModalType } from "../../../Common/Struct";
import { ModalOpacity } from "../../../Common/SysDefine";
import { UIWindow } from "../../../Common/UIForm";
import { AdMgr } from "../../../Manager/AdMgr";
import FormMgr from "../../../Manager/FormMgr";
import GameMgr from "../../../Manager/GameMgr";
import { EventCenter } from "../../../Net/EventCenter";
import { GameMessageID } from "../../../Net/GameMessageID";
import UIConfig from "../../../UIConfig";
import CocosHelper from "../../../Utils/CocosHelper";

const { ccclass, property } = cc._decorator;

@ccclass
export default class AchievementsPanel extends UIWindow {

    view: AchievementsPanel_Auto;

    @property(ListUtil)
    listView: ListUtil = null;

    _curData = null;
    onLoad() {
        this.initNetEvents();
        this.bindBtnEvents();
        //AdMgr.ShowBanner();
        GameMgr.AdSetMgr.showInsert();
        GameMgr.dataModalMgr.socketMar.send(GameMessageID.GetAchievementsInfo, {});
    }

    start() {
        this.modalType = new ModalType(ModalOpacity.OpacityHalf, false);
    }

    reflashList() {
        this.listView.numItems = this._curData.length;
    }

    //垂直列表渲染器
    onListRender(item: cc.Node, idx: number) {
        item.getChildByName("titleBg").getComponentInChildren(cc.Label).string = `${this._curData[idx].context}(${this._curData[idx].schedule}/${this._curData[idx].condition})`;
        let rewardNode = item.getChildByName("reward");
        for (let i = 0; i < rewardNode.childrenCount; ++i) {
            if (i < this._curData[idx].reward.length) {
                let info = GameMgr.dataModalMgr.getItemInfoAndItemPath(this._curData[idx].reward[i]);
                CocosHelper.setItemIcon(`ItemQuality/${info.itemInfo.quality}`, rewardNode.children[i].getComponent(cc.Sprite));
                CocosHelper.setItemIcon(`${info.path}${info.itemInfo.icon}`, rewardNode.children[i].getComponentInChildren(cc.Sprite));
                rewardNode.children[i].getComponentInChildren(cc.Label).string = this._curData[idx].reward[i].number;

                rewardNode.children[i].getComponent(ButtonPlus).addClick(()=>{
                    FormMgr.open(UIConfig.ItemInfo, {
                        id: this._curData[idx].reward[i].id,
                        type: this._curData[idx].reward[i].type,
                        onlyShow: true,
                    })
                },this)
                rewardNode.children[i].active = true;
            } else {
                rewardNode.children[i].active = false;
            }
        }
        if (this._curData[idx].status == 0) {
            item.getChildByName("receive").getComponent(ButtonPlus).interactable = false;
            item.getChildByName("receive").getComponentInChildren(cc.Label).string = "未完成";
        } else if (this._curData[idx].status == 1) {
            item.getChildByName("receive").getComponent(ButtonPlus).interactable = false;
            item.getChildByName("receive").getComponentInChildren(cc.Label).string = "已领取";
        } else if (this._curData[idx].status == 2) {
            item.getChildByName("receive").getComponent(ButtonPlus).interactable = true;
            item.getChildByName("receive").getComponentInChildren(cc.Label).string = "领取";
        }
        item.getChildByName("receive").getComponent(ButtonPlus).addClick(() => {
            GameMgr.dataModalMgr.socketMar.send(GameMessageID.GetAchievementsReward, { achievementId: this._curData[idx].id });
        }, this)
    }

    //拉到底了
    onReflashRender() {
    }

    GetAchievementsInfoCallback(data) {
        cc.log(data)
        this._curData = data.achievementList;
        this.reflashList();
    }

    GetAchievementsRewardCallback(data) {
        cc.log(data);
        FormMgr.open(UIConfig.GetRewardsTips, data.rewardInfo);
        GameMgr.dataModalMgr.socketMar.send(GameMessageID.GetAchievementsInfo, {});
    }

    initNetEvents() {
        EventCenter.on(GameMessageID.GetAchievementsInfo, this.GetAchievementsInfoCallback, this);
        EventCenter.on(GameMessageID.GetAchievementsReward, this.GetAchievementsRewardCallback, this);
    }
    bindBtnEvents() {
        this.view.close.addClick(() => {
            this.closeSelf();
        }, this);
    }


    // update (dt) {}
}
