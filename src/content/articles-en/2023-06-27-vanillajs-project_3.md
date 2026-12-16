---
title: "[Vanilla JS] About Me Project - Setting Up the Router"
description: "Part three of my Vanilla JS About Me series. It covers building a hash-based router for the SPA, registering routes, and using it to move between pages."
coverAlt: "About Me Project"
---


<img src='/assets/about-me/banner.png'>

> [About Me](https://aboutme2.web.app)  
> What kind of person do my friends think I am? Gather your friends' thoughts and grow your own sprout!

Following the last post on [setting up the router](/en/articles/2023-06-27-vanillajs-project_2/), let's talk about how the project's pages and components are put together.

The concept of About Me is to create and grow your own sprout.  
When you create your sprout, its color and type are picked at random and it gets an id.  
A link is generated from the id, and you share the link with your friends to collect their thoughts about you.  
The words and sentences your friends enter turn into rain that makes your sprout grow.

## 📃Making the router

To make this an SPA, we need to implement routing. I'll build it with hash routing.

Create a router class in `router.js`.

```
export default class Router {
    constructor({ view, route }) {
        this.view = view;
        this.route = route;
    }
}
```

The router receives the element where the screen will be drawn as view.  
It receives the routing information as route.

```
export default class Router {
    constructor({ view, route }) {
        this.view = view;
        this.route = route;
        this.setRoute(); // added so the router can run
    }
    setRoute() {
        document.addEventListener("DOMContentLoaded", () => {
            const url = window.location.hash.replace("#", "");
            this.renderPage(url);
        });
        window.addEventListener("hashchange", () => {
            const url = window.location.hash.replace("#", "");
            this.renderPage(url);
        });
    }
...
```

I create a setRoute function so that the page renders properly when it lands and whenever the url's hash changes, and I make it run when the router class is created.

```
export default class Router {
    constructor({ view, route }) {
        this.view = view;
        this.route = route;
        this.setRoute();

        // register urlChange on the window object so it can be used globally
        window.urlChange = (url) => {
            this.urlChange(url);
        };
    }
    ...
    urlChange(url) {
        window.history.pushState("", "", `#${url}`);
        this.renderPage(url);
    }
...
```

I set up a function so that any page that needs routing can use window.urlChange(...).

```
...
    renderPage(url) {
        this.view.innerHTML = "";

        const to =
            this.route.filter((r) => this.matchUrl(r.url, url))[0] ||
            this.route.filter((r) => r.url === "/")[0];
        try {
            to.page.render();
            to.css
                ? to.css.forEach((c) => require(`@/assets/css/${c}.css`))
                : null;
            document.title = to.title;
            document
                .querySelector(`meta[name='description']`)
                .setAttribute("content", to.description);
        } catch (e) {
            this.route.filter((r) => r.url === "/")[0].page.render();
            console.error(e);
        }
    }

    matchUrl(a, b) {
        const index = a.indexOf(":");

        if (index > -1) {
            return a.substring(0, index) === b.substring(0, index);
        } else {
            return a === b;
        }
    }
...
```

This is the part where a new page gets rendered through routing.  
After clearing the existing view, it renders the page from the registered route.  
I also made it load the css files when a page renders, and the meta information changes as well.  
If an error occurs, it renders the main page.

## 🎊Registering the router

The router we made above has to be registered before we can use it.  
Register the router in `app.js`.

```
import Home from './pages/Home.js';
import New from './pages/New.js';
import About from './pages/About.js';
import Router from './router.js';

export default class App {
    constructor({ $target }) {
        this.$target = $target;
    }

    render() {
        ...
        const $main = document.createElement('main');
        $main.setAttribute('id', 'page_content');

        this.$target.appendChild($main);

        const homePage = new Home({ $target: $main });
        const newPage = new New({ $target: $main });
        const aboutPage = new About({ $target: $main });
        new Router({
            view: $main,
            route: [
                {
                    url: '/me/:id',
                    page: homePage,
                    css: ['AboutMe', 'Header'],
                    title: '나의 새싹 보기',
                    description: '친구들이 생각하는 나는 어떤 사람일까? 친구들의 마음이 모여 나의 새싹을 키워보세요!',
                },
                {
                    url: '/',
                    page: newPage,
                    css: ['New', 'Layer'],
                    title: 'About Me',
                    description: '친구들이 생각하는 나는 어떤 사람일까? 친구들의 마음이 모여 나의 새싹을 키워보세요!',
                },
                {
                    url: '/about/:id',
                    page: aboutPage,
                    css: ['About', 'Layer'],
                    title: '나는 어떤 사람이야?',
                    description: '친구들이 생각하는 나는 어떤 사람일까? 친구들의 마음이 모여 나의 새싹을 키워보세요!',
                },
            ],
        });
    }
}

```

Just register the information for each page like this.

## 🕹Using the router

To use the router, I use the urlChange function registered on the window object.  
This is the part in `About.js` where clicking 'make my sprout' takes you to the main screen.

```
export default class About {
    constructor({ $target }) {
        this.$target = $target;
        this.id = window.location.hash.split('#/about/')[1];
    }

    render() {
        ...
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
        ...
    }
    ...
}

```

---

[AboutMe GitHub](https://github.com/ParkBeomMin/AboutMe)
