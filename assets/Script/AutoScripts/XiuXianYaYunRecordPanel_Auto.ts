import ButtonPlus from "../Common/Components/ButtonPlus";
const { ccclass, property } = cc._decorator;
@ccclass
export default class XiuXianYaYunRecordPanel_Auto extends cc.Component {
    @property(cc.Node)
    Layout10: cc.Node = null;
    @property(cc.Label)
    total: cc.Label = null;
    @property(cc.Label)
    total2: cc.Label = null;
    @property(cc.Label)
    totalget: cc.Label = null;
    @property(ButtonPlus)
    close: ButtonPlus = null;
    @property(cc.Node)
    offsetNode: cc.Node = null
    @property(cc.Label)
    lbTotalProp1: cc.Label = null
    @property(cc.Label)
    lbTotalProp2: cc.Label = null
    @property(cc.Label)
    lbTotalGetProp: cc.Label = null
}