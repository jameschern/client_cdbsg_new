import ButtonPlus from "../../../Common/Components/ButtonPlus";
import { UIWindow } from "../../../Common/UIForm";
import FormMgr from "../../../Manager/FormMgr";
import UIConfig from "../../../UIConfig";



const { ccclass, property } = cc._decorator;

@ccclass
export default class BoxPrizesList extends UIWindow {

    @property(ButtonPlus)
    btn_close: ButtonPlus = null;
    @property(ButtonPlus)
    btn_mask: ButtonPlus = null;

    @property(cc.Node)
    boxs: cc.Node[] = [];

    //恭喜获得
    // _curData = null;
    onLoad() {
        this.initNetEvents();
        this.bindBtnEvents();

    }

    public onShow(params: any): void {
        this.boxs[params].active = true
    }

    start() {

    }



    initNetEvents() {
        // EventCenter.on(GameMessageID.GetFriendInfo, this.GetFriendInfoCallback, this);
        // EventCenter.on(GameMessageID.GetFriendReward, this.GetFriendRewardCallback, this);
        // EventCenter.on(GameMessageID.SearchFriendInfo, this.SearchFriendInfoCallback, this);
    }
    bindBtnEvents() {
        this.btn_close.addClick(() => {
            this.closeSelf();
        }, this);

        this.btn_mask.addClick(async () => {
            this.closeSelf();
        }, this);
    }

    // update (dt) {}
}
