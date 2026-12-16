---
title: "[Vanilla JS] About Me Project - Building the Pages"
description: "Part two of my Vanilla JS About Me series. It covers the pages and components of the project, built with only HTML, CSS and JavaScript."
---


> About Me  
> What kind of person do my friends think I am? Gather your friends' thoughts and grow your own sprout!

Following the last post on [building the SPA structure](/en/articles/2023-06-23-vanillajs-project_1/), let's talk about how the project's pages and components are put together.

The concept of About Me is to create and grow your own sprout.  
When you create your sprout, its color and type are picked at random and it gets an id.  
A link is generated from the id, and you share the link with your friends to collect their thoughts about you.  
The words and sentences your friends enter turn into rain that makes your sprout grow.

## 📃Pages and components

```
...

├── components
│   ├── Hader.js
│   ├── AboutMe.js
│   ├── MoneyLayer.js
│   └── PasswordLayer.js
├── pages
│   ├── New.js
│   ├── About.js
│   └── Home.js

...
```

### Pages

-   Create page (New.js): the page where you create a sprout. It also shows the values every user has entered.
-   Write page (About.js): the page you reach through a shared link, where you write about your friend
-   Main page (Home.js): the page that shows your sprout and the words/sentences your friends entered

### Components

-   Header component (Header.js): a header with share and donate buttons
-   Main component (AboutMe.js): shows the sprout, with words/sentences falling like rain
-   Donation component (MoneyLayer.js): a layer that links to Kakao money transfer
-   Password component (PasswordLayer.js): a layer that takes a password

## 🎊Create page

`pages/New.js` `components/AboutMe.js` `components/PasswordLayer.js`

The create page needs a button for creating your sprout and some guide text.  
When you press the create button, a layer where you can enter a password appears.  
In the background, it shows every user's entered values as examples.

```js
import AboutMe from "@/components/AboutMe";
import PasswordLayer from "../components/PasswordLayer.js";

export default class New {
    constructor({ $target }) {
        this.$target = $target;
    }
    async render() {
        const $div = document.createElement("div");
        $div.setAttribute("class", "new-container");
        const $button = document.createElement("button");
        $button.setAttribute("class", "create-btn");
        $button.textContent = "나의 새싹 만들기";
        $button.addEventListener("click", async () => {
            new PasswordLayer({$target: this.$target}).render();
        });
        const $info = document.createElement("span");
        $info.setAttribute("class", "info");
        $info.innerHTML =
            "친구들의 관심을 모아 새싹을 자라나게 해주세요!<br>새싹 -> 중간 -> 트리 형태로 자라납니다<br>나무의 형태, 색상은 모두 랜덤으로 생성됩니다.";
        $div.appendChild($button);
        $div.appendChild($info);
        this.$target.appendChild($div);
        new AboutMe({ $target: this.$target, id: "new" }).render();
    }
}

```

As above, I create a div tag with the class name new-container and put a button and the text inside it.  
I add a click event to the button so that PasswordLayer gets rendered when it's clicked.  
Then I pass an id of new to the AboutMe component and render it too.

```js
export default class PasswordLayer {
    constructor({ $target, callback }) {
        this.$target = $target;
        this.callback = callback;
    }
    render() {
        // If the layer is already open when we try to render again, close it instead
        if (document.querySelector('.layer-container')) {
            document.querySelector('.layer-container').outerHTML = '';
            return;
        }
        const $div = document.createElement('div');
        $div.setAttribute('class', 'layer-container');

        const $closeBtn = document.createElement('button');
        $closeBtn.setAttribute('class', 'close-btn');
        const $closeImg = document.createElement('img');
        $closeImg.setAttribute('src', require('@/assets/images/close.svg'));
        $closeImg.setAttribute('alt', 'close');
        $closeBtn.appendChild($closeImg);
        $closeBtn.addEventListener('click', () => {
            $div.outerHTML = '';
        });

        const $h3 = document.createElement('h3');
        $h3.textContent = '비밀번호';

        const $form = document.createElement('form');
        $form.setAttribute('class', 'pw-box');

        const $input = document.createElement('input');
        $input.setAttribute('class', 'pw-input');
        $input.setAttribute('type', 'password');
        $input.addEventListener('change', () => {
            $input.classList.remove('error');
        });

        const $button = document.createElement('button');
        $button.setAttribute('class', 'pw-btn');
        $button.textContent = '완료';

        $form.addEventListener('submit', (e) => {
            e.preventDefault();
            if ($input.value) {
                this.callback({ password: $input.value });
            } else {
                $input.classList.add('error');
            }
        });

        $form.appendChild($input);
        $form.appendChild($button);

        $div.append($closeBtn, $h3, $form);
        this.$target.appendChild($div);
    }
}
```

