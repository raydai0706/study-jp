const mainPageTypeList = {
   learn: { svg: 'book', btnText: '學習', title: `${figureList.learning}學習頁面` },
   chat: { svg: 'chat', btnText: '對話', title: `${figureList.chat}對話頁面` },
   cards: { svg: 'card', btnText: '字卡', title: `${figureList.cards}單字卡頁面` },
   exam: { svg: 'pencil', btnText: '測驗', title: `${svgList.jlpt}模擬測驗` },
   translate: { svg: 'translate', btnText: '翻譯', title: '翻譯頁面' },
};
const learnPageCardList = {
   'hg': {
      section: 'kana', type: 'hg', title: '五十音 - 平假名',
      gridItemList: gridList.rm, additionAction: (grid, index) => {
         if (index == 0) addEl(grid, 'p', 'subtitle', '清音');
         else if (index == 55) addEl(grid, 'p', 'subtitle', '濁音');
         else if (index == 75) addEl(grid, 'p', 'subtitle', '半濁音');
      }, content: (item) => `<div>${item.hg}</div><div class="desc">${item.rm}</div>`
   },
   'ka': {
      section: 'kana', type: 'ka', title: '五十音 - 片假名',
      gridItemList: gridList.rm, additionAction: (grid, index) => {
         if (index == 0) addEl(grid, 'p', 'subtitle', '清音');
         else if (index == 55) addEl(grid, 'p', 'subtitle', '濁音');
         else if (index == 75) addEl(grid, 'p', 'subtitle', '半濁音');
      }, content: (item) => `<div>${item.ka}</div><div class="desc">${item.rm}</div>`
   },
   'number': {
      section: 'word', type: 'number', title: '數字',
      gridItemList: gridList.number, additionAction: (grid, index) => {
         if (index == 0) addEl(grid, 'p', 'subtitle', '音讀(漢音)');
         else if (index == 15) {
            addEl(grid, 'div', 'card block disabled', `<p class="title">數字有2種讀法，訓讀(和語)&音讀(漢音)。</p>(訓讀)就是以日語固有的發音來讀。<br>(音讀)的發音與漢字發音相似。<br>*1-10(訓讀)(音讀)都可以，但11以後的數字一律用(音讀)。`);
            addEl(grid, 'div', 'card block disabled', `數字0通常會唸外來語「ゼロ(zero)」。`);
            addEl(grid, 'div', 'card block disabled', `如果在讀「連續數」(1,2,3,4...)時，單一音的2(に)、4(し)、5(ご)會唸成長音。`);
            addEl(grid, 'div', 'card block disabled', `數字「100」會唸作「百」而非「一百」，因此一百元就是「百円」。<br>一千元就是「千円」。<br>萬、億、兆後才需要加「一」，「一万円」，「一億円」`);
         } else if (index == 25) {
            addEl(grid, 'div', 'card block disabled', `<p style="width:100%;">數字「604」會唸作${getRubyText("六百四", "ろっぴゃく よん")}而非「六百零四」。</p>*日文沒有「零幾」的說法。`);
         }
      },
      content: (item) => `<div>${item.hk}</div><div class="desc">${item.hg || item.ka}</div>`
   },
   'ymd': {
      section: 'word', type: 'ymd', title: '年,月,日',
      gridItemList: gridList.ymd, additionAction: (grid, index) => {
         if (index == 10) addEl(grid, 'div', 'card block disabled', `在「年、月、日」後面加上「間（かん/kan）」，是用來表示一段持續的時間長度（期間），例如「一年間（いちねんかん）」。`);
         else if (index == 25) addEl(grid, 'div', 'card block disabled', `「幾個月」在日文有兩種表現，加「間」或不加，例如「十か月」「十か月間」。<br>*「十か月」正式讀音為「じっかげつ」，不過一般會話多講「じゅっかげつ」。`);
         else if (index == 60) {
            addEl(grid, 'div', 'card block disabled', `1-10日的唸法是訓讀(和音)，11日以後則是音讀(漢音)<br>*要注意14日、24日，以及19日和29日的唸法。<br>*20日是"はつか"而不是"にじゅにち"`);
            addEl(grid, 'div', 'card block disabled', `雖然有「${getRubyText("一日間", "いちにちかん")}」的說法，但很少用，一般都會根據情況，用「${getRubyText("当日", "とうじつ")}」、「${getRubyText("一日", "いちにち")}」或「${getRubyText("一日中", "いちにちじゅう")}」等說法。`);
         }
      },
      content: (item) => `<div>${item.hk}</div><div class="desc">${item.hg || item.ka}</div>`
   },
   'fruit': {
      section: 'word', type: 'fruit', title: '水果',
      gridItemList: gridList.fruit, sentenseList: fruitSentenseList, additionAction: (grid, index) => { },
      content: (item) => `<div>${item.hk}${item.em}</div><div class="desc">${item.hg || item.ka}</div>`
   },
   'color': {
      section: 'word', type: 'color', title: '顏色',
      gridItemList: gridList.color, additionAction: (grid, index) => { },
      content: (item) => `<div>${item.hk.split('/')[0]}${item.em}</div><div class="desc">${item.hg || item.ka}</div>`
   },
   'transport': {
      section: 'word', type: 'transport', title: '交通工具',
      gridItemList: gridList.transport, additionAction: (grid, index) => { },
      content: (item) => `<div>${item.hk.split('/')[0]}${item.em}</div><div class="desc">${item.hg || item.ka}</div>`
   },
   'partOfSpeech': {
      section: 'grammer', type: 'partOfSpeech', title: "詞類 - 共10類", subtitle: "不需要背。需要時才了解一下。",
      gridItemList: [''], additionAction: (grid, index) => {
         if (index == 0) {
            addEl(grid, 'div', 'card block disabled', `
<p class="title">自立語</p>
<p>${getRubyText("體言", "たいげん")}(無活用): 名詞, 副詞, 連體詞, 接續詞, 感動詞</p>
<p>${getRubyText("用言", "ようげん")}(有活用): 動詞, 形容詞, 形容動詞</p>
<p class="title">附屬語</p>
無活用: 助詞<br>
有活用: 助動詞<br>
<br>
<p class="subtitle">解釋</p>
自立語: 可以單獨表達意思的單字。<br>
附屬語: 無法獨立成為文節的單字，需要附在自立語的後面。<br>
無活用: 文法上沒有變化。<br>
有活用: 文法上會有變化。例如: 動詞基本有6種，形容詞基本有5種。
         `);
            const nounBtn = addEl(grid, 'div', 'card block', `<p class="subtitle">名詞:</p>表示人、事情、事物、概念…等等名稱的單字。`);
            nounBtn.addEventListener('click', () => {
               if (!subPageList.noun.gridItemList) createLearnPage('noun', learnPageCardList.noun, subPageList.noun.page);
               showSubPage(mainPageList.learn.page, 'noun', subPageList.noun.page);
            });
            addEl(grid, 'div', 'card block disabled', `<p class="subtitle">副詞:</p>用來修飾用言 (動詞、形容詞和形容動詞) 的單字，表示狀態或程度。`);
            addEl(grid, 'div', 'card block disabled', `<p class="subtitle">連體詞:</p>修飾名詞的單字，連接在名詞的前面，指向名詞或表示性質、狀態。`);
            addEl(grid, 'div', 'card block disabled', `<p class="subtitle">接續詞:</p>承接前後句子或詞語之功用。`);
            addEl(grid, 'div', 'card block disabled', `<p class="subtitle">感動詞:</p>表示感情、回答、呼叫、打招呼等的詞，一般在句子開頭出現。`);
            addEl(grid, 'div', 'card block disabled', `<p class="subtitle">動詞:</p>表示動作、行為、作用、存在等的單字。`);
            addEl(grid, 'div', 'card block disabled', `<p class="subtitle">形容詞&形容動詞:</p>都是用來形容事物的性質、狀態和感情等的單詞。差別只在於語尾變化不同。<br>形容詞: 「い(尾部)形容詞」，形容動詞:「な(尾部)形容詞」`);
            const particleBtn = addEl(grid, 'div', 'card block', `<p class="subtitle">助詞:</p>連接兩種不同的句子或詞語，並建立關係或添增意義。`);
            particleBtn.addEventListener('click', () => {
               if (!subPageList.particle.gridItemList) createLearnPage('particle', learnPageCardList.particle, subPageList.particle.page);
               showSubPage(mainPageList.learn.page, 'particle', subPageList.particle.page);
            });
            const auxiliaryVerbBtn = addEl(grid, 'div', 'card block', `<p class="subtitle">助動詞:</p>主要為動詞接續之功用。`);
            auxiliaryVerbBtn.addEventListener('click', () => {
               if (!subPageList.auxiliaryVerb.gridItemList) createLearnPage('auxiliaryVerb', learnPageCardList.auxiliaryVerb, subPageList.auxiliaryVerb.page);
               showSubPage(mainPageList.learn.page, 'auxiliaryVerb', subPageList.auxiliaryVerb.page);
            });
         }
      }, content: () => ``
   },
   'noun': {
      section: 'grammer', type: 'noun', title: "名詞", subtitle: "不需要背。需要時才了解一下。",
      gridItemList: [''], additionAction: (grid, index) => {
         if (index == 0) {
            addEl(grid, 'div', 'card block disabled', `表示人、事情、事物、概念…等等名稱的單字。`);
            addEl(grid, 'div', 'card block disabled', `<p class="subtitle">名詞分為5種類</p>分別是「普通名詞」、「固有名詞」、「数詞」、「代名詞」和「形式名詞」。`);
            addEl(grid, 'div', 'card block disabled', `<p class="subtitle">普通名詞:</p>表示一般事物、 概念… 等普通東西的名稱。<p class="desc">例如： 車 ( くるま )､ 本 ( ほん )､ 家 ( いえ )､ 猫 ( ねこ )､ 電車 ( でんしゃ )､ 前 ( まえ )､ 意見 ( いけん )､ 平和 ( へいわ )､ 道 ( みち )､ 人 ( ひと )､ 昨日 ( きのう ) …</p>`);
            addEl(grid, 'div', 'card block disabled', `<p class="subtitle">固有名詞:</p>表示人物、 地名、 國家、 建築物、 作品… 等基本上獨一無二的東西。<p class="desc">例如： 香港 ( ホンコン )､ 日本 ( にほん )､ エッフェル塔 ( エッフェルとう ) ､ 清少納言 ( せいしょうなごん )､ 富士山 ( ふじさん ) …</p>`);
            addEl(grid, 'div', 'card block disabled', `<p class="subtitle">数詞:</p>表示東西的數量、順序… 等基本上有數字存在／跟數字有關的名詞。<p class="desc">例如：五 ( ご )､ 3歳 ( さんさい )､ 二番目 ( にばんめ )､ 三月 ( さんがつ )､ 一つ ( ひとつ )､ ひとり､ 何個 ( なんこ )､ いくつ …</p>`);
            addEl(grid, 'div', 'card block disabled', `<p class="subtitle">代名詞:</p>是不直接用名稱來稱呼人/物/方向，而用「你」、「我」、「他」… 等字代替。<p class="desc">例如： わたし､ あなた､ 彼 ( かれ )､ きみ､ どれ､ そこ､ こちら …</p>`);
            addEl(grid, 'div', 'card block disabled', `<p class="subtitle">形式名詞:</p>在句子中沒有具體實質上的意思。只是在形式上／句型上需要而使用的名詞。<p class="desc">例句： 私は絵を描くことが好きです。 (這こと的作用是把畫畫這動詞名詞化)</p>`);
         }
      }, content: () => ``
   },
   'particle': {
      section: 'grammer', type: 'particle', title: "助詞", subtitle: "不需要背。需要時才了解一下。",
      gridItemList: [''], additionAction: (grid, index) => {
         if (index == 0) {
            addEl(grid, 'div', 'card block disabled', `連接兩種不同的句子或詞語，並建立關係或添增意義。`);
            addEl(grid, 'div', 'card block disabled', `<p class="subtitle">助詞分為4種類</p>分別是「格助詞」「接続助詞」「副助詞」和「終助詞」。`);
            addEl(grid, 'div', 'card block disabled', `<p class="subtitle">格助詞:</p>就是同要跟在名詞後， 表示文節關係的助詞。<p class="desc">例如: 「橋を渡る」的「を」， 表示「通過點」。</p>`);
            addEl(grid, 'div', 'card block disabled', `<p class="subtitle">接続助詞:</p>就是跟在用言或助動詞後， 連接前後文節的助詞。<p class="desc">例如: 「ご飯を食べながら話す。」的「ながら」， 表示兩個動作同時進行。</p>`);
            addEl(grid, 'div', 'card block disabled', `<p class="subtitle">副助詞:</p>就是為句子附加各種意思的助詞。<p class="desc">例如: 「私も」的「も」， 表示「同類」。</p>`);
            addEl(grid, 'div', 'card block disabled', `<p class="subtitle">終助詞:</p>就是在句子尾端為句子附加各種意思的助詞。<p class="desc">例如: 問句句尾的「ですか」的「か」， 表示疑問。</p>`);
         }
      }, content: () => ``
   },
   'auxiliaryVerb': {
      section: 'grammer', type: 'auxiliaryVerb', title: "助動詞", subtitle: "不需要背。需要時才了解一下。",
      gridItemList: [''], additionAction: (grid, index) => {
         if (index == 0) {
            addEl(grid, 'div', 'card block disabled', `是為句子添加不同意義的單字， 例如能顯示說話人的判斷/ 感情。<br>在句末出現的情況較多。`);
            addEl(grid, 'div', 'card block disabled', `<p class="subtitle">例子1: ます</p>丁寧體<p class="desc"></p>`);
            addEl(grid, 'div', 'card block disabled', `<p class="subtitle">例子2: だ</p>断定<p class="desc"></p>`);
            addEl(grid, 'div', 'card block disabled', `<p class="subtitle">例子3: です</p>丁寧な断定<p class="desc"></p>`);
            addEl(grid, 'div', 'card block disabled', `<p class="subtitle">例子4: た / だ</p>過去 丨 完了 丨 存続 丨 確認<p class="desc"></p>`);
            addEl(grid, 'div', 'card block disabled', `<p class="subtitle">例子5: ない / ぬ．ん</p>打ち消し ( = 否定 )<p class="desc"></p>`);
            addEl(grid, 'div', 'card block disabled', `<p class="subtitle">例子6: う / よう</p>推量 丨 意志<p class="desc"></p>`);
            addEl(grid, 'div', 'card block disabled', `<p class="subtitle">例子7: まい</p>打ち消しの推量 丨 打ち消しの意志<p class="desc"></p>`);
            addEl(grid, 'div', 'card block disabled', `<p class="subtitle">例子8: たい / たがる</p>希望<p class="desc"></p>`);
            addEl(grid, 'div', 'card block disabled', `<p class="subtitle">例子9: らしい</p>推定<p class="desc"></p>`);
            addEl(grid, 'div', 'card block disabled', `<p class="subtitle">例子10: ようだ / ようです</p>たとえ ( = 比喩 ) 丨 推定 丨 例示<p class="desc"></p>`);
            addEl(grid, 'div', 'card block disabled', `<p class="subtitle">例子11: そうだ / そうです</p>様態 丨 伝聞<p class="desc"></p>`);
            addEl(grid, 'div', 'card block disabled', `<p class="subtitle">例子12: せる / させる</p>使役<p class="desc"></p>`);
            addEl(grid, 'div', 'card block disabled', `<p class="subtitle">例子13: れる / られる</p>受け身 丨 可能 丨 自発 丨 尊敬<p class="desc"></p>`);
         }
      }, content: () => ``
   },
   'grammer1': {
      section: 'grammer', type: 'grammer1', title: "文法1",
      gridItemList: grammer1GridList, additionAction: (grid, index) => { },
      content: (item) => `<div>${item.hg}</div><div class="desc">(${item.hk})</div>`
   },
};
const STORAGE_KEY = "self-jp";
let progressData = { learning: {}, card: {} };
function loadProgress() {
   const saved = localStorage.getItem(STORAGE_KEY);
   if (saved) {
      const config = JSON.parse(saved);
      Object.keys(learnPageCardList).forEach(type => {
         if (config[type]) progressData.learning[type] = config[type];
      })
   }
   saveProgress();
}
function saveProgress() {
   localStorage.setItem(STORAGE_KEY, JSON.stringify(progressData));
}
Object.values(learnPageCardList).forEach((obj) => {
   progressData.learning[obj.type] = { mastery: {}, unlock: 5 };
});
loadProgress();

