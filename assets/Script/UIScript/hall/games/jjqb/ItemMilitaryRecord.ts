// Learn TypeScript:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/life-cycle-callbacks.html

const { ccclass, property } = cc._decorator;

@ccclass
export default class ItemMilitaryRecord extends cc.Component {

    @property(cc.Label)
    lab_periods: cc.Label = null;

    @property(cc.Label)
    lab_time: cc.Label = null;

    @property(cc.Node)
    myNode: cc.Node = null;

    @property(cc.Node)
    resultNode: cc.Node = null;

    @property(cc.Label)
    lab_getAmount: cc.Label = null;

    onLoad() { }

    start() {

    }

    setData(data) {
        this.lab_periods.string = `${data.periodsNum}期`;
        this.lab_time.string = `${data.create}`;
        for (let i = 0; i < this.myNode.childrenCount; ++i) {
            let label = this.myNode.children[i].getChildByName("count").getComponent(cc.Label);
            if (data.myBet && data.myBet[i]) {
                label.string = `x${data.myBet[i]}`;
            } else {
                label.string = `x0`;
            }
            if (data.result == i) {
                this.myNode.children[i].getChildByName("isSucc").active = true;
            } else {
                this.myNode.children[i].getChildByName("isSucc").active = false;
            }
        }
        let resultTitle = this.resultNode.getChildByName("title").getComponent(cc.Label);
        switch (data.result) {
            case "0":
                resultTitle.string = "大获全胜";
                break;
            case "1":
                resultTitle.string = "胜多负少";
                break;
            case "2":
                resultTitle.string = "势均力敌";
                break;
            case "3":
                resultTitle.string = "胜少负多";
                break;
            case "4":
                resultTitle.string = "全军覆没";
                break;
        }
        this.resultNode.getChildByName("count").getComponent(cc.Label).string = `x${data.myBet[data.result] ? data.myBet[data.result] : 0}`;

        this.lab_getAmount.string = `x${data.profit}`;

    }

    // update (dt) {}
}