PasswordLayer consists of a close button, a title, a password input and a done button.  
To prevent the layer from showing up twice, it looks for an element with the .layer-container class, and if one is already rendered before rendering, it closes it.  
The input and button are wrapped in a form tag so they are handled together by the submit event, and e.preventDefault() prevents the page from reloading on submit.  
The layer receives a callback function as an argument when it is created, so the callback can be handled after the layer.

## 💻Write page

`pages/About.js`, `components/PasswordLayer.js`

```js
import PasswordLayer from '../components/PasswordLayer.js';
export default class About {
    constructor({ $target }) {
        this.$target = $target;
        this.id = window.location.hash.split('#/about/')[1];
    }

    render() {
        const $div = document.createElement('div');
        $div.setAttribute('class', 'wrap');

        const $title = document.createElement('h1');
        $title.textContent = '나는 어떤 사람이야?';

        const $inputBox = this.createInputBox();

        const $info = document.createElement('span');
        $info.setAttribute('class', 'info');
        $info.innerHTML = 'ex) 마음이 따듯해. 예뻐. 냉정해. 극I...<br>친구를 떠올렸을 때 생각나는 말을 적어주세요.';

        const $goNew = document.createElement('a');
        const $goNewImg = document.createElement('img');
        $goNewImg.setAttribute('src', require('@/assets/images/sprout.svg'));
        $goNewImg.setAttribute('alt', 'goNew');
        $goNew.setAttribute('class', 'go-new');
        $goNew.textContent = '내 새싹 만들러가기';
        $goNew.appendChild($goNewImg);
        $goNew.addEventListener('click', () => {
            window.urlChange('/');
        });

        const $goMy = document.createElement('a');
        $goMy.setAttribute('class', 'go-my');
        $goMy.textContent = '내 새싹 보러가기💚';
        $goMy.addEventListener('click', () => {
            new PasswordLayer({
                $target: this.$target,
                callback: async ({ password }) => {
                    ...
                },
            }).render();
        });

        $div.append($title, $inputBox, $info, $goNew, $goMy);
        this.$target.appendChild($div);
    }

    createInputBox() {
        const id = window.location.hash.split('#/about/')[1];

        const $inputBox = document.createElement('form');
        $inputBox.setAttribute('class', 'input-box');

        const $input = document.createElement('input');
        $input.setAttribute('type', 'text');
        const $sendBtn = document.createElement('button');
        $sendBtn.setAttribute('class', 'about-send-btn');
        const $sendBtnImg = document.createElement('img');
        $sendBtnImg.setAttribute('src', require('@/assets/images/send.svg'));
        $sendBtnImg.setAttribute('alt', 'send');
        $sendBtn.appendChild($sendBtnImg);
        $inputBox.appendChild($input);
        $inputBox.appendChild($sendBtn);
        $inputBox.addEventListener('submit', (e) => {
            e.preventDefault();
            ...
        });
        return $inputBox;
    }
}
```

The write page consists of a title, an input field for the user, and links for creating your own sprout and going to see your sprout.  
When you click the link to see your sprout, the password layer appears, and once you enter the password you should land on the sprout page you made.

## 🖼Main page

`pages/Home.js` `components/AboutMe.js` `components/Header.js` `components/MoneyLayer.js`

```js
// Home.js
import AboutMe from "../components/AboutMe.js";
import Header from "@/components/Header";
export default class Home {
    constructor({ $target }) {
        this.$target = $target;
    }
    render() {
        const id = window.location.hash.split("#/me/")[1];
        new Header({ $target: this.$target }).render();

        new AboutMe({ $target: this.$target, id }).render();
    }
}
```

The main page consists of the Header.js and AboutMe.js components.  
Header.js has the donate and share features, and AboutMe.js shows the user's sprout and the entered texts.

```js
// AboutMe.js
export default class AboutMe {
    constructor({ $target, id }) {
        this.$target = $target;
        this.id = id;
    }

    async render() {
        const num = 1
        const treeFilter = ''
        const groundColor = ''
        const aboutList = []

        let type = 'sprout';
        let size = '50px';
        if (aboutList.length > 10) {
            type = `${num}/growing`;
            size = '100px';
        }
        if (aboutList.length > 50) {
            type = `${num}/tree`;
            size = '200px';
        }

        const $div = document.createElement('div');
        $div.setAttribute('class', 'wrap');
        const $ground = document.createElement('div');
        $ground.setAttribute('class', 'ground');
        $ground.style.backgroundColor = `${groundColor}`;
        $ground.style.borderColor = `${groundColor}`;
        const $sky = document.createElement('div');
        $sky.setAttribute('class', 'sky');
        const $aboutMe = document.createElement('img');
        $aboutMe.setAttribute('class', 'about-me');
        $aboutMe.setAttribute('src', `../assets/images/${type}.svg`);
        $aboutMe.setAttribute('alt', 'aboutMe');
        $aboutMe.style.width = size;
        $aboutMe.style.height = size;
        $aboutMe.style.filter = treeFilter;
        $div.append($sky, $aboutMe, $ground);
        const $textContainer = document.createElement('div');
        $textContainer.setAttribute('class', 'text-container');
        aboutList.forEach((al) => {
            const $text = document.createElement('span');
            $text.setAttribute('class', 'falling-text');
            $text.style.animationDuration = `${Math.random() * 10 + 4}s`;
            $text.style.left = `${Math.random() * 100}%`;
            $text.style.color = al.color;
            $text.textContent = al.content;
            $textContainer.appendChild($text);
        });
        $div.appendChild($textContainer);

        this.$target.appendChild($div);
    }
}
```

