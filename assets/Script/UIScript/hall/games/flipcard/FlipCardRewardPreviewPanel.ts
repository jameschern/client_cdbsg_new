// Learn TypeScript:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/life-cycle-callbacks.html

import FlipCardRewardPreviewPanel_Auto from "../../../../AutoScripts/FlipCardRewardPreviewPanel_Auto";
import ListUtil from "../../../../Common/Components/ListUtil";
import { ModalType } from "../../../../Common/Struct";
import { ModalOpacity } from "../../../../Common/SysDefine";
import { UIWindow } from "../../../../Common/UIForm";
import GameMgr from "../../../../Manager/GameMgr";
import { EventCenter } from "../../../../Net/EventCenter";
import { GameMessageID } from "../../../../Net/GameMessageID";
import CocosHelper from "../../../../Utils/CocosHelper";

const {ccclass, property} = cc._decorator;

@ccclass
export default class FlipCardRewardPreviewPanel extends UIWindow {

    view:FlipCardRewardPreviewPanel_Auto;

    
    @property(ListUtil)
    listView: ListUtil = null;

    _curData = null;

    onLoad () {
        this.bindBtnEvents();
        this.initNetEvents();
    }

    start () {
        this.modalType = new ModalType(ModalOpacity.OpacityHalf, false);
    }

    public onShow(params: any): void {
        GameMgr.dataModalMgr.socketMar.send(GameMessageID.GetFlipCardRewardPreview, {type:params});
    }

    reflashList() {
        this.listView.numItems = this._curData.length;
    }

    //垂直列表渲染器
    onListRender(item: cc.Node, idx: number) {
        let reward = item.getChildByName("rewards");
        for(let i =0; i < reward.childrenCount;++i){
            if(i < this._curData[idx].length){
                let info = GameMgr.dataModalMgr.getItemInfoAndItemPath(this._curData[idx][i]);
                CocosHelper.setItemIcon(`ItemQuality/${info.itemInfo.quality}`, reward.children[i].getComponent(cc.Sprite));
                CocosHelper.setItemIcon(`${info.path}${info.itemInfo.icon}`, reward.children[i].getComponentInChildren(cc.Sprite));
                reward.children[i].getComponentInChildren(cc.Label).string =this._curData[idx][i].number;
                reward.children[i].active = true;
            }else{
                reward.children[i].active = false;
            }
        }
    }

    //拉到底了
    onReflashRender() {
    }

    bindBtnEvents() {
        this.view.close.addClick(() => {
            this.closeSelf();
        }, this)
    }

    GetFlipCardRewardPreviewCallback(data){
        this._curData = data.rewardMap;
        this.reflashList();
    }

    initNetEvents() {
        EventCenter.on(GameMessageID.GetFlipCardRewardPreview, this.GetFlipCardRewardPreviewCallback, this);
    }

    // update (dt) {}
}
