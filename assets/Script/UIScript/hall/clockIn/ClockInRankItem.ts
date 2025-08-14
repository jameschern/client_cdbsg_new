import ButtonPlus from "../../../Common/Components/ButtonPlus";
import GameMgr from "../../../Manager/GameMgr";
import { GameMessageID } from "../../../Net/GameMessageID";
import CocosHelper from "../../../Utils/CocosHelper";


const { ccclass, property } = cc._decorator;

@ccclass
export default class ClockInRankItem extends cc.Component {

    @property(cc.Sprite)
    headIcon: cc.Sprite = null;

    @property(cc.Label)
    lab_name: cc.Label = null;

    @property(cc.Label)
    lab_num: cc.Label = null;

    @property(cc.Label)
    lab_pay: cc.Label = null;

    @property(cc.Label)
    lab_get: cc.Label = null;

    setData(data: any,rank:number) {
//         {
//     "createTime": "2025-02-18 15:10:24",
//     "cuMoney": 1,
//     "dzMoney": 110,
//     "headImageUrl": "",
//     "id": 97280,
//     "index": 3,
//     "luckUserStatus": 1,
//     "name": "账号222",
//     "periods": 23,
//     "returnMoney": 0,
//     "status": 1,
//     "updateTime": "2025-02-19 08:17:35",
//     "userId": 928396
// }
        CocosHelper.loadImage(data.headImageUrl, this.headIcon);
        this.lab_name.string = data.name
        this.lab_num.string = rank.toString();
        this.lab_get.string = data.cuMoney
        this.lab_pay.string = data.dzMoney
    }

}
