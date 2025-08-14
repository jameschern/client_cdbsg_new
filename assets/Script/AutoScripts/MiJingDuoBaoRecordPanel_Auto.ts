import ButtonPlus from "../Common/Components/ButtonPlus";
const { ccclass, property } = cc._decorator;
@ccclass
export default class MiJingDuoBaoRecordPanel_Auto extends cc.Component {
    @property(ButtonPlus)
    close: ButtonPlus = null;
    @property(cc.Label)
    lbTotalProp: cc.Label = null
    @property(cc.Label)
    lbTotalGetProp: cc.Label = null
}