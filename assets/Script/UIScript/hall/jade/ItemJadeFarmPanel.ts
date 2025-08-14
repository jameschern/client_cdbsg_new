// Learn TypeScript:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/life-cycle-callbacks.html

import CocosHelper from "../../../Utils/CocosHelper";

const { ccclass, property } = cc._decorator;

@ccclass
export default class ItemJadeFarmPanel extends cc.Component {



    // LIFE-CYCLE CALLBACKS:

    // onLoad () {}
    _curData = null;

    start() {

    }

    showInfo(data) {
        this._curData = data;
        this.unschedule(this.refreshTime);
        if (data.isMining) {
            this.refreshTime()
            this.node.getChildByName("time").active = true;
            this.schedule(this.refreshTime, 1);
        } else {
            this.node.getChildByName("time").active = false;
        }
        if (this._curData.output.length > 0) {
            let num = this._curData.output[0].number;
            if (num <= 0) {
                this.node.getChildByName("car").children[0].active = false;
                this.node.getChildByName("car").children[1].active = false;
                this.node.getChildByName("car").children[2].active = false;
            }
            if (num >= 50) {
                this.node.getChildByName("car").children[2].active = true;
            }
            if (num >= 20) {
                this.node.getChildByName("car").children[1].active = true;
            }
            if (num > 0) {
                this.node.getChildByName("car").children[0].active = true;
            }
        } else {
            this.node.getChildByName("car").children[0].active = false;
            this.node.getChildByName("car").children[1].active = false;
            this.node.getChildByName("car").children[2].active = false;
        }
    }

    refreshTime() {
        let startTime = this._curData.lastMineTime;
        let endTime = this._curData.minEndTime;

        let curTime = CocosHelper.getCurrentTime();
        let lastTime = Math.floor((endTime - curTime) / 1000);

        let allprogress = endTime - startTime;
        let curprogress = curTime - startTime;

        let progress = curprogress / allprogress;


        if (lastTime > 0) {
            this.node.getChildByName("time").getComponent(cc.ProgressBar).progress = progress;
            this.node.getChildByName("time").getComponentInChildren(cc.Label).string = CocosHelper.rankGetLastTime(lastTime);
        } else {
            this.node.getChildByName("time").active = false;
            this.unschedule(this.refreshTime);
        }
    }

    // update (dt) {}
}
