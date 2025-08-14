// Learn TypeScript:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/life-cycle-callbacks.html

import RedPointNode, { RedPointType } from "../UIScript/alert/RedPointNode";

const RedPointConf = {
    [RedPointType.Main]: { path: "Main" },
    [RedPointType.Task]: { path: "Main.Task" },
    [RedPointType.Friend]: { path: "Main.Friend" },
    [RedPointType.FriendOnclickReward]: { path: "Main.Friend.FriendOnclickReward" },
    [RedPointType.Notice]: { path: "Main.Notice" },
    [RedPointType.Rank]: { path: "Main.Rank" },
    [RedPointType.RankPower]: { path: "Main.Rank.RankPower" },
    [RedPointType.RankPoint]: { path: "Main.Rank.RankPoint" },
    [RedPointType.RankPopularity]: { path: "Main.Rank.RankPopularity" },
    [RedPointType.RankPvp]: { path: "Main.Rank.RankPvp" },
    [RedPointType.RankInvite]: { path: "Main.Rank.RankInvite" },
    [RedPointType.Mail]: { path: "Main.Mail" },
    [RedPointType.MailOnclickReward]: { path: "Main.Mail.MailOnclickReward" },
    [RedPointType.City]: { path: "Main.City" },
    [RedPointType.GreetCard]: { path: "Main.City.GreetCard" },
    [RedPointType.GreetCardRank]: { path: "Main.City.GreetCard.GreetCardRank" },
    [RedPointType.GreetCardRankReward]: { path: "Main.City.GreetCard.GreetCardRank.GreetCardRankReward" },
    [RedPointType.Wild]: { path: "Main.Wild" },
    [RedPointType.Challenge]: { path: "Main.Challenge" },
    [RedPointType.Cards]: { path: "Main.Cards" },
    [RedPointType.Card]: { path: "Main.Cards.Card" },
    [RedPointType.CardInfo]: { path: "Main.Cards.Card.CardInfo" },
    [RedPointType.CardLvUp]: { path: "Main.Cards.Card.CardInfo.CardLvUp" },
    [RedPointType.CardEquip]: { path: "Main.Cards.Card.CardEquip" },
    [RedPointType.CardEquipweapon]: { path: "Main.Cards.Card.CardEquip.CardEquipweapon" },
    [RedPointType.CardEquipjacket]: { path: "Main.Cards.Card.CardEquip.CardEquipjacket" },
    [RedPointType.CardEquipbelt]: { path: "Main.Cards.Card.CardEquip.CardEquipbelt" },
    [RedPointType.CardEquipShoes]: { path: "Main.Cards.Card.CardEquip.CardEquipShoes" },
    [RedPointType.CardEquiphorse]: { path: "Main.Cards.Card.CardEquip.CardEquiphorse" },
    [RedPointType.CardEquipartifact]: { path: "Main.Cards.Card.CardEquip.CardEquipartifact" },
    [RedPointType.CardStar]: { path: "Main.Cards.Card.CardStar" },
    [RedPointType.CardStarUP]: { path: "Main.Cards.Card.CardStar.CardStarUP" },
    [RedPointType.Bag]: { path: "Main.Bag" },
    [RedPointType.Mission]: { path: "Main.City.Mission" },
    [RedPointType.MissionOnClickReward]: { path: "Main.City.Mission.MissionOnClickReward" },
    [RedPointType.QuickHangUpBonus]: { path: "Main.QuickHangUpBonus" },
    [RedPointType.PlayerInfo]: { path: "Main.PlayerInfo" },
    [RedPointType.Achievements]: { path: "Main.Achievements" },
    [RedPointType.Recruitment]: { path: "Main.Recruitment" },
    [RedPointType.GeneralRecruitment]: { path: "Main.Recruitment.GeneralRecruitment" },
    [RedPointType.FamousRecruitment]: { path: "Main.Recruitment.FamousRecruitment" },
    
    [RedPointType.Smithy]: { path: "Main.Wild.Smithy" },
    [RedPointType.SmithyId]: { path: "Main.Wild.Smithy.SmithyId" },
    [RedPointType.SmithyWeaponId]: { path: "Main.Wild.Smithy.SmithyId.SmithyWeaponId" },
    [RedPointType.SmithyJacketId]: { path: "Main.Wild.Smithy.SmithyId.SmithyJacketId" },
    [RedPointType.SmithyBeltId]: { path: "Main.Wild.Smithy.SmithyId.SmithyBeltId" },
    [RedPointType.SmithyShoesId]: { path: "Main.Wild.Smithy.SmithyId.SmithyShoesId" },

    [RedPointType.Horses]: { path: "Main.City.Horses" },
    [RedPointType.Horse]: { path: "Main.City.Horses.Horse" },
    [RedPointType.HorseInfo]: { path: "Main.City.Horses.Horse.HorseInfo" },
    [RedPointType.HorseLvUp]: { path: "Main.City.Horses.Horse.HorseInfo.HorseLvUp" },
    [RedPointType.HorseStar]: { path: "Main.City.Horses.Horse.HorseStar" },
    [RedPointType.HorseStarUP]: { path: "Main.City.Horses.Horse.HorseStar.HorseStarUP" },

}