let currentPageType = undefined;
const container = addEl(document.body, 'div');
container.id = 'container';
const floatNav = addEl(document.body, 'div', 'float-nav');
const nav = addEl(document.body, 'nav');

const mainPageList = {};
Object.entries(mainPageTypeList).forEach(([type, obj]) => {
   const btn = addEl(nav, 'button');
   btn.onclick = () => switchNavPage(type);
   addEl(btn, 'div', 'icon', svgList[obj.svg]);
   addEl(btn, 'div', 'text', obj.btnText);
   const page = addEl(container, 'div', `page main ${type}`);
   addEl(page, 'p', 'title', obj.title);
   if (obj.desc) addEl(page, 'p', 'desc', obj.desc);
   mainPageList[type] = { btn, page };
});
const learnPageSection = {
   'kana': addEl(addEl(mainPageList.learn.page, 'div', 'section'), 'p', 'subtitle', "五十音").parentElement,
   'word': addEl(addEl(mainPageList.learn.page, 'div', 'section'), 'p', 'subtitle', "單詞").parentElement,
   'grammer': addEl(addEl(mainPageList.learn.page, 'div', 'section'), 'p', 'subtitle', "文法").parentElement,
};
function createLearnPage(type, obj, page) {
   container.append(page);
   addEl(page, 'p', 'title', obj.title);
   if (obj.subtitle) addEl(page, 'p', 'desc', obj.subtitle);
   const content = addEl(page, 'div', 'content');
   subPageList[type].gridItemList = generateGridItem(content, obj.section, type, obj.gridItemList, (index) => obj.additionAction(content, index), (item) => obj.content(item));
   if (obj.section == 'kana') {
      const boardBtn = addEl(content, 'button', 'board btn', '切換練字版');
      boardBtn.addEventListener('click', () => { content.classList.toggle('board'); });
   }
}
const subPageList = {};
Object.entries(learnPageCardList).forEach(([type, obj]) => {
   const card = addEl(learnPageSection[obj.section], 'div', 'card');
   addEl(card, 'div', 'title', obj.title);
   const page = addEl(undefined, 'div', `page sub ${type} ${obj.section}`);
   subPageList[type] = { page };
   card.addEventListener('click', () => {
      if (!subPageList[type].gridItemList) createLearnPage(type, obj, page);
      showSubPage(mainPageList.learn.page, type, page);
   });
});

function generateGridItem(parent, section, type, list, action, content) {
   const itemList = [];
   list.forEach((key, index) => {
      action(index);
      if (!key) {
         addEl(parent, 'div', 'grid-item').style.visibility = 'hidden';
         return;
      }
      const item = jpData[section][key];
      const div = addEl(parent, 'div', 'grid-item');
      const isUnlocked = index < (progressData.learning[type]?.unlock ?? 999);
      if (!isUnlocked) div.classList.add('locked');
      const word = getJp(item, type);
      const mastery = progressData.learning[type]?.mastery[word] || 0;
      div.style.backgroundColor = `hsl(0, ${Math.floor(mastery * 0.8)}%, ${Math.floor(95 - mastery * 0.4)}%)`;
      div.dataset.value = word;
      div.innerHTML = content(item);
      if (section == 'kana') addWriteBoard(div, key);
      div.addEventListener('click', () => {
         if (parent.classList.contains('board')) return;
         wordPanel.show(item);
      });
      itemList.push(div);
   });
   return itemList;
}
function updateGridItemMastery(type, itemList) {
   itemList.forEach((div, index) => {
      const mastery = progressData.learning[type].mastery[div.dataset.value] || 0;
      const isUnlocked = index < progressData.learning[type].unlock;
      if (isUnlocked) div.classList.remove('locked');
      div.style.backgroundColor = `hsl(0, ${Math.floor(mastery * 0.8)}%, ${Math.floor(95 - mastery * 0.4)}%)`;
   });
}

