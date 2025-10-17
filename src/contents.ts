import { Func } from "./core/func";
import { MousePointer } from "./core/mousePointer";
import { MyDisplay } from "./core/myDisplay";
import { Util } from "./libs/util";


export class Contents extends MyDisplay {

  protected _id:number;
  protected _line:Array<Line> = [];
  private _texts:Array<string> = [];

  constructor(opt:any) {
    super(opt)

    const text = `▼お客様情報
================================
【　お　　名　　前　】池田 亮 様
【　メールアドレス　】hoge.hoge@hogehoge.com
【　郵　便　番　号　】9999999
【　ご　　住　　所　】富山県ほげ市ほげ町1-2-3　
【　電　話　番　号　】01234567890
【　メールマガジン　】受信する
【　注　　文　　日　】2025/10/17
【　決　済　方　法　】HogeHoge Pay
================================
-
-
-
-
▼お支払い合計
================================
【　合計　】4,323円（税込）
【　10％対象　合計　】4,323円
【　 8％対象　合計　】0円
【　送　料　合　計　】1,210円（税込）
【決　済　手　数　料】0円（税込）
【　総　　合　　計　】5,533円
================================`;

    this._texts = text.trim().split(/\r?\n/).filter(Boolean);

    this._id = opt.id;

    for(let i = 0; i < this._texts.length; i++) {
      const lineEl = document.createElement('div');
      lineEl.classList.add('js-line');
      this.getEl().append(lineEl);
      const line = new Line({
        el:lineEl,
        id:i,
        text:this._texts[i],
      });
      this._line.push(line);
    }
  }


  protected _update(): void {
    super._update();
  }


  protected _resize(): void {
    super._resize();
  }
}



export class Line extends MyDisplay {

  protected _itemId:number;
  private _text:string;
  private _texts:Array<string>;
  private _insertPoint: number = 0;
  

  constructor(opt:any) {
    super(opt)

    this._text = opt.text;

    // 1文字ずつ分解
    this._texts = this._text.trim().split('');
    
    this._itemId = opt.id;
  }


  protected _update(): void {
    super._update();

    const mx = MousePointer.instance.easeNormal.x;
    const my = MousePointer.instance.easeNormal.y;

    this._insertPoint = ~~(Util.map(Math.sin(this._c * 0.1 + this._itemId * 0.5), -1, 1, 0, this._texts.length - 1));
    
    let t = ''
    this._texts.forEach((text, index) => {
      t += text;
      if(index === this._insertPoint) {
        const num = Util.map(my * -1, -1, 1, Func.val(30, 50), 0);
        const ang = mx * 360 + (this._c + this._itemId * 10)

        const barNum = ~~(Util.map(Math.sin(Util.radian(ang)), -1, 1, 0, num))
        for(let i = 0; i < barNum; i++) {
          t += '　'
        }
      }
    });

    this.el.innerHTML = t;

  }
}