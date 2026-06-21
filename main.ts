// ---------------------------------------------------
// 必須: Character クラスを完成させる
// ---------------------------------------------------
class Character {
  name: string;
  private hp: number;
  attackPower: number;
 
  // コンストラクタ（ここはお手本として埋めてあります）
  constructor(name: string, hp: number, attackPower: number) {
    this.name = name;
    this.hp = hp;
    this.attackPower = attackPower;
  }

  // ゲッターセッター
  get Hp(): number {
    return this.hp;
  }

  set Hp(value: number) {
    // もし設定されようとした値が 0 以下なら 0 に固定する
    this.hp = value < 0 ? 0 : value;
  }
 
  // 相手を攻撃するメソッド
  attack(target: Character): void {
    // TODO: target の hp を this.attackPower の分だけ減らす
    target.Hp -= this.attackPower;
    // TODO: 攻撃の結果を console.log で表示する
    //       例) 「勇者 の攻撃！ スライム に 20 ダメージ（残りHP: 30）」
    console.log(`${this.name}の攻撃！${target.name}に${this.attackPower}ダメージ(残りHP:${target.Hp})`);
  }
}
 
 
// ---------------------------------------------------
// 動作確認（必須ライン）
// ---------------------------------------------------
// TODO: 2体つくって attack を呼んでみましょう
//
const hero = new Character("hero",100,30);
const en1 = new Character("enemy1",200,10);
 
hero.attack(en1);
// ---------------------------------------------------
// コア: Warrior を継承でつくる
// ---------------------------------------------------
// TODO: Character を継承した Warrior クラスをつくる（extends）
// TODO: attack をオーバーライドして、Character とは違う攻撃にする
//       例) ダメージを2倍にする、専用のログを出す など
class Warrior extends Character{
    
  override attack(target: Character): void {
    // TODO: target の hp を this.attackPowerの二倍 の分だけ減らす
    const damage = this.attackPower * 2;
    target.Hp -= damage;
    // TODO: 攻撃の結果を console.log で表示する
    //       例) 「勇者 の攻撃！ スライム に 20 ダメージ（残りHP: 30）」
    console.log(`${this.name}の攻撃！${target.name}に${damage}ダメージ(残りHP:${target.Hp})`);
  }
}
const warrior = new Warrior("worrior",150,30);
warrior.attack(en1);
// ---------------------------------------------------
// 発展（できた人向け）
// ---------------------------------------------------
// TODO: HP が 0 未満にならないように、ゲッター / セッターで管理する