const chatPageCardList = {
   'usual': { title: '日常對話', avatar: "normal1" },
   'airport': { title: '機場對話', avatar: "flightAttendant" },
   'hotel': { title: '酒店對話', avatar: "manager" },
   'travel': { title: '旅遊對話', avatar: "local" },
   'store': { title: '便利店對話', avatar: "salesman1" },
   'restaurant': { title: '餐廳對話', avatar: "waiter" },
   'station': { title: '車站對話', avatar: "driver" },
   'shopping': { title: '購物對話', avatar: "salesman2" },
   'friend1': { title: '朋友對話1', avatar: 'normal1' },
}
Object.entries(chatPageCardList).forEach(([type, obj]) => {
   const card = addEl(mainPageList.chat.page, 'div', 'card');
   if (obj.avatar) addEl(card, 'div', 'avatar', avatarList[obj.avatar]);
   const header = addEl(card, 'div', 'header');
   addEl(header, 'div', 'title', obj.title);
   const page = addEl(undefined, 'div', `page sub ${type} st`);
   const createPage = () => {
      container.append(page);
      addEl(page, 'p', 'title', obj.title);
      // addElement(page, 'p', 'desc', '點擊格子即可聽發音');
      const content = addEl(page, 'div', 'content');
      subPageList[type] = { page, content };
      conversationList[type].forEach(obj => {
         const section = addEl(subPageList[type].content, 'div', 'section block');
         let side = obj.side || 0, lastAt = '';
         section.style.backgroundColor = obj.bg ?? conversationBgColorList[Math.floor(Math.random() * conversationBgColorList.length)];
         obj.list.forEach((chat, index) => {
            if (lastAt == chat.at) side = 1 - side;
            if (index % 2 == side) {
               if (chat.at) addEl(section, 'div', 'right avatar').innerHTML = avatarList[chat.at];
               addChatBubble(section, 'right', chat);
            } else {
               addChatBubble(section, 'left', chat);
               if (chat.at) addEl(section, 'div', 'left avatar').innerHTML = avatarList[chat.at];
            }
            lastAt = chat.at ?? '';
         });
      });
   }
   // const gridItemList = generateGridItem(content, type, obj.gridItemList, (index) => obj.additionAction(content, index), (item) => obj.content(item));
   card.addEventListener('click', () => {
      if (!subPageList[type]) createPage();
      showSubPage(mainPageList.chat.page, type, page);
   });
});
const posClassMap = {
   '主語': 'pronoun',
   '名詞': 'noun',
   '動詞': 'verb',
   '形容詞': 'adjective',
   '助詞': 'particle',
   '助動詞': 'particle',
   '副助詞': 'particle',
};
function addChatBubble(parent, type, obj) {
   if (obj.key) obj = jpData.sentense[obj.key];
   const bubble = addEl(parent, 'div', `${type} bubble`);
   addEl(bubble, 'p', 'hk', obj.hk);
   const answer = addEl(bubble, 'div', 'answer');
   const jp = obj.jp ?? obj.wl.map(item => item?.jp ?? item).join('');
   if (obj.wl) addJpText(answer, 'jp', obj.wl);
   else {
      addEl(answer, 'p', 'jp', jp);
      addEl(answer, 'p', 'hg desc', obj.hg ?? obj.wl.map(item => item?.hg ?? jpData.word[item]?.hg).join(' '));
   }
   addEl(answer, 'p', 'rm desc', `(${obj.rm ?? obj.wl.map(item => item?.rm ?? jpData.word[item]?.rm).join(' ')})`);
   const control = addEl(bubble, 'div', 'control');
   addSoundBtn(control, '', () => speakJp(jp));
   if (!obj.wl) return;
   addEl(control, 'div', 'expand', svgList.arrow).addEventListener('click', () => {
      if (quizEl.content) bubble.classList.toggle('active');
      else addQuizContent();
   });
   const quizEl = {};
   function addQuizContent() {
      quizEl.content = addEl(bubble, 'div', 'content quiz');
      quizEl.lvWrapper = addEl(quizEl.content, 'div', 'wrapper');
      quizEl.lvList = [];
      const wordList = [];
      function makeDragLv(idx, title, words) {
         const section = addEl(quizEl.lvWrapper, 'div', 'section');
         addEl(section, 'p', 'title', title);
         const dragManager = new DragManager(section);
         dragManager.wordList = words;
         quizEl.lvList[idx] = { section, dragManager };
      }
      const setupLvTool = [
         () => {
            const section = addEl(undefined, 'div', 'section');
            addEl(section, 'p', 'title', '詞性');
            const resultSentense = addEl(section, 'p', 'jp');
            const table = addTable(section, 'part', [[{ cn: 'word', n: '部份' }, { cn: 'type', n: '詞性' }, { cn: 'hg', n: '發音' }, { cn: 'explain', n: '解釋' }]]);
            let colorSentense = '';
            obj.wl.forEach((item) => {
               if (!item?.ps) item = jpData.word[item];
               if (!item) return;
               const row = table.insertRow();
               const pos = posClassMap[item.ps];
               if (pos) {
                  row.classList.add(pos);
                  colorSentense += `<span class="${pos}">${getRubyText(item.jp, item.hg)}</span>`;
               } else {
                  colorSentense += `<span>${getRubyText(item.jp, item.hg)}</span>`;
               }
               insertCell(row, '', item.jp);
               insertCell(row, '', item.ps);
               insertCell(row, '', item.hg);
               insertCell(row, '', item.hk);
               wordList.push(item.jp);
               row.addEventListener('click', () => speakJp(item.jp));
            });
            resultSentense.innerHTML = colorSentense;
            quizEl.lvList[0] = { section };
         },
         () => makeDragLv(1, "難度1: 重組句子", wordList),
         () => makeDragLv(2, "難度2: 重組句子", jp.split('')),
         () => makeDragLv(3, "難度3: 重組句子", getRandomHiragana(jp.split(''), 2))
      ];
      const changeLv = () => {
         quizEl.lvWrapper.innerHTML = '';
         quizEl.lvWrapper.append(quizEl.lvList[lv].section);
         if (lv > 0) {
            nextBtn.innerText = '提交答案';
            nextBtn.style.backgroundColor = "var(--green2)";
            quizEl.lvList[lv].dragManager.resultText.innerHTML = lv == 3 ? `<span class="desc">提示: 有2個干擾項。</span>` : '';
            quizEl.lvList[lv].dragManager.showQuestion();
         } else { nextBtn.innerText = '開啟測試'; }
      }
      const nextBtn = addEl(quizEl.content, 'button', 'next btn', '開啟測試');
      nextBtn.addEventListener('click', () => {
         if (nextBtn.innerText == '提交答案') {
            const dm = quizEl.lvList[lv].dragManager;
            if (dm.inputArea.innerText.replaceAll('\n', '') == jp) {
               dm.resultText.innerHTML = `<p style="color:#4ade80; font-size:1.2rem; margin-bottom:8px;">✅ 正確！</p>`;
               playSuccessSound();
               nextBtn.innerText = lv < 3 ? '下一關' : '返回查看詞性';
            } else {
               dm.resultText.innerHTML = `<p style="color:#ef4444; font-size:1.2rem; margin-bottom:8px;">❌正確答案：<strong>${jp}</strong></p>`;
               playErrorSound();
               nextBtn.innerText = '再來一次';
            }
            nextBtn.style.backgroundColor = "var(--primary)";
         } else if (nextBtn.innerText == '再來一次') {
            changeLv();
         } else {
            lv = lv < 3 ? lv + 1 : 0;
            if (!quizEl.lvList[lv]) setupLvTool[lv]();
            changeLv();
         }
      });
      bubble.classList.add('active');
      let lv = 0;
      setupLvTool[lv]();
      changeLv();
   }
}
function getRandomHiragana(list, count) {
   const pool = "あいうえおかきくけこさしすせそたちつてとなにぬねのはひふへほまみむめもやゆよらりるれろわをん";
   for (let i = 0; i < count; i++) {
      list.push(pool[Math.floor(Math.random() * pool.length)]);
   }
   return list.sort(() => Math.random() - 0.5);
}

wordList.forEach((list, index) => {
   const card = addEl(mainPageList.cards.page, 'div', 'card');
   addEl(card, 'div', 'title', `單字卡${index + 1}`);
   const percentageChart = addEl(card, 'div', 'percentage');
   percentageChart.innerHTML = renderPieChart(Math.floor(Math.random() * 100));
   const page = addEl(undefined, 'div', `page cards`);
   const createPage = () => {
      container.append(page);
      addEl(page, 'p', 'title', `單字卡${index + 1}`);
      const content = addEl(undefined, 'div', 'content word');
      const title = addEl(content, 'div', 'title', '詞彙表');
      const subtitle = addEl(content, 'div', 'desc', `已隨機選擇<br>已選擇 20 / 20 個單字`);
      const wordSection = addEl(content, 'div', 'section word');
      let checkedCount = 0;
      list.forEach(key => {
         const itemDiv = addEl(wordSection, 'div', `card`);
         itemDiv.dataset.word = key;
         if (checkedCount < 20 && Math.random() > 0.5) {
            itemDiv.classList.add('checked');
            checkedCount++;
         }
         const item = jpData.word[key];
         addEl(itemDiv, 'div', 'word', `${item.jp} (${item.hk})`);
         if (item.ps) addEl(itemDiv, 'div', `pos border ${posToEng[item.ps] || ''}`, item.ps);
         const control = addEl(itemDiv, 'div', 'control');
         const checkbox = addEl(control, 'div', 'checkbox');
         checkbox.addEventListener('click', () => {
            if (checkedCount >= 20 && !itemDiv.classList.contains('checked')) { return showToast("❌只能選擇20個單字"); }
            itemDiv.classList.toggle('checked');
            checkedCount = 0;
            Array.from(wordSection.children).forEach(child => { if (child.classList.contains('checked')) checkedCount++; });
            subtitle.innerText = `已選擇 ${checkedCount} / 20 個單字`;
         });
         const toBottomBtn = addEl(control, 'div', 'down', svgList.toBottom);
         toBottomBtn.addEventListener('click', () => wordSection.append(itemDiv));
         itemDiv.addEventListener('click', (e) => {
            if (control.contains(e.target)) return;
            wordPanel.show(item);
         });
      });
      if (checkedCount < 20) {
         Array.from(wordSection.children).forEach(itemDiv => {
            if (checkedCount >= 20) return;
            if (itemDiv.classList.contains('checked')) return;
            itemDiv.classList.add('checked');
            checkedCount++;
         });
      }
      const startBtn = addEl(content, 'button', 'start btn', '開始');
      startBtn.onclick = () => {
         const wordList = Array.from(wordSection.children).filter(child => child.classList.contains('checked')).map(child => child.dataset.word);
         cardPage.start(wordList);
      };
      subPageList[`cards${index}`] = { page, content };
   }
   card.addEventListener('click', () => {
      if (!subPageList[`cards${index}`]) createPage();
      slidePanel.start(subPageList[`cards${index}`].content);
   });
});

