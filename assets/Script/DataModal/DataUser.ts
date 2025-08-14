import { AdMgr } from "../Manager/AdMgr";
import GameMgr from "../Manager/GameMgr";
import { EventCenter } from "../Net/EventCenter";
import { ItemSpecies } from "../UIScript/hall/item/ItemInfo";
import CocosHelper from "../Utils/CocosHelper";

export class UserInfo {
    public userName: string = "";
    public headUrl: string = "";
    public userId: number = 0;
    public userNo: string = "";//展现给玩家看的ID
    public userLv: number = 0;
    public roleId: number = 1;
    public inviteCode: string = "";
    public offlineReward: number = 0;//
    public curBuyCoin: number; //
    public vip1: number; //
    public vipExpireTime: string = "";
    public vip2: number; //
    public vip2ExpireTime: string = "";
    public isCash: number = -1;
    public risk: number = -1;
    public phoneNum: string = "";
    public courierName: string = "";
    public courierPhone: string = "";
    public courierAddress: string = "";
    public roleCards = [];
    public userLvInfo = { lv: 0, exp: 0, nextLvExp: 0 };
    public checkpointInfo = null;
    public lastReceiveBoxTime = 0;
    public skillCount = [];//技能释放次数

    public realNameReward = null;
    public parentNo = "";
    public parentWx = "";
    public parentQQ = "";
    public parentId = null
    public authentication: number = 0;
    public realName: string = "";
    public idCard: string = "";
    public qq: string = "";
    public wx: string = "";
    /**
     * 性别
     */
    public sex: number = 0;

    public level: number = 0;

    //邀请人
    public getParentInfo = false;
    public parentInfo = {
        name: "",
        headImageUrl: "",
        userNo: "",
        qq: "",
        wx: "",
    }

    private levelTp = "";

    public getLevelTpInfo() {
        if (this.levelTp) {
            return JSON.parse(this.levelTp);
        }
        return null;
    }

    public setLevelTpInfo(info) {
        this.levelTp = info;
    }


    // public isDeployCard = new Map();

    // public setDeployCard()

    //当前背包数据
    private backpack = new Map();
    private equipList = [];
    private artifactList = [];
    public backPackInfo = [];
    public setBackpackInit(msg) {
        let data = msg.backpackInfo;
        this.backpack.clear();
        this.equipList = [];
        this.artifactList = [];
        for (let i = 0; i < data.length; ++i) {
            if (data[i].type == ItemSpecies.currency || data[i].type == ItemSpecies.material || data[i].type == ItemSpecies.pill || data[i].type == ItemSpecies.other) {
                if (this.backpack.get(data[i].id)) {
                    let num = this.backpack.get(data[i].id);
                    this.backpack.set(data[i].id, num + data[i].number);
                } else {
                    this.backpack.set(data[i].id, data[i].number);
                }
            }
            // if (data[i].type == ItemSpecies.equip) {
            //     this.changeNumber(this.equipList, data[i]);
            // }
            // if (data[i].type == ItemSpecies.artifact) {
            // this.changeNumber(this.artifactList, data[i]);
            // }
            // this.changeNumber(data[i]);
        }
    }

    public setBackpack(msg) {
        let data = msg.backPackInfo;
        // this.backpack.clear();
        // this.equipList = [];
        // this.artifactList = [];
        for (let i = 0; i < data.length; ++i) {
            if (data[i].type == ItemSpecies.currency || data[i].type == ItemSpecies.material || data[i].type == ItemSpecies.pill || data[i].type == ItemSpecies.other) {
                if (this.backpack.get(data[i].id)) {
                    let num = this.backpack.get(data[i].id);
                    this.backpack.set(data[i].id, num + data[i].number);
                } else {
                    this.backpack.set(data[i].id, data[i].number);
                }
            }
            // if (data[i].type == ItemSpecies.equip) {
            //     this.changeNumber(this.equipList, data[i]);
            // }
            // if (data[i].type == ItemSpecies.artifact) {
            // this.changeNumber(this.artifactList, data[i]);
            // }
            this.changeNumber(data[i]);
        }
        this.equipList = this.equipList.filter(item => item.number > 0);
        this.artifactList = this.artifactList.filter(item => item.number > 0);
    }

    changeNumber(data: any) {
        let isAdd: boolean = false;
        for (let i: number = 0; i < GameMgr.dataModalMgr.userInfo.backPackInfo.length; i++) {
            if (GameMgr.dataModalMgr.userInfo.backPackInfo[i].id == data.id) {
                GameMgr.dataModalMgr.userInfo.backPackInfo[i].number += data.number;
                if (GameMgr.dataModalMgr.userInfo.backPackInfo[i].number <= 0) {
                    GameMgr.dataModalMgr.userInfo.backPackInfo.splice(i, 1);
                }
                isAdd = true;
                break;
            }
        }
        if (!isAdd) {
            GameMgr.dataModalMgr.userInfo.backPackInfo.push(data);
        }
    }

