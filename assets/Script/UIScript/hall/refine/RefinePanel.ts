

import ButtonPlus from "../../../Common/Components/ButtonPlus";
import ListUtil from "../../../Common/Components/ListUtil";
import { UIScreen, UIWindow } from "../../../Common/UIForm";
import { BagMgr } from "../../../Manager/BagMgr";
import FormMgr from "../../../Manager/FormMgr";
import GameMgr from "../../../Manager/GameMgr";
import { RefineMgr } from "../../../Manager/RefineMgr";
import SoundMgr from "../../../Manager/SoundMgr";
import { EventCenter } from "../../../Net/EventCenter";
import { GameMessageID } from "../../../Net/GameMessageID";
import UIConfig from "../../../UIConfig";
import CocosHelper from "../../../Utils/CocosHelper";
import MoveingTips from "../../alert/MoveingTips";
import { ItemsId } from "../GetRewardsTips";
import RefineItem from "./RefineItem";

const { ccclass, property } = cc._decorator;
/**
 * 炼制
 */
@ccclass
export default class RefinePanel extends UIWindow {

    @property(ButtonPlus)
    btn_exit: ButtonPlus = null;
    @property(ButtonPlus)
    btn_add: ButtonPlus = null;
    @property(cc.Node)
    item_icon: cc.Node = null;
    @property(cc.Prefab)
    refineItem: cc.Prefab = null;
    @property(cc.Node)
    arr_content: cc.Node = null;



    @property(cc.EditBox)
    lab_count: cc.EditBox = null;
    @property(cc.Button)
    btn_minus: cc.Button = null;
    @property(cc.Button)
    btn_increase: cc.Button = null;
    @property(ButtonPlus)
    btn_refine: ButtonPlus = null;
    @property(ButtonPlus)
    btn_select: ButtonPlus = null;
    @property(sp.Skeleton)
    ani: sp.Skeleton = null;

    @property(cc.Node)
    addNode: cc.Node = null;

    nCount = 0;
    addItemIndex: number = -1;
    itemInfo: any = null;
    animate: boolean = false
    // LIFE-CYCLE CALLBACKS:

    // onLoad () {}

    start() {

        this.bindBtnsEvent();
        this.initNetEvents();
        this.updateRefineInfo(this.addItemIndex)

    }

    bindBtnsEvent() {
        //返回
        this.btn_exit.addClick(async () => {
            this.onClose();
            console.log("返回")
        }, this)

        this.btn_add.addClick(async () => {
            await FormMgr.open(UIConfig.RefinePanelPop);
        }, this)

        this.btn_select.addClick(async () => {
            await FormMgr.open(UIConfig.RefinePanelPop);
        }, this)


        this.btn_minus.node.on("click", () => {
            SoundMgr.inst.playEffect("Sounds/clickbtn");
            if (this.nCount > 1) {
                this.nCount -= 1;
                this.lab_count.string = this.nCount + "";
            }
        }, this)

        this.btn_increase.node.on("click", () => {
            SoundMgr.inst.playEffect("Sounds/clickbtn");
            this.nCount += 1;
            if (this.itemInfo) {
                this.nCount = Math.min(this.getMinChildItemCount(this.itemInfo.id), this.nCount)
                if (this.nCount == 0) {
                    MoveingTips.popUp("材料不足");
                }
            }
            this.lab_count.string = this.nCount + "";
        }, this)

        this.btn_refine.addClick(async () => {
            if (this.animate) {
                MoveingTips.popUp("正在炼制 请稍后");
                return
            }
            if (this.itemInfo) {
                let data = {
                    itemId: this.itemInfo.id,
                    number: this.nCount
                }
                if (!RefineMgr.ins.isRefine(this.itemInfo.id)) {
                    MoveingTips.popUp("道具不足");
                    return;
                }
                GameMgr.dataModalMgr.socketMar.send(GameMessageID.REFINE_INFO, data);
            } else {
                MoveingTips.popUp("请选择图纸");
            }
        }, this)


    }