class RedPoint {

    private _nodeName: String = "";
    private _parent: RedPoint = null;
    private _childs: Map<string, RedPoint> = new Map<string, RedPoint>();
    private _isShow: Number = 0;
    private _nodes: Map<number, cc.Node> = new Map<number, cc.Node>();
    private _data = [];

    /**
     *
     */
    public init(nodeName) {
        this._nodeName = nodeName;
    }

    public get isShow() {
        return this._isShow;
    }

    public get nodeName() {
        return this._nodeName;
    }

    public get data() {
        return this._data;
    }

    public getChildByName(name) {
        if (this._childs.get(name)) return this._childs.get(name);
        return null;
    }

    public addChild(name, parent) {
        let node = new RedPoint();
        node._parent = parent;
        node.init(name)
        this._childs.set(name, node);
        return node;
    }

    public addNode(id, node) {
        this._nodes.set(id, node);
        node.getComponent(RedPointNode).onShow();
    }

    public removeNode(id) {
        this._nodes.delete(id);
    }

    public setShowStatus(opacity, data) {
        this._isShow = opacity;
        if (opacity == 255) {
            this._data = Array.from(new Set(this._data.concat(data)));
        } else {
            this._data = this._data.filter(id => data.indexOf(id) < 0);
        }
        if (this._parent) this._parent.setShowParent(opacity);
        this._nodes.forEach(node => {
            node.getComponent(RedPointNode).onShow();
        })
    }

    public setShowParent(opacity) {
        if (this._nodeName == RedPointConf[RedPointType.Main].path) return;
        if (this._childs.size > 0) {
            this._data = [];
            this._childs.forEach((node) => {
                this._data = Array.from(new Set(this._data.concat(node._data)));
            })
        }
        if (opacity == 0) {
            if (this._data.length > 0) {
                this._isShow = 255;
            } else {
                this._isShow = 0;
            }
        } else {
            this._isShow = opacity;
        }
        this._nodes.forEach(node => {
            node.getComponent(RedPointNode).onShow();
        })
        if (this._parent) this._parent.setShowParent(opacity);
    }
}


class RedPointMgr {
    private _rootNode: RedPoint = null;
    private _nodeId = 0;
    private _nodeIdList = [];

    init(): void {
        this._rootNode = new RedPoint();
        this._rootNode.init(RedPointConf[RedPointType.Main].path);
        for (let i in RedPointConf) {
            let node = this._rootNode;
            let arrNodes = RedPointConf[i].path.split(".");
            if (arrNodes.length > 1) {
                for (let j = 1; j < arrNodes.length; j++) {
                    if (node.getChildByName(arrNodes[j])) {
                        node = node.getChildByName(arrNodes[j]);
                        continue;
                    }
                    node = node.addChild(arrNodes[j], node)
                }
            }
        }
    }

    public register(type, node) {
        let RedPointTreeName = RedPointConf[type].path.split(".");
        let parent = this.getRedPointNodeByName(RedPointTreeName);
        let id = 0;
        if (this._nodeIdList.length > 0) {
            id = this._nodeIdList.shift();
        } else {
            this._nodeId++;
            id = this._nodeId;
        }
        node.getComponent(RedPointNode).init(parent, id);
        parent.addNode(id, node);
    }

    public unRegister(type, node, id) {
        let RedPointTreeName = RedPointConf[type].path.split(".");
        let parent = this.getRedPointNodeByName(RedPointTreeName);
        // let id = node.getComponent(RedPointNode).redPointId;
        this._nodeIdList.push(id);
        parent.removeNode(id);
        node.getComponent(RedPointNode).init(null, 0);
    }

    public getRedPointNodeByName(names) {
        let node = this._rootNode;
        for (let i = 1; i < names.length; ++i) {
            node = node.getChildByName(names[i]);
        }
        return node;
    }

    getrootnode() {
        return this._rootNode;
    }

    public showRedPoint(data) {
        let arrNodes = RedPointConf[data.event].path.split(".");
        let node = this._rootNode;
        for (let i = 1; i < arrNodes.length; ++i) {
            node = node.getChildByName(arrNodes[i]);
        }
        node.setShowStatus(255, data.data);
    }

    public hideRedPoint(data) {
        let arrNodes = RedPointConf[data.event].path.split(".");
        let node = this._rootNode;
        for (let i = 1; i < arrNodes.length; ++i) {
            node = node.getChildByName(arrNodes[i]);
        }
        node.setShowStatus(0, data.data);
    }

    // update (dt) {}
}

export default new RedPointMgr();
