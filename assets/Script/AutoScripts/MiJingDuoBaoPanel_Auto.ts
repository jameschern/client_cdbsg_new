import ButtonPlus from "../Common/Components/ButtonPlus";
const { ccclass, property } = cc._decorator;
@ccclass
export default class MiJingDuoBaoPanel_Auto extends cc.Component {
    @property(ButtonPlus)
    close: ButtonPlus = null;
    @property(cc.Label)
    xianshiLabel: cc.Label = null;
    @property(cc.Label)
    shenshiLabel: cc.Label = null;
    @property(ButtonPlus)
    record: ButtonPlus = null;
    @property(ButtonPlus)
    rank: ButtonPlus = null;
    @property(ButtonPlus)
    description: ButtonPlus = null;
    @property(cc.Node)
    GameplayDescription: cc.Node = null;
    @property(ButtonPlus)
    closeGameplayDescription: ButtonPlus = null;
    @property(cc.Node)
    getRecord: ButtonPlus = null;
}