    onEditEnd() {
        this.nCount = this.lab_count.string.length == 0 ? 1 : (parseInt(this.lab_count.string) ?? 1)
        if (this.itemInfo) {
            this.nCount = Math.min(this.getMinChildItemCount(this.itemInfo.id), this.nCount)
        }
        this.lab_count.string = this.nCount.toString()
    }

    getMinChildItemCount(itemId: number) {
        let min = Infinity
        let ary = RefineMgr.ins.getAddRefineMaterial(itemId)
        let base = RefineMgr.ins.getRefineCount(itemId)[0]
        BagMgr.ins.sortSetBagItem()
        for (let index = 0; index < ary.length; index++) {
            const element = ary[index];
            let info = BagMgr.ins.getBagItemInfoById(element)
            if (info) {
                if (min > info.number) {
                    min = info.number
                }
            } else {
                min = 0
            }
        }
        return Math.floor(min / base)
    }

    //垂直列表渲染器
    // onListRender(item: cc.Node, idx: number) {

    //     item.getComponent(RefineItem).setAddData(idx, this.itemInfo);
    // }

    //拉到底了
    // onReflashRender() {
    //     console.log('onReflashRender')

    // }
    updateRefineInfo(nIndex: number) {
        this.nCount = Number(this.lab_count.string);
        if (this.itemInfo) {
            this.nCount = Math.min(this.getMinChildItemCount(this.itemInfo.id), this.nCount)
        }
        this.lab_count.string = this.nCount.toString()
        this.arr_content.removeAllChildren();
        if (this.addItemIndex != -1) {
            this.item_icon.active = true
            CocosHelper.setItemIcon(`Items/${this.itemInfo.id}`, this.item_icon.getComponent(cc.Sprite));
            // this.listView.numItems = RefineMgr.ins.getAddRefineMaterial(this.itemInfo.id).length;
            let arr = RefineMgr.ins.getAddRefineMaterial(this.itemInfo.id);
            for (let i = 0; i < arr.length; i++) {
                let refineItem = cc.instantiate(this.refineItem);
                refineItem.getComponent(RefineItem).setAddData(i, this.itemInfo);
                this.arr_content.addChild(refineItem);
            }
        } else {
            this.item_icon.active = false
            for (let i = 0; i < 5; i++) {
                let refineItem = cc.instantiate(this.refineItem);
                refineItem.getComponent(RefineItem).setAddData(i);
                this.arr_content.addChild(refineItem);
            }
            // this.listView.numItems = 5;
        }

    }
    clickRefineItem(data: any) {
        this.addItemIndex = data.idx;
        this.itemInfo = data.itemInfo;
        this.updateRefineInfo(this.addItemIndex)
    }

    callbackRefine(data: any) {
        this.animate = true
        this.ani.setAnimation(0, 'start', false)
        this.addNode.active = false
        this.addItemIndex = -1;
        this.itemInfo = null;
        this.lab_count.string = "1";
        this.updateRefineInfo(this.addItemIndex);
        this.ani.setCompleteListener(async () => {
            this.ani.setAnimation(0, 'idle', true)
            this.ani.setCompleteListener(null)
            this.animate = false
            let itemInfo = GameMgr.dataModalMgr.getItemInfoById(Number(data.itemId));
            let reward = [
                {
                    id: Number(data.itemId),
                    number: data.number,
                    type: itemInfo.type
                }
            ]
            await FormMgr.open(UIConfig.GetRewardsTips, reward);
            this.addNode.active = true
        })
        console.log('data:', data)

    }

    initNetEvents() {
        EventCenter.on("clickRefineItem", this.clickRefineItem, this);
        EventCenter.on(GameMessageID.REFINE_INFO, this.callbackRefine, this);
    }

    onClose() {
        this.closeSelf();
    }

    // update (dt) {}
}