const examPageCardList = {
   'N1vocabulary': { section: "N1", title: '模擬 N1 文字、詞彙、語法、閱讀', list: [] },
   'N1listening': { section: "N1", title: '模擬 N1 聽力', list: [] },
   'N2vocabulary': { section: "N2", title: '模擬 N2 文字、詞彙、語法、閱讀', list: [] },
   'N2listening': { section: "N2", title: '模擬 N2 聽力', list: [] },
   'N3vocabulary': { section: "N3", title: '模擬 N3 文字、詞彙', list: [] },
   'N3grammer': { section: "N3", title: '模擬 N3 語法、閱讀', list: [] },
   'N3listening': { section: "N3", title: '模擬 N3 聽力', list: [] },
   'N4vocabulary': { section: "N4", title: '模擬 N4 文字、詞彙', list: [] },
   'N4grammer': { section: "N4", title: '模擬 N4 語法、閱讀', list: [] },
   'N4listening': { section: "N4", title: '模擬 N4 聽力', list: [] },
   'N5vocabulary': {
      section: "N5", title: '模擬 N5 文字、詞彙', list: [
         { id: "N5vocabulary1", explanation: `<span style="font-weight:bold;font-size: 1.5em;">もんだい１</span> <span>___の ことばは ひらがなで どう かきますか。</span><p style="margin-left: 10px;">１・２・３・４から いちばん いい ものを ひとつ えらんでください。</p>` },
         { id: "N5vocabulary2", explanation: `<span style="font-weight:bold;font-size: 1.5em;">もんだい２</span> <span>___の ことばは どう かきますか。</span><p style="margin-left: 10px;">１・２・３・４からいちばん いい ものを ひとつ えらんで ください。</p>` },
         { id: "N5vocabulary3", explanation: `<span style="font-weight:bold;font-size: 1.5em;">もんだい３</span> <span>(__)に なにが はいりますか。</span><p style="margin-left: 10px;">１・２・３・４からいちばん いい ものを ひとつ えらんで ください。</p>` },
         { id: "N5vocabulary4", explanation: `<span style="font-weight:bold;font-size: 1.5em;">もんだい４</span> <span>___の ぶんと だいたい おなじ いみの ぶんがあります。</span><p style="margin-left: 10px;">１・２・３・４から いちばん いい ものを ひとつえらんで ください。</p>` },
      ]
   },
   'N5grammer': {
      section: "N5", title: '模擬 N5 語法、閱讀', list: [
         { id: "N5grammer1", explanation: `<span style="font-weight:bold;font-size: 1.5em;">もんだい１</span> <span>(__)に 何を 入れますか。</span><p style="margin-left: 10px;">１・２・３・４から いちばん いい ものを 一つ えらんで ください。</p>` },
      ]
   },
   'N5listening': { section: "N5", title: '模擬 N5 聽力', list: [] },
}
const examPageSection = {};
for (let n = 5; n <= 5; n++) { examPageSection[`N${n}`] = addEl(addEl(mainPageList.exam.page, 'div', 'section'), 'p', 'subtitle', `N${n}`).parentElement; }
Object.entries(examPageCardList).forEach(([type, obj]) => {
   if (!examPageSection[obj.section]) return;
   const card = addEl(examPageSection[obj.section], 'div', 'card');
   addEl(card, 'div', 'title', obj.title);
   const page = addEl(undefined, 'div', `page sub exam ${type} st`);
   const createPage = () => {
      container.append(page);
      addEl(page, 'p', 'title', obj.title);
      // addEl(page, 'p', 'desc', "");
      const content = addEl(page, 'div', 'content');
      // const gridItemList = generateGridItem(content, type, obj.gridItemList, (index) => obj.additionAction(content, index), (item) => obj.content(item));
      subPageList[type] = { page, content };
   }
   card.addEventListener('click', () => {
      if (!subPageList[type]) createPage();
      generateExamPage(type, obj);
      showSubPage(mainPageList.exam.page, type, page);
   });
});
let currentExamType = "", currentExamList = [];
function generateExamPage(type, obj = examPageCardList[type]) {
   currentExamType = type;
   subPageList[type].content.innerHTML = "";
   subPageList[type].content.className = "content";
   submitExamAnswerBtn.innerText = "檢查答案";
   submitExamAnswerBtn.style.backgroundColor = "var(--primary)";
   currentExamList.length = 0;
   obj.list.forEach(part => {
      addEl(subPageList[type].content, 'p', 'explanation', part.explanation);
      const randomList = examList[part.id].sort(() => Math.random() - 0.5).slice(-5);
      randomList.forEach((obj, l) => {
         const section = addEl(subPageList[type].content, 'div', 'section');
         const question = addEl(section, 'span', 'question hg');
         if (obj.question.includes("(")) {
            const texts = obj.question.split(/[()]/);
            texts[1] = (texts[1].length == 0) ? "(__)" : `<span style="text-decoration: underline 2px;">${texts[1]}</span>`;
            question.innerHTML = `<span class="index">${l + 1}</span> ${texts[0]}${texts[1]}${texts[2]}`;
         } else { question.innerHTML = `<span class="index">${l + 1}</span> ${obj.question}`; }
         const optionSection = addEl(section, 'div', 'section');
         const optionTextList = Object.keys(obj.option).sort(() => Math.random() - 0.5);
         const optionList = [];
         optionTextList.forEach((text, i) => {
            const className = `option hg${text.length > 6 ? ' st' : ''}`;
            optionList[i] = addEl(optionSection, 'span', className, `${i + 1} ${text}`);
            optionList[i].addEventListener('click', () => {
               optionList.forEach(option => { option.className = className; });
               optionList[i].classList.add('selected');//text == obj.answer ? 'correct' : 'wrong'
            });
         });
         currentExamList.push({ obj, section, optionList });
      });
   });
   window.scrollTo(0, 0);
}
const submitExamAnswerBtn = addEl(undefined, 'button', 'submit-answer btn', "檢查答案");
submitExamAnswerBtn.addEventListener('click', () => {
   if (submitExamAnswerBtn.innerText == '檢查答案') {
      subPageList[currentExamType].content.classList.add('check');
      submitExamAnswerBtn.innerText = "生成新的試題";
      submitExamAnswerBtn.style.backgroundColor = "var(--green2)";
      currentExamList.forEach(quiz => {
         let result = '';
         quiz.optionList.forEach(el => {
            const optionText = el.innerText.substring(2);
            if (el.classList.contains("selected")) {
               if (optionText == quiz.obj.answer) { el.classList.add('correct'); result = 'correct'; }
               else { el.classList.add('wrong'); result = 'wrong'; }
            } else if (optionText == quiz.obj.answer) { el.classList.add('correct'); }
         });
         const explanationSection = addEl(quiz.section, 'div', 'section explanation');
         addEl(explanationSection, 'span', 'subtitle', `解釋： ${(result == 'correct') ? "✅ 答對了！" : (result == 'wrong') ? "❌ 答錯了" : ""}`);
         const question = addEl(explanationSection, 'span', 'question');
         if (quiz.obj.hk.includes("(")) {
            const texts = quiz.obj.hk.split(/[()]/);
            texts[1] = (texts[1].length == 0) ? "(__)" : `<span style="text-decoration: underline 2px;">${texts[1]}</span>`;
            question.innerHTML = `問題翻譯成中文是「${texts[0]}${texts[1]}${texts[2]}」`;
         } else { question.innerHTML = `問題翻譯成中文是「${quiz.obj.hk}」`; }
         const optionSection = addEl(explanationSection, 'div', 'section');
         quiz.optionList.forEach((el, i) => {
            addEl(optionSection, 'span', el.className, `${i + 1} ${quiz.obj.option[el.innerText.substring(2)]}`);
         });
      })
   } else generateExamPage(currentExamType);
});

class WordPanel {
   constructor() {
      this.initUI();
   }
   initUI() {
      this.grayBg = addEl(document.body, 'div', 'page center gray');
      this.grayBg.addEventListener('click', (e) => { if (e.target === this.grayBg) this.closePanel(); });
      this.panel = addEl(this.grayBg, 'div', 'panel word');
      this.panel.addEventListener('click', e => e.stopImmediatePropagation());
      const header = addEl(this.panel, 'div', 'header');
      this.title = addEl(header, 'span', 'title');
      this.hkText = addEl(header, 'span', 'hk');
      this.desc = addEl(header, 'span', 'desc full');
      this.explanation = addEl(this.panel, 'p', 'explanation');
      this.conjugationSection = addEl(this.panel, 'div', 'section block conjugation');
      this.conjugationTBody = addTable(this.conjugationSection, 'conjugation', []);
      this.exampleSection = addEl(this.panel, 'div', 'section block example');
      this.jp = '';
      addSoundBtn(this.panel, '', () => speakJp(this.jp));
   }
   show(item) {
      if (item.wl) {
         this.title.className = "title text st";
         this.title.innerHTML = getRubySentense(item);
      } else {
         this.title.className = "title text";
         this.title.innerText = item.jp || item.hg || item.ka;
      }
      this.desc.innerHTML = `(${item.wl ? item.wl.map(w => jpData.word[w].rm).join(' ') : item.rm})`;
      this.hkText.innerText = item.hk ? `(${item.hk})` : '';
      this.explanation.innerText = item.explanation || '';
      if (item.conjugation?.length > 0) {
         this.conjugationSection.innerHTML = '';
         this.conjugationSection.style.display = 'flex';
      } else {
         this.conjugationSection.style.display = "none";
      }
      this.conjugationSection.style.display = "none";//hidden for now
      if (item.ex && item.ex.length > 0) {
         this.exampleSection.innerHTML = '';
         this.exampleSection.style.display = 'flex';
         const wordList = (item.jp || item.hg || item.ka)?.split("(")[0]?.split(/[/〜]/).filter(w => w.length > 0).reverse() ?? [];
         item.ex.forEach(ex => {
            const w = jpData.word[ex] ?? ex;
            const d = addEl(this.exampleSection, 'div', 'word');
            let word = w.jp || w.hg;
            for (let w of wordList) word = word.replaceAll(w.trim(), `<span style="color: red;font-weight:bold;">${w.trim()}</span>`);
            d.innerHTML = `<p class="hk full">${w.hk}</p>${word}${w.rm ? ` <span class="desc full">(${w.rm})</span>` : ''}`;
            d.addEventListener('click', () => speakJp(w.jp || w.hg));
         });
      } else {
         this.exampleSection.style.display = "none";
      }
      this.showPanel();
      const jp = item.jp || item.hg || item.ka || item.wl?.join('');
      this.jp = jp;
      speakJp(jp);
   }
   showPanel() {
      this.grayBg.style.display = 'flex';
      requestAnimationFrame(() => {
         this.grayBg.classList.add('active');
      });
   }
   closePanel() {
      this.grayBg.classList.remove('active');
      const handler = () => {
         this.grayBg.style.display = 'none';
         this.grayBg.removeEventListener('transitionend', handler);
      };
      this.grayBg.addEventListener('transitionend', handler);
   }
}

class SlidePanel {
   constructor() {
      this.initUI();
   }
   initUI() {
      this.panel = addEl(undefined, 'div', 'panel slide');
      this.panel.addEventListener('click', e => e.stopImmediatePropagation());
      attachSlideEvent(this.panel);
   }
   start(content) {
      this.panel.innerHTML = '';
      this.panel.appendChild(content);
      showPanel(this.panel);
   }
}

class CardPage {
   constructor() {
      this.initUI();
   }
   initUI() {
      this.panel = addEl(undefined, 'div', 'panel cards');
      this.surface = addEl(this.panel, 'div', 'surface cards center');
      // attachSwipeListeners(this.card, () => this.nextCard());
      attachSwipeEvent(this.panel, () => this.callMiniQuiz());
      this.indexText = addEl(this.surface, 'div', 'index');
      this.hkText = addEl(this.surface, 'span', 'hk');
      // const jpWrapper = addEl(this.surface, 'div', 'jp center');
      // this.jpText = addStrokeText(jpWrapper, '', [
      //    { fill: "var(--red1)", stroke: "var(--red1)", strokeWidth: 25 },
      //    { fill: "var(--red1)", stroke: "white", strokeWidth: 12 },
      //    { fill: "var(--red1)", stroke: null, strokeWidth: 0 }
      // ]);
      this.jpText = addEl(this.surface, 'span', 'jp');
      this.rmText = addEl(this.surface, 'span', 'rm');
      const controlSection = addEl(this.surface, 'div', 'control separate');
      const exampleBtn = addEl(controlSection, 'div', 'example', '例句');
      exampleBtn.addEventListener('click', () => this.panel.classList.toggle('active'));
      const soundBtn = addEl(controlSection, 'div', 'sound');
      soundBtn.innerHTML = `發音${svgList.volume}`;
      soundBtn.addEventListener('click', () => speakJp(this.currentCard.jp));
      this.exampleSection = addEl(this.panel, 'div', 'example section');
      this.exampleTitle = addEl(this.exampleSection, 'p', 'subtitle', '例句');
      this.exampleContent = addEl(this.exampleSection, 'div', 'content');
      const feedbackSection = addEl(this.panel, 'div', 'feedback');
      addBtn(feedbackSection, 'btn hard wrong', `${svgList.sad}頻繁出現`, () => this.reinsertCard(Math.min(this.wordList.length, Math.floor(Math.random() * 5))));
      addBtn(feedbackSection, 'btn later neutral', `${svgList.neutral}最後覆習`, () => this.reinsertCard(this.wordList.length));
      addBtn(feedbackSection, 'btn well correct', `${svgList.smile}已經記住`, () => this.callMiniQuiz());
   }
   callMiniQuiz() {
      const questions = [this.currentCard];
      if (this.learned.length > 4) {
         let newCard = this.learned[Math.floor(Math.random() * this.learned.length)];
         while (newCard.jp == this.currentCard.jp) { newCard = this.learned[Math.floor(Math.random() * this.learned.length)]; }
         questions.unshift(newCard);
      }
      miniQuiz.start(questions, this.learned.length < 4 ? [this.wordList[0], this.wordList[1], this.wordList[2], this.wordList[3]] : this.learned, () => {
         showPanel(this.panel);
         this.nextCard();
      });
   }
   start(wordList) {
      this.wordList = wordList.sort(() => Math.random() - 0.5).map(key => jpData.word[key]).filter(key => key);
      this.learned = [];
      this.index = -1;
      this.nextCard();
      showPanel(this.panel);
   }
   renderCard() {
      this.panel.style.transition = 'none';
      this.panel.style.transform = 'translateX(0) rotate(0deg)';
      this.panel.style.opacity = '1';
   }
   nextCard() {
      this.renderCard();
      const newCard = this.wordList[++this.index];
      this.currentCard = newCard;
      this.indexText.innerText = `${this.index + 1}/${this.wordList.length}`;
      this.hkText.innerText = newCard.hk;
      this.jpText.innerHTML = (newCard.jp == newCard.hg) ? newCard.jp : getRubyText(newCard.jp, newCard.hg);
      // this.jpText.forEach(el => el.textContent = newCard.jp);
      // this.hgText.innerText = newCard.hg;
      this.rmText.innerText = `(${newCard.rm})`;
      this.learned.push(newCard);
      this.exampleContent.innerHTML = '';
      speakJp(newCard.jp);
   }
   reinsertCard(index) {
      this.learned.pop();
      const word = this.wordList.splice(this.index, 1)[0];
      this.wordList.splice(index, 0, word);
      this.index -= 1;
      this.nextCard();
   }
}

