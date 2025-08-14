import ButtonPlus from "../../../Common/Components/ButtonPlus";
import GameMgr from "../../../Manager/GameMgr";
import { GameMessageID } from "../../../Net/GameMessageID";
import CocosHelper from "../../../Utils/CocosHelper";


const { ccclass, property } = cc._decorator;

@ccclass
export default class ItemRank extends cc.Component {

    @property(cc.Sprite)
    headIcon: cc.Sprite = null;

    @property(cc.Label)
    lab_name: cc.Label = null;

    @property(cc.Label)
    lab_num: cc.Label = null;

    @property(cc.Label)
    lab_count: cc.Label = null;

    @property(cc.Label)
    lab_red: cc.Label = null;

    @property(cc.Node)
    red: cc.Node = null;

    private reds1: string[] = ['1888', '1288', '888', '188']
    private reds2: string[] = ['3888', '2888', '1888', '188']
    private reds3: string[] = ['2888', '1888', '1188', '188'] //宗门仙灵 4-10 188  type 2
    private reds4: string[] = ['1188', '888', '666', '188'] //个人仙灵 4-10 188 type 8

    setData(data: any, type: number, idx: number) {
        CocosHelper.loadImage(data.userHeadImg ?? data.headImg, this.headIcon);
        this.lab_name.string = data.userName ?? data.name;
        this.lab_num.string = data.ranking;
        this.lab_red.node.active = false
        this.red.active = false
        if (type.toString() == "9") {
            this.lab_count.string = data.count;
        } else {
            this.lab_count.string = (data.count * 100).toString();
            if (idx < 3) {
                this.lab_red.node.active = true
                this.red.active = true
                let s = type.toString()
                if (s == '1') {
                    this.lab_red.string = this.reds2[idx] ?? "0"
                } else if (s == '2') {
                    this.lab_red.string = this.reds3[idx] ?? "0"
                } else if (s == '8') {
                    this.lab_red.string = this.reds4[idx] ?? "0"
                } else {
                    this.lab_red.string = this.reds1[idx] ?? "0"
                }
            } else if (idx >= 3 && idx < 10) {
                let s = type.toString()
                if (s == '7' || s == '8') {
                    this.lab_red.node.active = true
                    this.red.active = true
                    if (s == '7') {
                        this.lab_red.string = this.reds1[3] ?? "0"
                    } else if (s == '8') {
                        this.lab_red.string = this.reds4[3] ?? "0"
                    }
                }
            }
        }

    }

}
