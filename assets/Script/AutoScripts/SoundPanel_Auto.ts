import ButtonPlus from "../Common/Components/ButtonPlus";

const { ccclass, property } = cc._decorator;
@ccclass
export default class SoundPanel_Auto extends cc.Component {
    @property(ButtonPlus)
    close: ButtonPlus = null;
    @property(cc.Label)
    qq: cc.Label = null;
    @property(cc.Label)
    wechat: cc.Label = null;
    @property(cc.ProgressBar)
    musicbar: cc.ProgressBar = null;
    @property(cc.ProgressBar)
    effectbar: cc.ProgressBar = null;
    @property(cc.Slider)
    musicSli: cc.Slider = null;
    @property(cc.Slider)
    effectSli: cc.Slider = null;
}