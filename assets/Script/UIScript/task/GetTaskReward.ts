import GetTaskReward_Auto from "../../AutoScripts/GetTaskReward_Auto";
import { UIWindow } from "../../Common/UIForm";
import GameMgr from "../../Manager/GameMgr";
import { NativeMgr } from "../../Manager/NativeMgr";
import { GameMessageID } from "../../Net/GameMessageID";
import CocosHelper from "../../Utils/CocosHelper";

const { ccclass, property } = cc._decorator;

@ccclass
export default class GetTaskReward extends UIWindow {

    view: GetTaskReward_Auto;
    private _curData:any;

    start() {
        this.view.closeBtn.addClick(() => {
            this.closeSelf();
        }, this)
    }

    public onShow(params: any): void {
        this._curData = params;
        this.view.lingquBtn.addClick(() => {
            GameMgr.dataModalMgr.socketMar.send(GameMessageID.GET_DAILY_TASK_REWARD, { taskId: params.id });
        }, this);
        this.view.watchAdBtn.addClick(() => {
            NativeMgr.showAd("renwushuangbei");
        }, this)
        CocosHelper.findChildInNode("jumpAdSign",this.view.watchAdBtn.node).active = GameMgr.dataModalMgr.userInfo.vipLv>=2;
    }

    getTaskId(){
        return this._curData.id;
    }

}