class MiniQuiz {
   constructor() {
      this.initUI();
   }
   initUI() {
      this.btn = addEl(undefined, 'button', 'mini-quiz btn', '讀音測試');
      this.btn.addEventListener('click', () => { this.start(); });
      this.panel = addEl(undefined, 'div', 'panel');
      this.panel.addEventListener('click', e => e.stopImmediatePropagation());
      this.progress = addProgressBar(this.panel);
      this.questionSection = addEl(this.panel, 'div', 'question section');
      this.questionSound = addSoundBtn(this.questionSection, '', () => speakJp(this.data.questionItem?.hg || this.data.questionItem?.ka));
      this.optionSection = addEl(this.panel, 'div', 'section');
      this.optionEl = [];
      for (let i = 0; i < 4; i++) {
         this.optionEl[i] = { body: addEl(this.optionSection, 'button', 'option') };
         this.optionEl[i].text = addEl(this.optionEl[i].body, 'div', 'text center');
         this.optionEl[i].meaning = addEl(this.optionEl[i].body, 'div', 'meaning');
         this.optionEl[i].body.addEventListener('click', () => {
            if (this.optionEl[i].body.classList.contains('disabled')) speakJp(this.optionEl[i].text.innerText);
            else this.selectOption(this.optionEl[i]);
         });
      }
      this.resultText = addEl(this.panel, 'div', 'result');
      this.nextBtn = addEl(this.panel, 'button', 'next-btn btn', '下一題');
      this.nextBtn.addEventListener('click', () => {
         if (this.nextBtn.innerText == '再來一次') {
            this.data.index--;
            this.nextQuestion();
         } else if (this.nextBtn.innerText == '提交答案') {
            this.checkAnswer();
         } else {
            this.nextQuestion();
         }
      });
      this.data = { questions: [], index: 0, type: 0, questionItem: null, score: 0 };
   }

   start(questions, list, nextAction) {
      if (questions) {
         this.data.questions = questions;
         this.unlockedItems = list;
         this.updateMastery = false;
         this.fixedQuestionType = 4;
         this.nextAction = nextAction;
         this.repeatIfWrong = true;
      } else { this.data.questions = this.getQuestions(); }
      this.data.index = 0;
      this.data.score = 0;
      showPanel(this.panel);
      this.showQuestion();
   }
   getQuestions() {
      const gridList = learnPageCardList[currentPageType].gridItemList;
      const section = learnPageCardList[currentPageType].section;
      this.unlockedItems = gridList.slice(0, progressData.learning[currentPageType].unlock)
         .filter(item => item && (progressData.learning[currentPageType].mastery[item] || 0) < 100)
         .map(rm => jpData[section][rm]);
      this.updateMastery = true;
      this.fixedQuestionType = undefined;
      this.repeatIfWrong = false;
      return this.shuffle(currentPageType, this.unlockedItems, 5);
   }
   shuffle(type, array, amount) {
      const weighted = [...array].map(item => {
         if (!item[type]) return { item, weight: 1 };
         const mastery = progressData.learning[type].mastery[item[type]] || 0;
         return { item, weight: mastery >= 100 ? 1 : (Math.pow(120 - mastery, 2.5) + Math.random() * 20) };
      });
      const result = [];
      while (weighted.length > 0 && (!amount || result.length < amount)) {
         const totalWeight = weighted.reduce((sum, w) => sum + w.weight, 0);
         let random = Math.random() * totalWeight;
         for (let i = 0; i < weighted.length; i++) {
            random -= weighted[i].weight;
            if (random <= 0) {
               result.push(weighted[i].item);
               weighted.splice(i, 1);
               break;
            }
         }
      }
      return result;
   }
   setQuestionAnswer(question, answer) {
      this.questionSection.innerHTML = question;
      if (question == '') this.questionSection.append(this.questionSound);
      this.answer = answer;
   }
   showQuestion() {
      container.classList.add('grid-transparent');
      this.data.questionItem = this.data.questions[this.data.index];
      this.questionType = this.fixedQuestionType ?? Math.floor(Math.random() * ((currentPageType == 'hg' || currentPageType == 'ka') ? 4 : 6));
      const jp = getJp(this.data.questionItem, currentPageType);
      if (this.questionType == 0) this.setQuestionAnswer(jp, jp);
      else if (this.questionType == 1) this.setQuestionAnswer(this.data.questionItem.rm, jp);
      else if (this.questionType == 2) this.setQuestionAnswer(jp, this.data.questionItem.rm);
      else if (this.questionType == 3) this.setQuestionAnswer('', jp);
      else if (this.questionType == 4) this.setQuestionAnswer(this.data.questionItem.hk, jp);
      else if (this.questionType == 5) this.setQuestionAnswer('', this.data.questionItem.hk);
      this.progress.text.textContent = `(${this.data.index + 1}/${this.data.questions.length})`;
      this.progress.bar.style.width = `${((this.data.index) / this.data.questions.length) * 100}%`;
      this.resultText.innerHTML = '';
      this.nextBtn.style.visibility = "visible";
      this.nextBtn.disabled = true;
      this.nextBtn.innerText = '提交答案';
      this.options = [this.data.questionItem];
      while (this.options.length < 4) {
         const randItem = this.unlockedItems[Math.floor(Math.random() * this.unlockedItems.length)];
         if (!this.options.includes(randItem)) this.options.push(randItem);
      }
      this.options = this.shuffle(currentPageType, this.options);
      this.optionSection.style.display = 'flex';
      this.options.forEach((item, i) => {
         this.optionEl[i].text.dataset.value = this.questionType == 0 ? (item.jp || item.hg) : '';
         const jp = getJp(item, currentPageType);
         if (this.questionType == 0) {
            this.optionEl[i].text.innerHTML = '';
            addSoundBtn(this.optionEl[i].text, '', () => speakJp(jp));
            this.optionEl[i].body.className = "option";
         } else if (this.questionType == 1) {
            this.optionEl[i].text.innerHTML = jp;
            this.optionEl[i].body.className = "option jp";
         } else if (this.questionType == 2) {
            this.optionEl[i].text.innerHTML = item.rm;
            this.optionEl[i].body.className = "option rm";
         } else if (this.questionType == 3) {
            this.optionEl[i].text.innerHTML = jp;
            this.optionEl[i].body.className = "option jp";
         } else if (this.questionType == 4) {
            this.optionEl[i].text.innerHTML = jp;
            this.optionEl[i].body.className = "option jp";
         } else if (this.questionType == 5) {
            this.optionEl[i].text.innerHTML = item.hk;
            this.optionEl[i].body.className = "option hk";
         }
         this.optionEl[i].meaning.innerHTML = '';
      });
      if (this.questionType == 3 || this.questionType == 5) speakJp(jp);
   }
   selectOption(option) {
      this.optionEl.forEach(option => option.body.classList.remove('selected'));
      option.body.classList.add('selected');
      this.selectedOption = option;
      this.nextBtn.disabled = false;
   }
   checkAnswer() {
      this.progress.bar.style.width = `${((this.data.index + 1) / this.data.questions.length) * 100}%`;
      this.optionEl.forEach((option, i) => {
         const jp = getJp(this.options[i], currentPageType);
         if (this.questionType == 0) option.meaning.innerHTML = jp;
         else if (this.questionType == 1) option.meaning.innerHTML = this.options[i].rm;
         else if (this.questionType == 2) option.meaning.innerHTML = jp;
         else if (this.questionType == 3) { option.meaning.innerHTML = ''; addSoundBtn(option.meaning, '', () => speakJp(jp)); }
         else if (this.questionType == 4) option.meaning.innerHTML = this.options[i].hk;
         else if (this.questionType == 5) { option.meaning.innerHTML = ''; addSoundBtn(option.meaning, '', () => speakJp(jp)); }
         option.body.classList.add('disabled', 'show');
      });
      const btnText = this.getOptionText(this.selectedOption);
      if (this.answer === btnText) {
         this.data.score++;
         this.selectedOption.body.classList.add('correct');
         this.resultText.innerHTML = `<span style="color:#28a745">✓ 正確！</span>`;
         if (this.updateMastery) this.updateMasteryScore(this.answer, +30);
         playSuccessSound();
      } else {
         this.selectedOption.body.classList.add('wrong');
         this.optionEl.forEach(btn => {
            const btnText = this.getOptionText(btn);
            if (this.answer === btnText) btn.body.classList.add('correct');
            if (this.updateMastery) this.updateMasteryScore(btnText, -20);
         });
         this.resultText.innerHTML = `<span style="color:#dc3545">✕ 正確是：${this.answer}</span>`;
         playErrorSound();
      }
      saveProgress();
      if (this.updateMastery) updateGridItemMastery(currentPageType, subPageList[currentPageType].gridItemList);
      this.nextBtn.innerText = (this.answer === btnText || !this.repeatIfWrong) ? '下一題' : '再來一次';
      this.nextBtn.style.backgroundColor = "var(--green2)";
   }
   getOptionText(option) {
      return option.text.textContent || option.text.dataset.value;
   }
   updateMasteryScore(key, delta) {
      const jpKey = jpData.word[key]?.jp ?? key;
      const current = progressData.learning[currentPageType].mastery[jpKey] || 0;
      progressData.learning[currentPageType].mastery[jpKey] = Math.max(0, Math.min(100, current + delta));
   }
   checkMastery() {
      if (!this.updateMastery) return;
      const currentUnlocked = progressData.learning[currentPageType].unlock;
      if (currentUnlocked >= 46) return;
      const section = learnPageCardList[currentPageType].section;
      const gridList = learnPageCardList[currentPageType].gridItemList;
      const rowEnd = Math.min(currentUnlocked, gridList.length);
      let totalMastery = 0, count = 0;
      for (let i = 0; i < rowEnd; i++) {
         const key = gridList[i];
         if (key == '') continue;
         const item = jpData[section][key];
         if (item.hg) {
            totalMastery += (progressData.learning[currentPageType].mastery[item.hg] || 0);
            count++;
         }
      }
      const average = count > 0 ? totalMastery / count : 0;
      if (average >= 60) {
         const newUnlocked = Math.min(46, currentUnlocked + 5);
         progressData.learning[currentPageType].unlock = newUnlocked;
         saveProgress();
         if (this.updateMastery) updateGridItemMastery(currentPageType, subPageList[currentPageType].gridItemList);
         showToast(`🎉 恭喜！目前平均熟悉度已達 ${average.toFixed(0)}%<br>自動解鎖下一行<br>目前開放：${newUnlocked} 個`, 4500);
      }
   }
   nextQuestion() {
      this.data.index++;
      if (this.data.index >= this.data.questions.length) {
         this.finishQuiz();
         return;
      }
      this.showQuestion();
   }
   finishQuiz() {
      if (this.data.questions.length <= 2) {
         this.nextAction();
         return;
      }
      const isPerfect = this.data.score === 5;
      this.progress.bar.style.width = `100%`;
      this.progress.text.textContent = `(完成)`;
      this.questionSection.innerHTML = `測驗結束<br><span style="font-size:0.7em;">${this.data.score} / 5</span>`;
      this.optionSection.style.display = 'none';
      this.resultText.innerHTML = `${isPerfect
         ? `<span style="color:#28a745; font-size:1.4rem;">🎉 滿分！你太棒了！</span>`
         : `<span style="color:#666;">還差一點，下次加油！</span>`}<br><span style="font-size: 0.8em; color: darkgray;">(平均熟悉度達60%解鎖下一行)</span>`;
      this.checkMastery();
      showCelebration();
      this.nextBtn.style.visibility = "hidden";
   }
}