    // changeNumber(list, data) {
    //     let bool = true;
    //     for (let i = 0; i < list.length; ++i) {
    //         if (list[i].id == data.id) {
    //             list[i].number += data.number;
    //             bool = false;
    //         }
    //     }
    //     if (bool) {
    //         list.push(data)
    //     }
    //     return list;
    // }

    getBackpackEquip() {
        return this.equipList;
    }

    getBackpackArtifact() {
        return this.artifactList;
    }

    getBackpackArtifactById(id) {
        let list = [];
        for (let i = 0; i < this.artifactList.length; ++i) {
            if (id == this.artifactList[i].id) {
                list.push(this.artifactList[i])
            }
        }
        return list;
    }

    public getEquipCount(id) {
        for (let i = 0; i < this.equipList.length; ++i) {
            if (id == this.equipList[i].id) {
                return this.equipList[i].number;
            }
        }
        return 0;
    }

    public getItemCount(itemId) {
        let count = this.backpack.get(itemId);
        return count ? count : 0;
    }

    public subItemCount(data) {
        for (let i = 0; i < data.length; ++i) {
            let count = this.backpack.get(data[i].itemId);
            if (count) {
                this.backpack.set(data[i].itemId, count - data[i].number);
            }
        }
    }

    checkRoleCardInfoByCardId(cardId) {
        for (let i = 0; i < this.roleCards.length; ++i) {
            if (cardId == this.roleCards[i].cardId) {
                return true;
            }
        }
        return false;
    }

    getRoleCardInfoById(id) {
        for (let i = 0; i < this.roleCards.length; ++i) {
            if (id == this.roleCards[i].id) {
                return this.roleCards[i];
            }
        }
        return null;
    }

    updateCardPower(id, power) {
        for (let i = 0; i < this.roleCards.length; ++i) {
            if (id == this.roleCards[i].id) {
                this.roleCards[i].power = power;
            }
        }
    }

    updateCardLv(id, lv) {
        for (let i = 0; i < this.roleCards.length; ++i) {
            if (id == this.roleCards[i].id) {
                this.roleCards[i].lv = lv;
            }
        }
    }

    updateCardStar(id, star) {
        for (let i = 0; i < this.roleCards.length; ++i) {
            if (id == this.roleCards[i].id) {
                this.roleCards[i].star = star;
            }
        }
    }

    addRoleCard(data) {
        this.roleCards = this.roleCards.concat(data);
    }

    removeRoleCardById(ids) {
        this.roleCards = this.roleCards.filter(item => ids.indexOf(item.id) < 0);
    }

    getRoleCardByfaction(faction) {
        let list = [];
        for (let i = 0; i < this.roleCards.length; ++i) {
            let cardInfo = GameMgr.dataModalMgr.getCardInfoById(this.roleCards[i].cardId);
            if (cardInfo.factions == faction) {
                list.push(this.roleCards[i]);
            }
        }
        return list;
    }

    private _curMp: number = 0;
    public get curMp(): number {
        return this._curMp;
    }
    public set curMp(value: number) {
        this._curMp = value;
        // EventCenter.emit("userExpChange");
    }

    private _curLingLi: number = 0;
    public get curLingLi(): number {
        return this._curLingLi;
    }
    public set curLingLi(value: number) {
        this._curLingLi = value;
        // EventCenter.emit("userExpChange");
    }


    /**
    * 当前经验
    */
    private _curExp: number = 0;
    public get curExp(): number {
        return this._curExp;
    }
    public set curExp(value: number) {
        this._curExp = value;
        EventCenter.emit("userExpChange");
    }
    public nextLvExp: number = 0;
    public realmName: string = "";

    public addUserLvExp(exp) {
        this.userLvInfo.exp += exp;
    }

    /**
     * 战斗力
     */
    private _curPower: number = -1;
    public get curPower(): number {
        return this._curPower;
    }
    public set curPower(value: number) {
        this._curPower = value;
        EventCenter.emit("userPowerChange");
    }

    private _skillCount: any;
    private _skill: Array<any> = [];
    public get skill(): Array<any> {
        return this._skill;
    }
    public set skill(value: Array<any>) {
        this._skill = value;
        EventCenter.emit("userSkillChange");
    }
    public boss: number = 0;

    private _lingShi: number = 0;
    public get lingShi(): number {
        return this._lingShi;
    }
    public set lingShi(value: number) {
        this._lingShi = value;
        EventCenter.emit("userLingShiChange");
    }

    private _xianShi: number = 0;
    public get xianShi(): number {
        return this._xianShi;
    }
    public set xianShi(value: number) {
        this._xianShi = CocosHelper.keepFourDecimalPoints(value, 2);
        EventCenter.emit("userXianShiChange");
    }

