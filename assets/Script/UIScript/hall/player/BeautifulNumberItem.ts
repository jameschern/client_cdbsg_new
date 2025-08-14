import ButtonPlus from "../../../Common/Components/ButtonPlus";
import FormMgr from "../../../Manager/FormMgr";
import GameMgr from "../../../Manager/GameMgr";
import { GameMessageID } from "../../../Net/GameMessageID";
import UIConfig from "../../../UIConfig";
import CocosHelper from "../../../Utils/CocosHelper";
import MoveingTips from "../../alert/MoveingTips";

const { ccclass, property } = cc._decorator;

@ccclass
export default class BeautifulNumberItem extends cc.Component {

    @property(cc.Label)
	lab_goodNo: cc.Label = null;

    @property(cc.Label)
	lab_price: cc.Label = null;

    @property(cc.Label)
	lab_number: cc.Label = null;

    @property(ButtonPlus)
	btn_buy: ButtonPlus = null;

    @property(cc.Label)
	btn_text: cc.Label = null;
    price:number = 0;
    status:number = 0;
    // LIFE-CYCLE CALLBACKS:

    // onLoad () {}

    start() {
        this.btn_buy.addClick(() => {
            if(this.price > GameMgr.dataModalMgr.userInfo.xianShi) {
                MoveingTips.popUp("仙石不足");
                return;
            }
            if(this.status != 0) {
                GameMgr.dataModalMgr.socketMar.send(GameMessageID.BUY_BEAUTIFUL_NUMBER, {goodNoId:this.lab_goodNo.string});
            } else {
                MoveingTips.popUp("不可购买");
            }
            
        }, this)
    }

    setData(data:any) {
        this.status = data.status;
        this.price = data.price;
        this.lab_goodNo.string = data.goodNo;
        this.lab_price.string = data.price;
        this.lab_number.string = data.number;
        this.btn_text.string = data.status == 1?"购 买" :"不可购买"

    }

    // update (dt) {}
}