class DragManager {
   constructor(parent) {
      this.parent = parent
      this.initUI();
   }
   initUI() {
      this.inputArea = addEl(this.parent, 'div', 'input-area');
      this.wordBank = addEl(this.parent, 'div', 'word-bank');
      this.resultText = addEl(this.parent, 'div', 'result');
      this.itemList = [];
      this.wordList = [];
   }
   showQuestion(wordList) {
      if (wordList) this.wordList = wordList;
      this.itemList.length = 0;
      this.inputArea.innerHTML = '';
      this.wordBank.innerHTML = '';
      const shuffled = [...this.wordList].sort(() => Math.random() - 0.5);
      shuffled.forEach(token => this.makeDraggable(addEl(this.wordBank, 'div', 'word-tile', token)));
      this.makeDropZone(this.inputArea);
      this.makeDropZone(this.wordBank);
   }
   makeDraggable(el) {
      this.itemList.push(el);
      el.draggable = true;
      el.addEventListener('dragstart', (e) => {
         this.currentDraggedElement = el;
         el.classList.add('dragging');
         e.dataTransfer.effectAllowed = 'move';
      });
      el.addEventListener('dragend', () => {
         el.classList.remove('dragging');
         this.currentDraggedElement = null;
         this.itemList.forEach(item => {
            item.classList.remove('over');
         });
      });
      el.addEventListener('click', () => {
         if (el.parentNode === this.wordBank) {
            this.inputArea.appendChild(el);
         } else if (el.parentNode === this.inputArea) {
            this.wordBank.appendChild(el);
         }
      });
   }
   makeDropZone(area) {
      area.addEventListener('dragover', (e) => {
         e.preventDefault();
         e.dataTransfer.dropEffect = 'move';
         const afterElement = this.getDragAfterElement(area, e.clientY);
         this.itemList.forEach(item => item.classList.remove('over'));
         if (afterElement == null) {
            area.appendChild(this.currentDraggedElement);
         } else {
            area.insertBefore(this.currentDraggedElement, afterElement);
         }
      });
      area.addEventListener('dragleave', () => {
         this.itemList.forEach(item => item.classList.remove('over'));
      });
      area.addEventListener('drop', (e) => {
         e.preventDefault();
         this.itemList.forEach(item => item.classList.remove('over'));
      });
   }
   getDragAfterElement(container, y) {
      const draggableElements = [...container.querySelectorAll('.word-tile:not(.dragging)')];
      return draggableElements.reduce((closest, child) => {
         const box = child.getBoundingClientRect();
         const offset = y - box.top - box.height / 2;
         if (offset < 0 && offset > closest.offset) {
            return { offset: offset, element: child };
         } else {
            return closest;
         }
      }, { offset: Number.NEGATIVE_INFINITY }).element;
   }
}
class DragQuiz {
   constructor() {
      this.initUI();
   }
   initUI() {
      this.btn = addEl(undefined, 'button', 'mini-quiz btn', '組句測試');
      this.btn.addEventListener('click', () => { this.start(); });
      this.panel = addEl(undefined, 'div', 'panel');
      this.panel.addEventListener('click', e => e.stopImmediatePropagation());
      this.progress = addProgressBar(this.panel);
      this.questionSection = addEl(this.panel, 'div', 'question section');
      this.questionSound = addSoundBtn(this.questionSection, '', () => speakJp(this.data.jp));
      this.dragManager = new DragManager(this.panel);
      this.nextBtn = addEl(this.panel, 'button', 'next-btn btn', '提交');
      this.nextBtn.addEventListener('click', () => {
         if (this.nextBtn.innerText == '提交') {
            this.checkAnswer();
         } else {
            this.nextQuestion();
         }
      });
      this.data = { jp: '', index: 0, score: 0, sortableInput: null, sortableBank: null };
      this.currentDraggedElement = null;
   }
   start() {
      this.data.index = 0;
      this.data.score = 0;
      this.dragManager.inputArea.style.display = "";
      this.dragManager.wordBank.style.display = "";
      this.showQuestion();
   }
   showQuestion() {
      const q = learnPageCardList[currentPageType].sentenseList[this.data.index];
      this.progress.text.textContent = `(${this.data.index + 1}/5)`;
      this.dragManager.showQuestion(q.tk);

      this.data.jp = q.jp;
      this.questionSection.innerHTML = '';
      this.questionSection.append(this.questionSound);
      this.dragManager.resultText.innerHTML = '';
      this.nextBtn.style.visibility = "visible";
      this.nextBtn.innerText = "提交";
      this.nextBtn.style.backgroundColor = "#4aa550";
      showPanel(this.panel);
      speakJp(this.data.jp);
   }
   makeDraggable(el) {
      el.draggable = true;
      el.addEventListener('dragstart', (e) => {
         this.currentDraggedElement = el;
         el.classList.add('dragging');
         e.dataTransfer.effectAllowed = 'move';
      });
      el.addEventListener('dragend', () => {
         el.classList.remove('dragging');
         this.currentDraggedElement = null;
         document.querySelectorAll('.word-tile').forEach(item => {
            item.classList.remove('over');
         });
      });
      el.addEventListener('click', () => {
         if (el.parentNode === this.wordBank) {
            this.inputArea.appendChild(el);
         } else if (el.parentNode === this.inputArea) {
            this.wordBank.appendChild(el);
         }
      });
   }
   makeDropZone(area) {
      area.addEventListener('dragover', (e) => {
         e.preventDefault();
         e.dataTransfer.dropEffect = 'move';
         const afterElement = this.getDragAfterElement(area, e.clientY);
         document.querySelectorAll('.word-tile').forEach(item => item.classList.remove('over'));
         if (afterElement == null) {
            area.appendChild(this.currentDraggedElement);
         } else {
            area.insertBefore(this.currentDraggedElement, afterElement);
         }
      });
      area.addEventListener('dragleave', () => {
         document.querySelectorAll('.word-tile').forEach(item => item.classList.remove('over'));
      });
      area.addEventListener('drop', (e) => {
         e.preventDefault();
         document.querySelectorAll('.word-tile').forEach(item => item.classList.remove('over'));
      });
   }
   getDragAfterElement(container, y) {
      const draggableElements = [...container.querySelectorAll('.word-tile:not(.dragging)')];
      return draggableElements.reduce((closest, child) => {
         const box = child.getBoundingClientRect();
         const offset = y - box.top - box.height / 2;
         if (offset < 0 && offset > closest.offset) {
            return { offset: offset, element: child };
         } else {
            return closest;
         }
      }, { offset: Number.NEGATIVE_INFINITY }).element;
   }
   checkAnswer() {
      this.progress.bar.style.width = `${((this.data.index + 1) / 5) * 100}%`;
      const tiles = Array.from(this.dragManager.inputArea.children);
      const q = learnPageCardList[currentPageType].sentenseList[this.data.index];
      if (tiles.length !== q.tk.length) {
         showToast('⚠️ 請把所有單字都拖到上方輸入區再提交！', 4500);
         return;
      }
      const userAnswer = tiles.map(tile => tile.textContent).join('');
      const correctAnswer = q.tk.join('');
      if (userAnswer === correctAnswer) {
         this.data.score++;
         this.dragManager.resultText.innerHTML = `
                     <p style="color:#4ade80; font-size:1.2rem; margin-bottom:8px;">✅ 正確！</p>
                     <p style="color:#64748b; font-size:1.2rem;">意思：${q.hk}</p>
                  `;
         playSuccessSound();
      } else {
         this.dragManager.resultText.innerHTML = `
                     <p style="color:#ef4444; font-size:1.2rem; margin-bottom:8px;">❌正確答案：<strong>${correctAnswer}</strong></p>
                     <p style="color:#64748b; font-size:1.2rem;">意思：${q.hk}</p>
                  `;
         playErrorSound();
      }
      this.nextBtn.innerText = "下一題";
      this.nextBtn.style.backgroundColor = "";
   }
   nextQuestion() {
      this.data.index++;
      if (this.data.index >= 5) {
         const isPerfect = this.data.score === 5;
         this.progress.bar.style.width = `100%`;
         this.progress.text.textContent = `(完成)`;
         this.questionSection.innerHTML = `測驗結束<br><span style="font-size:0.7em;">${this.data.score} / 5</span>`;
         this.dragManager.inputArea.style.display = "none";
         this.dragManager.wordBank.style.display = "none";
         this.dragManager.resultText.innerHTML = `${isPerfect
            ? `<span style="color:#28a745; font-size:1.4rem;">🎉 滿分！你太棒了！</span>`
            : `<span style="color:#666;">還差一點，下次加油！</span>`}`;
         this.nextBtn.style.visibility = "hidden";
         showCelebration();
         return;
      }
      this.showQuestion();
   }
}
const grayBg = addEl(document.body, 'div', 'page center gray');
grayBg.addEventListener('click', (e) => { if (e.target === grayBg) closePanel(); });
const wordPanel = new WordPanel();
const slidePanel = new SlidePanel();
const cardPage = new CardPage();
const miniQuiz = new MiniQuiz();
const dragQuiz = new DragQuiz();

const translateContent = addEl(mainPageList.translate.page, 'div', 'content');
const translateObj = { source: { title: "輸入文字", subtitle: "自動偵測" }, result: { title: "翻譯結果", subtitle: "日文/英文" } };
Object.entries(translateObj).forEach(([type, obj]) => {
   const section = addEl(translateContent, 'div', 'translate section block');
   const header = addEl(section, 'div', 'header');
   addEl(header, 'span', 'title', obj.title);
   translateObj[type].subtitle = addEl(header, 'span', 'desc block', obj.subtitle);
   translateObj[type].textarea = addEl(section, 'textarea', type);
   translateObj[type].textarea.id = `translate${type}input`;
   if (type == "result") {
      translateObj[type].soundBtn = addEl(section, 'p', 'sound', '▶️');
      translateObj[type].soundBtn.style.display = "none";
      translateObj[type].soundBtn.addEventListener('click', () => speakJp(translateObj.result.textarea.value));
   }
});
translateObj.source.subtitle.style.color = "green";
translateObj.source.textarea.placeHolder = "在此輸入日文/英文/中文...";
translateObj.source.textarea.addEventListener('input', () => {
   const text = translateObj.source.textarea.value.trim();
   if (text.length === 0) {
      clearTimeout(window.translateTimeout);
      translateObj.result.textarea.value = '';
      translateObj.result.soundBtn.style.display = "none";
      translateObj.source.subtitle.textContent = '自動偵測';
      return;
   }
   if (text.length > 3) {
      clearTimeout(window.translateTimeout);
      window.translateTimeout = setTimeout(async () => await detectAndTranslate(translateObj.source.textarea.value), 600);
   }
});
translateObj.result.textarea.disabled = true;

