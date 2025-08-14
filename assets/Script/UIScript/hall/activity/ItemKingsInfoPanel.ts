// Learn TypeScript:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/life-cycle-callbacks.html

const { ccclass, property } = cc._decorator;

@ccclass
export default class ItemKingsInfoPanel extends cc.Component {

    @property(cc.Label)
    lab_time: cc.Label = null;

    @property(cc.Label)
    lab_count: cc.Label = null;

    @property(cc.Label)
    lab_income: cc.Label = null;

    @property(cc.Label)
    lab_transfer: cc.Label = null;


    // LIFE-CYCLE CALLBACKS:

    // onLoad () {}

    start() {

    }

    setData(data) {
        this.lab_time.string = data.ymd;
        this.lab_count.string = data.number;
        this.lab_income.string = data.revenue;
        this.lab_transfer.string = data.expend;
    }

    // update (dt) {}
}