num decides the type of tree, and treeFilter and groundColor set the colors of the sprout and the ground. These values are meant to be generated at random when the sprout is created. For now I'll leave them as dummy data.  
aboutList is an array that holds the sentences/phrases about me that my friends entered. Each item is an object shaped like {color, content}, and color is also generated at random on creation.  
The sprout image is loaded from the path I saved in advance, and the size and filter are set too. Since the svg file is used in an img tag, color changes are controlled with filter.  
I also render the items of aboutList. A CSS animation makes them fall from the sky like rain, and each element gets a random speed so they fall at different rates.

```js
// Header.js
import MoneyLayer from './MoneyLayer';

export default class Header {
    constructor({ $target }) {
        this.$target = $target;
    }

    render() {
        const $header = document.createElement('header');

        const $shareBtn = document.createElement('button');
        $shareBtn.setAttribute('class', 'share-btn');
        const $shareImg = document.createElement('img');
        $shareImg.setAttribute('src', '../assets/images/share.svg');
        $shareImg.setAttribute('alt', 'share');
        $shareBtn.appendChild($shareImg);
        $shareBtn.addEventListener('click', () => {
            ...
        });

        const $moneyBtn = document.createElement('button');
        $moneyBtn.setAttribute('class', 'money-btn');
        const $moneyImg = document.createElement('img');
        $moneyImg.setAttribute('src', '../assets/images/money.svg');
        $moneyImg.setAttribute('alt', 'money');
        $moneyBtn.appendChild($moneyImg);
        $moneyBtn.addEventListener('click', () => {
            new MoneyLayer({ $target: this.$target }).render();
        });

        $header.appendChild($shareBtn);
        $header.appendChild($moneyBtn);
        this.$target.appendChild($header);
    }
}
```

In Header I create two buttons and set an image for each.  
I add a click event to the share button, and later I plan to make it copy the link.  
The money button opens the donation layer, so its click event makes MoneyLayer appear.

```js
// MoneyLayer.js
export default class MoneyLayer {
    constructor({ $target }) {
        this.$target = $target;
    }

    render() {
        if (document.querySelector('.layer-container')) {
            document.querySelector('.layer-container').outerHTML = '';
            return;
        }
        const $div = document.createElement('div');
        $div.setAttribute('class', 'layer-container');

        const $h3 = document.createElement('h3');
        $h3.textContent = '개발자 밥 사주기🍚';

        const $closeBtn = document.createElement('button');
        $closeBtn.setAttribute('class', 'close-btn');
        const $closeImg = document.createElement('img');
        $closeImg.setAttribute('src', '../assets/images/close.svg');
        $closeImg.setAttribute('alt', 'close');
        $closeBtn.appendChild($closeImg);
        $closeBtn.addEventListener('click', () => {
            $div.outerHTML = '';
        });

        const $moneyBox = document.createElement('div');
        $moneyBox.setAttribute('class', 'money-box');

        const $sojuBtn = this.createMoneyBtn({
            text: '🍺',
            url: '...',
        });
        const $coffeeBtn = this.createMoneyBtn({
            text: '☕️',
            url: '...',
        });
        const $chocolateBtn = this.createMoneyBtn({
            text: '🍫',
            url: '...',
        });

        $div.appendChild($closeBtn);
        $div.appendChild($h3);
        $moneyBox.append($sojuBtn, $coffeeBtn, $chocolateBtn);
        $div.appendChild($moneyBox);
        this.$target.appendChild($div);
    }

    createMoneyBtn({ text, url }) {
        const $button = document.createElement('button');
        $button.setAttribute('class', 'dev-money-btn');
        $button.textContent = text;
        $button.addEventListener('click', () => {
            window.location.href = url;
        });
        return $button;
    }
}
```

It is built much like PasswordLayer, and I create a button for each donation option.  
For the url, just generate a link that people can donate through. I used a Kakao money transfer link.

---

That covers each page and component so far. Next, I'll set up the router to implement navigation between pages.
