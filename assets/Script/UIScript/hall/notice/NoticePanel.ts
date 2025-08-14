// Learn TypeScript:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/life-cycle-callbacks.html

import NoticePanel_Auto from "../../../AutoScripts/NoticePanel_Auto";
import { UIWindow } from "../../../Common/UIForm";
import { AdMgr } from "../../../Manager/AdMgr";
import GameMgr from "../../../Manager/GameMgr";
import { EventCenter } from "../../../Net/EventCenter";
import { GameMessageID } from "../../../Net/GameMessageID";
import HttpHelper from "../../../Net/HttpHelper";

const { ccclass, property } = cc._decorator;

@ccclass
export default class NoticePanel extends UIWindow {

    view: NoticePanel_Auto;
    // LIFE-CYCLE CALLBACKS:

    onLoad() {
        //AdMgr.ShowBanner();
        GameMgr.AdSetMgr.showInsert();

        this.bindBtnsEvent();
        this.initNetEvents();
    }

    public onShow(params: any): void {
        if (params) {
            cc.log(params)
            this.view.notice.string = params.notice.replace(/(\\n)/g, "\n");
        } else {
            this.getNoticeInfo()
        }
    }

    start() {
        if (GameMgr.dataModalMgr.socketMar)
            GameMgr.dataModalMgr.socketMar.send(GameMessageID.NOTICE_DETAILS, {});
    }

    bindBtnsEvent() {

        this.view.close.addClick(() => {
            this.closeSelf();
        }, this)

    }

    initNetEvents() {
        EventCenter.on(GameMessageID.NOTICE_DETAILS, this.noticeDetails, this);

    }
    noticeDetails(msg) {
        this.view.notice.string = msg.context.replace(/(\\n)/g, "\n");
    }
    getNoticeInfo() {
        HttpHelper.httpGetForAddress("http://login2.hnzhuixiang.cn/ZY-GAME-BT", "/getNotice", {}, (data) => {
            console.log(data);
            this.view.notice.string = data.data[0].context.replace(/(\\n)/g, "\n");
        })
    }
}
// update (dt) {}