async function detectAndTranslate(text) {
   if (!text.trim()) return;
   try {
      const detector = await LanguageDetector.create();
      const results = await detector.detect(text);
      const top = results[0];
      currentDetected = top.detectedLanguage;
      const confidence = (top.confidence * 100).toFixed(0);
      translateObj.source.subtitle.textContent = `自動偵測: ${currentDetected.toUpperCase()} (${confidence}%)`;
      currentTarget = currentDetected === 'ja' ? 'en' : 'ja';
      translateObj.result.subtitle.textContent = currentTarget.toUpperCase();
      const translator = await Translator.create({
         sourceLanguage: currentDetected,
         targetLanguage: currentTarget
      });
      const result = await translator.translate(text);
      translateObj.result.textarea.value = result || '（⚠️ no result）';
      if (result) translateObj.result.soundBtn.style.display = "block";
   } catch (err) {
      console.error(err);
      translateObj.result.textarea.value = '翻譯失敗，請確認 Chrome 版本。';
      translateObj.result.soundBtn.style.display = "none";
   }
}
async function translate(text) {
   try {
      const translator = await Translator.create({ sourceLanguage: 'ja', targetLanguage: 'en' });
      return await translator.translate(text);
   } catch (err) {
      console.error(err);
   }
}

function checkTranslateSupport() {
   if (!('Translator' in window) || !('LanguageDetector' in window)) {
      translateObj.source.textarea.disabled = true;
      translateObj.source.textarea.value = `⚠️ 瀏覽器不支援 翻譯API功能`;
      translateObj.source.textarea.style.textAlign = "center";
      translateObj.source.textarea.style.paddingTop = "85px";
   }
}

let lastPage = undefined;
function switchNavPage(page) {
   floatNav.innerHTML = '';
   document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
   document.querySelectorAll('nav button').forEach(b => b.classList.remove('active'));
   mainPageList[page].page.classList.add('active');
   mainPageList[page].btn.classList.add('active');
   window.scrollTo(0, 0);
}
function switchPage(page) {
   floatNav.innerHTML = '';
   document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
   page.classList.add('active');
   window.scrollTo(0, 0);
}
function showSubPage(mainPage, type, page) {
   currentPageType = type;
   lastPage = mainPage;
   switchPage(page);
   if (learnPageCardList[type]?.section == 'kana' || learnPageCardList[type]?.section == 'word') floatNav.append(miniQuiz.btn);
   if (learnPageCardList[type]?.sentenseList) floatNav.append(dragQuiz.btn);
   if (examPageCardList[type]) floatNav.append(submitExamAnswerBtn);
}
function showPanel(panel, isClear = true) {
   if (isClear) grayBg.innerHTML = '';
   grayBg.append(panel);
   grayBg.style.display = 'flex';
   requestAnimationFrame(() => {
      grayBg.classList.add('active');
   });
}
function closePanel() {
   grayBg.classList.remove('active');
   grayBg.addEventListener('transitionend', function handler() {
      grayBg.style.display = 'none';
      grayBg.removeEventListener('transitionend', handler);
   });
   container.classList.remove('grid-transparent');
   confettiList.length = 0;
   celebration.style.display = 'none';
}

const toast = addEl(document.body, 'div');
toast.id = 'toast';
const toastMessage = addEl(toast, 'div');
function showToast(message, duration = 3000) {
   toastMessage.innerHTML = message;
   toast.classList.add('show');
   setTimeout(() => {
      toast.classList.remove('show');
   }, duration);
}

function attachSlideEvent(panel) {
   let startY = 0;
   let currentY = 0;
   let dragging = false;
   function onStart(y) {
      startY = y;
      dragging = true;
      panel.style.transition = "none";
   }
   function onMove(y) {
      if (!dragging) return;
      currentY = y;
      let delta = currentY - startY;
      if (delta > 0) {
         panel.style.bottom = `-${delta}px`;
      }
   }
   function onEnd() {
      if (!dragging) return;
      dragging = false;
      panel.style.transition = "bottom 0.3s ease";
      let delta = currentY - startY;
      if (delta > 80) {
         panel.style.bottom = "-100%";
         closePanel();
         setTimeout(() => {
            panel.style.transition = "";
            panel.style.bottom = "";
         }, 1000);
      } else {
         panel.style.bottom = "";
      }
   }
   panel.addEventListener('mousedown', e => onStart(e.clientY));
   panel.addEventListener('mousemove', e => onMove(e.clientY));
   panel.addEventListener('mouseup', onEnd);
   panel.addEventListener('touchstart', e => onStart(e.touches[0].clientY));
   panel.addEventListener('touchmove', e => onMove(e.touches[0].clientY));
   panel.addEventListener('touchend', onEnd);
}
function attachSwipeEvent(card, action) {
   card.style.transition = 'transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1), height 0.2s ease-in-out';
   card.switchable = true;
   let startX = 0, currentX = 0, isDragging = false;
   const startDrag = (clientX) => {
      if (!card.switchable) return;
      startX = clientX;
      currentX = startX;
      isDragging = true;
      card.style.transition = 'none';
   }
   const moveCard = (delta) => {
      if (delta < 0) return;
      card.style.transform = `translateX(${delta}px) rotate(${delta / 25}deg)`;
   };
   const endDrag = () => {
      isDragging = false;
      if (currentX - startX > 140) {
         card.style.transition = 'transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1), opacity 0.4s';
         card.style.transform = `translateX(${window.innerWidth + 260}px) rotate(15deg)`;
         card.style.opacity = '0';
         setTimeout(() => action(), 400);
      } else {
         card.style.transition = 'transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1), height 0.2s ease-in-out';
         card.style.transform = 'translateX(0) rotate(0deg)';
      }
   };
   card.addEventListener('touchstart', e => startDrag(e.touches[0].clientX));
   card.addEventListener('touchmove', e => {
      if (!isDragging) return;
      e.preventDefault();
      currentX = e.touches[0].clientX;
      moveCard(currentX - startX);
   });
   card.addEventListener('touchend', endDrag);

   card.addEventListener("mousedown", e => startDrag(e.clientX));
   card.addEventListener("mousemove", e => {
      if (!isDragging) return;
      e.preventDefault();
      currentX = e.clientX;
      moveCard(currentX - startX);
   });
   card.addEventListener("mouseup", endDrag);
   card.addEventListener("mouseleave", () => { if (isDragging) endDrag(); });
}

const celebration = addEl(document.body, 'div');
celebration.id = 'celebration';
const celebrationCanvas = addEl(celebration, 'canvas');
celebrationCanvas.id = 'confettiCanvas';
const confettiList = [];
function showCelebration() {
   const ctx = confettiCanvas.getContext('2d');
   const colors = ['#FF6B6B', '#FF9F1C', '#FFCD3C', '#4ECDC4', '#45B7D1',
      '#6C5CE7', '#A55EEA', '#FD79A8', '#00B894', '#FDCB6E'];
   class Confetti {
      constructor() {
         this.x = confettiCanvas.width / 2;
         this.y = confettiCanvas.height + 50;
         this.height = Math.random() * 16 + 8;
         this.width = this.height * (Math.random() * 0.4 + 0.25);
         this.speedX = (Math.random() - 0.5) * 25;
         this.speedY = -(Math.random() * 12 + 30);
         this.gravity = (Math.random() * 0.1) + 0.1;
         this.friction = 0.97;
         this.color = colors[Math.floor(Math.random() * colors.length)];
         this.rotation = Math.random() * 360;
         this.rotationSpeed = (Math.random() - 0.5) * 18;
         this.life = 400;
         this.opacity = 1;
         this.shadowBlur = 0;
      }
      update() {
         this.speedX *= this.friction;
         this.speedY += (this.speedY < 0 ? this.gravity * 3 : this.gravity);
         this.x += this.speedX;
         this.y += this.speedY;
         this.rotation += this.rotationSpeed;
         this.opacity = Math.max(0, this.life / 100);
         this.life--;
      }
      draw() {
         ctx.save();
         ctx.globalAlpha = this.opacity;
         ctx.translate(this.x, this.y);
         ctx.rotate(this.rotation * Math.PI / 180);
         ctx.fillStyle = this.color;
         ctx.fillRect(-this.width / 2, -this.height / 2, this.width, this.height);
         ctx.restore();
      }
   }
   function animate() {
      ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
      for (let i = confettiList.length - 1; i >= 0; i--) {
         const p = confettiList[i];
         p.update();
         p.draw();
         if (p.life <= 0 || p.y > confettiCanvas.height + 100) {
            confettiList.splice(i, 1);
         }
      }
      if (confettiList.length > 0) {
         requestAnimationFrame(animate);
      } else {
         celebration.style.display = 'none';
      }
   }
   function launchConfetti(count = 250) {
      for (let i = 0; i < count; i++) {
         confettiList.push(new Confetti());
      }
   }
   celebration.style.display = 'block';
   launchConfetti(280);
   animate();
   playCelebrationSound();
}

let audioContext;
function getAudioContext() {
   if (!audioContext) { audioContext = new (window.AudioContext || window.webkitAudioContext)(); }
   return audioContext;
}
async function playSuccessSound() {
   const ctx = getAudioContext();
   if (ctx.state === 'suspended') {
      await ctx.resume();
   }
   const notes = [523, 659, 784, 1046];
   notes.forEach((freq, index) => {
      setTimeout(() => {
         const osc = ctx.createOscillator();
         const gain = ctx.createGain();
         osc.type = 'sine';
         osc.frequency.setValueAtTime(freq, ctx.currentTime);
         gain.gain.setValueAtTime(0.2, ctx.currentTime);
         gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.4);
         osc.connect(gain);
         gain.connect(ctx.destination);
         osc.start();
         osc.stop(ctx.currentTime + 0.4);
      }, index * 80);
   });
}
function playErrorSound() {
   const ctx = getAudioContext();
   const now = ctx.currentTime;
   const osc1 = ctx.createOscillator();
   const gain1 = ctx.createGain();
   osc1.type = 'triangle';
   osc1.frequency.setValueAtTime(180, now);
   osc1.frequency.exponentialRampToValueAtTime(300, now + 0.6);
   gain1.gain.setValueAtTime(0.2, now);
   gain1.gain.exponentialRampToValueAtTime(0.001, now + 0.65);
   osc1.connect(gain1);
   gain1.connect(ctx.destination);
   osc1.start(now);
   osc1.stop(now + 0.8);
   setTimeout(() => {
      const osc2 = ctx.createOscillator();
      const gain2 = ctx.createGain();
      osc2.type = 'sine';
      osc2.frequency.setValueAtTime(300, ctx.currentTime);
      gain2.gain.setValueAtTime(0.15, ctx.currentTime);
      gain2.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.4);
      osc2.connect(gain2);
      gain2.connect(ctx.destination);
      osc2.start();
      osc2.stop(ctx.currentTime + 0.45);
   }, 180);
}
function playCelebrationSound() {
   const ctx = getAudioContext();
   const osc = ctx.createOscillator();
   const gain = ctx.createGain();
   osc.type = 'triangle';
   osc.connect(gain);
   gain.connect(ctx.destination);
   const now = ctx.currentTime;
   const notes = [523.25, 659.25, 783.99, 1046.50, 1567.98, 1760, 2093, 2637];
   notes.forEach((freq, i) => {
      osc.frequency.setValueAtTime(freq, now + (i * 0.1));
   });
   gain.gain.setValueAtTime(0.5, now);
   gain.gain.exponentialRampToValueAtTime(0.001, now + 1.6);
   osc.start(now);
   osc.stop(now + 1.6);
   setTimeout(() => {
      const bassNotes = [329.63, 392, 523.25];
      bassNotes.forEach((freq, i) => {
         const osc2 = ctx.createOscillator();
         const gain2 = ctx.createGain();
         osc2.type = 'triangle';
         osc2.frequency.setValueAtTime(freq, ctx.currentTime + i * 0.05);
         gain2.gain.setValueAtTime(0.20, ctx.currentTime + i * 0.05);
         gain2.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 2.2);
         osc2.connect(gain2);
         gain2.connect(ctx.destination);
         osc2.start(ctx.currentTime + i * 0.05);
         osc2.stop(ctx.currentTime + 2.2);
      });
   }, 200);
}