    private _shenShi: number = 0;
    public get shenShi(): number {
        return this._shenShi;
    }
    public set shenShi(value: number) {
        this._shenShi = CocosHelper.keepFourDecimalPoints(value, 3);
        EventCenter.emit("userShenShiChange");
    }

    private _hb: number = 0;
    public get hb(): number {
        return this._hb;
    }
    public set hb(value: number) {
        this._hb = CocosHelper.keepFourDecimalPoints(value);
        EventCenter.emit("userHbChange");
    }

    private _puyu: number = 0;
    public get puyu(): number {
        return this._puyu;
    }
    public set puyu(value: number) {
        this._puyu = CocosHelper.keepFourDecimalPoints(value, 2);
        EventCenter.emit("userPuYuChange");
    }

    public setRoleCards(cards) {
        this.roleCards = cards;
    }

    public setUserLvInfo(data) {
        this.userLvInfo = data;
        EventCenter.emit("userLvExpChange");
    }

    public changeUserCapitalNoBroad(data) {//不广播
        data.amount = parseFloat(data.amount);
        if (data.capitalType == 1) {
            this._lingShi += data.amount;
        } else if (data.capitalType == 2) {
            this._xianShi += data.amount;
        } else if (data.capitalType == 3) {
            this._shenShi += data.amount;
        }
    }

    public changeUserName(name) {
        this.userName = name;
        EventCenter.emit("changeUserName");
    }

    public changeUserNo(userNo) {
        this.userNo = userNo;
        EventCenter.emit("changeUserNo");
    }

    //设置玩家信息
    public setUserInfo(data: any) {
        this.userName = data.name;
        this.userId = data.id;
        this.userNo = data.userNo;
        this.roleId = data.roleId;
        this.vip1 = data.vip1;
        this.vip2 = data.vip2;
        this.parentId = data.parentId
        this.parentNo = data.parentNo
        this.parentWx = data.parentWx ?? ""
        this.parentQQ = data.parentQQ ?? ''

        if (data.vip2) {
            AdMgr.changeStatus(false);
        } else {
            AdMgr.changeStatus(true);
        }
        this.vipExpireTime = data.vipExpireTime;
        this.vip2ExpireTime = data.vip2ExpireTime;
        this.headUrl = data.headImageUrl;
        this.isCash = data.isCash;
        this.risk = data.risk;
        if (data.phone) {
            this.phoneNum = data.phone;
        }
        if (data.courierName) this.courierName = data.courierName;
        if (data.courierPhone) this.courierPhone = data.courierPhone;
        if (data.courierAddress) this.courierAddress = data.courierAddress;
        if (data.realName) this.realName = data.realName;
        if (data.wechatId) this.wx = data.wechatId;
        if (data.qq) this.qq = data.qq;
        if (data.idCard) this.idCard = data.idCard;
        EventCenter.emit("updateUserVip");//更新VIP信息
        this.authentication = data.authentication;
    }
    //设置用户资产信息
    public setUserCapital(data) {
        data.forEach(element => {
            if (element.capitalType == 1) {
                this.lingShi = element.balance;
            } else if (element.capitalType == 2) {
                this.xianShi = element.balance;
            } else if (element.capitalType == 3) {
                this.shenShi = element.balance;
            } else if (element.capitalType == 4) {
                this.hb = element.balance;
            }
            else if (element.capitalType == 5) {
            }
            else if (element.capitalType == 7) { // 璞玉
                this.puyu = element.balance;
            }

        });
    }
    //设置角色信息
    public setPlayerInfo(data, skillCount?: any) {
        // this.realm = data.realm;
        // if (skillCount) {
        //     this._skillCount = skillCount;
        // }
        this.curBuyCoin = data.buyCoin;
        // this.skill = JSON.parse(data.skill);
        this.curExp = data.exp;//
        this.curMp = data.mp;//
        this.curLingLi = data.spirit;//
        this.realmName = data.realmName;
    }

    //增加或者减少资产
    public changeCapital(data) {
        data.amount = parseFloat(data.amount);
        if (data.capitalType == 1) {
            this.lingShi += data.amount;
        } else if (data.capitalType == 2) {
            this.xianShi += data.amount;
        } else if (data.capitalType == 3) {
            this.shenShi += data.amount;
        }
    }
    //设置信息
    public setParentInfo(data) {
        this.parentInfo = data;
        this.getParentInfo = true;
    }

    public fireSkill(skillId) {

    }


    public getSkillById(skillId) {
        for (let index = 0; index < this.skillCount.length; index++) {
            const element = this.skillCount[index];
            if (element && element.skillId == skillId) {
                return element
            }
        }
        return null
    }

    //
    public setSkillCount(skillId, conut) {

    }

    public getSkillUseCount(skillId) {

    }

    public skillLvUp(skillId) {

    }
}


