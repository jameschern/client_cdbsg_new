
import ButtonPlus from "./../Common/Components/ButtonPlus"

const {ccclass, property} = cc._decorator;
@ccclass
export default class TaskPanel_Auto extends cc.Component {
	@property(ButtonPlus)
	Close: ButtonPlus = null;
	@property(cc.Prefab)
	TaskItem: cc.Prefab = null;
	@property(cc.ProgressBar)
	progress: cc.ProgressBar = null;
	@property(ButtonPlus)
	rewards: ButtonPlus[] = [];
	

	// @property(cc.Label)
	// AllAp: cc.Label = null;
	// @property(ButtonPlus)
	// description: ButtonPlus = null;
	// @property(cc.Node)
	// GameplayDescription: cc.Node = null;
	// @property(ButtonPlus)
	// closeGameplayDescription: ButtonPlus = null;
 
}