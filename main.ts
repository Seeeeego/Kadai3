// ---------------------------------------------------
// 必須: Character クラスを完成させる
// ---------------------------------------------------
class Character {
  name: string;
  hp: number;
  attackPower: number;
 
  // コンストラクタ（ここはお手本として埋めてあります）
  constructor(name: string, hp: number, attackPower: number) {
    this.name = name;
    this.hp = hp;
    this.attackPower = attackPower;
  }
 
  // 相手を攻撃するメソッド
  attack(target: Character): void {
    // TODO: target の hp を this.attackPower の分だけ減らす
    target.hp -= this.attackPower;
    // TODO: 攻撃の結果を console.log で表示する
    //       例) 「勇者 の攻撃！ スライム に 20 ダメージ（残りHP: 30）」
    console.log(`${this.name}の攻撃！${target.name}に${this.attackPower}ダメージ(残りHP:${target.hp})`);
  }
}
 
 
// ---------------------------------------------------
// 動作確認（必須ライン）
// ---------------------------------------------------
// TODO: 2体つくって attack を呼んでみましょう
//
const hero = new Character("hero",100,30);
const en1 = new Character("enemy1",50,10);
 
hero.attack(en1);
// ---------------------------------------------------
// コア: Warrior を継承でつくる
// ---------------------------------------------------
// TODO: Character を継承した Warrior クラスをつくる（extends）
// TODO: attack をオーバーライドして、Character とは違う攻撃にする
//       例) ダメージを2倍にする、専用のログを出す など
class Warrior extends Character{
    attack(target: Character): void {
    // TODO: target の hp を this.attackPowerの二倍 の分だけ減らす
    target.hp -= this.attackPower * 2;
    // TODO: 攻撃の結果を console.log で表示する
    //       例) 「勇者 の攻撃！ スライム に 20 ダメージ（残りHP: 30）」
    console.log(`${this.name}の攻撃！${target.name}に${this.attackPower}ダメージ(残りHP:${target.hp})`);
  }
}
const warrior = new Warrior("worrior",150,30);
warrior.attack(en1);
// ---------------------------------------------------
// 発展（できた人向け）
// ---------------------------------------------------
// TODO: HP が 0 未満にならないように、ゲッター / セッターで管理する
// TODO: 別の職業（Mage など）を追加する
// TODO: Character[] に複数体を入れて、forEach などでまとめて攻撃させる
// TODO: どちらかの hp が 0 以下になったらバトル終了、という流れをつくる