function addJpText(parent, className, wl) {
   const el = addEl(parent, 'p', className);
   let result = '';
   wl.forEach((item) => {
      if (!item?.jp) item = jpData.word[item];
      if (!item) return;
      const { jp, hg } = item;
      result += (jp == hg) ? jp : getRubyText(jp, hg);
   });
   el.innerHTML = result;
   return el;
}
function addEl(parent, tag, className, text) {
   const el = document.createElement(tag);
   if (className) el.className = className;
   if (text) el[typeof text === 'string' && text.includes('<') ? "innerHTML" : "innerText"] = text;
   if (parent) parent.appendChild(el);
   return el;
}
function addBtn(parent, className, text, handler) {
   const btn = addEl(parent, 'button', className, text);
   btn.addEventListener('click', handler);
   return btn;
}
function addTable(parent, className, headers) {
   const table = addEl(parent, 'table', className);
   const tHead = addEl(table, 'thead');
   headers.forEach(rowList => {
      const headTr = tHead.insertRow();
      rowList.forEach(({ cn, s, n }) => {
         const header = headTr.insertCell();
         if (cn) header.className = cn;
         if (s) header.colSpan = s;
         if (n) header.textContent = n;
      });
   });
   return addEl(table, "tbody");
}
function insertCell(tr, className, text, dataset) {
   const td = tr.insertCell();
   if (className) td.className = className;
   if (text) td[typeof text === 'string' && text.includes('<') ? "innerHTML" : "innerText"] = text;
   if (dataset) td.dataset.value = dataset;
   return td;
}
function addProgressBar(parent) {
   const progress = addEl(parent, 'div', 'progress');
   return { body: progress, bar: addEl(progress, 'div', 'bar'), text: addEl(progress, 'span', 'text') };
}
function addSoundBtn(parent, className, action) {
   const btn = addEl(parent, 'p', `sound center ${className}`, svgList.volume);
   btn.addEventListener('click', () => action());
   return btn;
}
function getRubyText(jp, hg) {
   return jp == hg ? jp : `<ruby><rb>${jp}</rb><rt>${hg}</rt></ruby>`;
}
function getRubySentense(item) {
   if (!item?.wl) return '';
   return item.wl.map(w => {
      const word = jpData.word[w];
      return getRubyText(word.jp, word.hg);
   }).join('');
}
function renderPieChart(percentage) {
   const radius = 23;
   const circumference = 2 * Math.PI * radius;
   const offset = circumference - (percentage / 100) * circumference;
   return `<svg viewBox="0 0 56 56">
               <circle cx="28" cy="28" r="${radius}" fill="none" stroke="rgba(0,0,0,0.06)" stroke-width="5"/>
               <circle cx="28" cy="28" r="${radius}" fill="none" stroke="var(--primary)" stroke-width="5" 
                  stroke-linecap="round"
                  stroke-dasharray="${circumference}" 
                  stroke-dashoffset="${offset}"
                  style="transition: stroke-dashoffset 0.6s ease"/>
            </svg>
            <div class="text">${percentage}%</div>

   `;
}
function addStrokeText(parent, text, layers) {
   const svgNS = "http://www.w3.org/2000/svg";
   const svg = document.createElementNS(svgNS, "svg");
   svg.setAttribute("viewBox", "0 0 600 200");
   const layerList = [];

   const createTextLayer = (fill, stroke, strokeWidth) => {
      const layer = document.createElementNS(svgNS, "text");
      layer.setAttribute("x", "50%");
      layer.setAttribute("y", "50%");
      layer.setAttribute("text-anchor", "middle");
      layer.setAttribute("dominant-baseline", "middle");
      layer.setAttribute("fill", fill);
      if (stroke) {
         layer.setAttribute("stroke", stroke);
         layer.setAttribute("stroke-width", strokeWidth);
         layer.setAttribute("stroke-linejoin", "round");
      }
      layer.textContent = text;
      layerList.push(layer);
      svg.appendChild(layer);
   }
   layers.forEach(layer => {
      createTextLayer(layer.fill, layer.stroke, layer.strokeWidth);
   });
   parent.appendChild(svg);
   return layerList;
}
function addWriteBoard(parent, hint) {
   const wrapper = addEl(parent, 'div', 'board wrapper');
   const canvas = addEl(wrapper, 'canvas');
   const ctx = canvas.getContext('2d');
   const hintText = addEl(wrapper, 'span', 'hint', hint);
   const clearBtn = addEl(wrapper, 'div', 'clear btn', 'x');
   let drawing = false;
   function drawBackground() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.lineWidth = 6;
      ctx.strokeStyle = 'red';
      ctx.strokeRect(0, 0, canvas.width, canvas.height);

      ctx.lineWidth = 2;
      ctx.strokeStyle = '#fea19a';
      ctx.beginPath();
      ctx.moveTo(canvas.width / 2, 0);
      ctx.lineTo(canvas.width / 2, canvas.height);
      ctx.moveTo(0, canvas.height / 2);
      ctx.lineTo(canvas.width, canvas.height / 2);
      ctx.stroke();

      ctx.setLineDash([10, 10]);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(canvas.width, canvas.height);
      ctx.moveTo(canvas.width, 0);
      ctx.lineTo(0, canvas.height);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.lineWidth = 5;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.strokeStyle = 'black';
   }
   function startDrawing(x, y) {
      drawing = true;
      ctx.beginPath();
      ctx.moveTo(x, y);
   }
   function draw(x, y) {
      if (!drawing) return;
      ctx.lineTo(x, y);
      ctx.stroke();
   }
   function stopDrawing() {
      drawing = false;
   }
   function resizeCanvas() {
      const rect = wrapper.getBoundingClientRect();
      canvas.width = rect.width;
      canvas.height = rect.height;
      drawBackground();
   }
   resizeCanvas();
   const resizeObserver = new ResizeObserver(() => resizeCanvas());
   resizeObserver.observe(wrapper);
   canvas.addEventListener('mousedown', e => startDrawing(e.offsetX, e.offsetY));
   canvas.addEventListener('mousemove', e => draw(e.offsetX, e.offsetY));
   canvas.addEventListener('mouseup', stopDrawing);
   canvas.addEventListener('mouseleave', stopDrawing);
   canvas.addEventListener('touchstart', e => {
      e.preventDefault();
      if (e.touches.length === 1) {
         const touch = e.touches[0];
         const rect = canvas.getBoundingClientRect();
         startDrawing(touch.clientX - rect.left, touch.clientY - rect.top);
      }
   }, { passive: false });
   canvas.addEventListener('touchmove', e => {
      e.preventDefault();
      if (!drawing || e.touches.length !== 1) return;
      const touch = e.touches[0];
      const rect = canvas.getBoundingClientRect();
      draw(touch.clientX - rect.left, touch.clientY - rect.top);
   }, { passive: false });
   canvas.addEventListener('touchend', e => {
      e.preventDefault();
      stopDrawing();
   }, { passive: false });
   canvas.addEventListener('touchcancel', stopDrawing);
   clearBtn.addEventListener('click', () => drawBackground());
}

let jpVoice = undefined, lastSpeakJp = '', nowVoiceRate = 0.9;
function loadVoices() {
   if (jpVoice == 'noSupport') return;
   const voices = speechSynthesis.getVoices();
   jpVoice = voices.find(v => v.lang === 'ja-JP' && v.name.includes('Google')) ||
      voices.find(v => v.lang === "ja-JP" && v.name === "Kyoko") ||
      voices.find(v => v.lang === "ja-JP" && v.name === "O-ren") ||
      voices.find(v => v.lang === "ja-JP" && v.name === "Hattori") ||
      voices.find(v => v.lang === "ja-JP") ||
      voices.find(v => v.lang.startsWith("ja"));
}
function speakJp(text) {
   if (!text) return;
   if (jpVoice == 'noSupport') return;
   if (!jpVoice) loadVoices();
   const utterance = new SpeechSynthesisUtterance(text);
   utterance.lang = 'ja-JP';
   nowVoiceRate = (lastSpeakJp == text && nowVoiceRate > 0) ? (nowVoiceRate - 0.6) : 0.9;
   utterance.rate = nowVoiceRate;//調整語速（0.1 ~ 10，預設1
   utterance.pitch = 1.0;//音調（0 ~ 2）
   utterance.volume = 1.0;//音量（0 ~ 1）
   utterance.voice = jpVoice;
   speechSynthesis.cancel();
   speechSynthesis.speak(utterance);
   lastSpeakJp = text;
}

document.addEventListener("mouseup", () => {
   setTimeout(() => {
      const selection = window.getSelection();
      if (!selection.rangeCount) return;
      const range = selection.getRangeAt(0);
      const parent = range.startContainer.parentElement;
      if (parent && (parent.classList.contains("jp") || parent.classList.contains("hg") || parent.classList.contains("text") ||
         parent.parentElement.classList.contains("jp") || parent.parentElement.classList.contains("hg") || parent.parentElement.classList.contains("text"))) {
         speakJp(selection.toString().split('\n')[0]);
      }
   }, 100);
});

function resizeCanvas() {
   celebrationCanvas.width = window.innerWidth;
   celebrationCanvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
window.addEventListener('load', () => {
   checkTranslateSupport();
   resizeCanvas();
   switchNavPage('learn');
   if (!('speechSynthesis' in window)) jpVoice = 'noSupport';
   else loadVoices();
   speechSynthesis.onvoiceschanged = loadVoices;
});
document.body.addEventListener('keydown', (e) => {
   if (e.key == 'Escape') {
      if (wordPanel.grayBg.classList.contains('active')) { wordPanel.closePanel(); return; }
      if (lastPage) switchPage(lastPage);
   } else if (e.key == 'F1') switchNavPage('learn');
   else if (e.key == 'F2') switchNavPage('chat');
   else if (e.key == 'F3') switchNavPage('cards');
   else if (e.key == 'F4') switchNavPage('exam');
   else if (e.key == 'F5') switchNavPage('translate');
});