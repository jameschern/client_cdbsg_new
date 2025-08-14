// 绿色的就是灵石，蓝色的是仙石，紫色的是神石
import MoveingTips from "../UIScript/alert/MoveingTips";
import GameMgr from "./GameMgr";

export class SkillsMgr {
    public useMp: number = 10;//消耗体力值
    public useLingLi: number = 10;//消耗灵力值
    public useXianShi: number = 16;//消耗仙石数量
    public maxLingLi: number = 2000;//最大灵力值
    public maxMp: number = 2000;//最大体力值
    public maxExp: number = 2000;//最大经验值

    private static _instance: SkillsMgr = null;

    public static get ins() {
        if (this._instance == null) {
            this._instance = new SkillsMgr();
        }
        return this._instance;
    }

    /**
     * 是否可以学习技能
     * @returns 
     */
    checkIsStudySkill(skillId: number): boolean {
        var xianshi = GameMgr.dataModalMgr.userInfo.xianShi;
        let skillCount = GameMgr.dataModalMgr.userInfo.skillCount;
        if (xianshi >= this.useXianShi) {
            if (skillCount.length == 0) {
                return true;
            }
            let isStudySkill: boolean = false;
            for (let i: number = 0; i < skillCount.length; i++) {
                let s = skillCount[i]
                if (s && s.skillId == skillId) {
                    MoveingTips.popUp("该技能已学习");
                    isStudySkill = true;
                    break;
                }
            }
            if (!isStudySkill) {
                return true;
            }
        } else {
            MoveingTips.popUp("仙石不足");
        }

        return false;
    }

    getSkillRemaining(skillId: number): number {
        let skillCount = GameMgr.dataModalMgr.userInfo.skillCount;
        for (let i: number = 0; i < skillCount.length; i++) {
            let s = skillCount[i]
            if (s && s.skillId == skillId) {
                return skillCount[i].remainingUses;
            }
        }
        return 0;
    }
    /**
     * 是否可以释放技能
     * @returns 
     */
    checkIsFreeSkill(): boolean {
        let skillCount = GameMgr.dataModalMgr.userInfo.skillCount;
        var curMp = GameMgr.dataModalMgr.userInfo.curMp;
        var curLingLi = GameMgr.dataModalMgr.userInfo.curLingLi;
        if (skillCount.length == 0) {
            return false;
        }
        for (let i = 0; i < skillCount.length; i++) {
            let s = skillCount[i]
            if (s && s.remainingUses > 0 && curMp >= this.useMp && curLingLi >= this.useLingLi) {
                return true
            }
        }

        return false;
    }

    /**
     * 技能是否已经学习
     * @returns 
     */
    checkSkillIsStudy(skillId: number): boolean {
        let skillCount = GameMgr.dataModalMgr.userInfo.skillCount;
        if (skillCount.length == 0) {
            return false
        }

        for (let i = 0; i < skillCount.length; i++) {
            let s = skillCount[i]
            if (s && s.skillId == skillId) {
                return true
            }
        }

        return false;
    }

    /**
     * 更新技能
     * @param msg 
     */
    updateSkillCount(skillId: number, msg: any) {
        var skill = null;
        for (let i = 0; i < msg.skills.length; i++) {
            if (msg.skills[i].skillId == skillId) {
                skill = msg.skills[i];
                break;
            }
        }
        if (skill) {
            GameMgr.dataModalMgr.userInfo.skillCount[skillId - 1] = skill;
        }
    }

}

