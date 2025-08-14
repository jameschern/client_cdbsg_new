

import ButtonPlus from "../../../Common/Components/ButtonPlus";
import ListUtil from "../../../Common/Components/ListUtil";
import { UIScreen, UIWindow } from "../../../Common/UIForm";
import FormMgr from "../../../Manager/FormMgr";
import GameMgr from "../../../Manager/GameMgr";
import { RefineMgr } from "../../../Manager/RefineMgr";
import { GameMessageID } from "../../../Net/GameMessageID";
import UIConfig from "../../../UIConfig";
import { ItemsId } from "../GetRewardsTips";
import RefineItem from "./RefineItem";

const { ccclass, property } = cc._decorator;
/**
 * 炼制
 */
@ccclass
export default class RefinePanelPop extends UIWindow {

    @property(ButtonPlus)
    btn_exit: ButtonPlus = null;

    @property(ListUtil)
    listView: ListUtil = null;


    // LIFE-CYCLE CALLBACKS:

    // onLoad () {}

    start() {
        this.updateRefineInfo();
        this.bindBtnsEvent();
        this.initNetEvents();
        // GameMgr.dataModalMgr.socketMar.send(GameMessageID.REFINE_INFO, {});
    }

    bindBtnsEvent() {

        this.btn_exit.addClick(async () => {
            this.onClose();
        }, this)



    }
    updateRefineInfo() {

        this.listView.numItems = RefineMgr.ins.props.length;
    }

    //垂直列表渲染器
    onListRender(item: cc.Node, idx: number) {
        item.getComponent(RefineItem).setData(idx);
    }
    //拉到底了
    onReflashRender() {
        console.log('onReflashRender')

    }

    onClose() {
        this.closeSelf();
    }

    initNetEvents() {
        // EventCenter.on("changeCheckPoint", this.changeCurCheckPoint, this);
        // EventCenter.on("AliPayAuthCode", this.sendAuthCode, this);

    }

    // update (dt) {}
}
