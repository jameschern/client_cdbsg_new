
import ButtonPlus from "./../Common/Components/ButtonPlus"

const {ccclass, property} = cc._decorator;
@ccclass
export default class GreetingCardPanel_Auto extends cc.Component {
	@property(ButtonPlus)
	close: ButtonPlus = null;
	@property(ButtonPlus)
	cardRank: ButtonPlus = null;
	@property(ButtonPlus)
	cardGift: ButtonPlus = null;
	@property(ButtonPlus)
	cardMy: ButtonPlus = null;
	@property(ButtonPlus)
	description: ButtonPlus = null;
	@property(cc.Node)
	GameplayDescription: cc.Node = null;
	@property(ButtonPlus)
	closeGameplayDescription: ButtonPlus = null;
 
}