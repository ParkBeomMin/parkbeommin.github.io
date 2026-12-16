---
title: "[Vanilla JS] About Me Project - Building the SPA Structure"
description: "The first post in my Vanilla JS project series. It covers how to build a dynamic web page with plain JavaScript, starting with the file structure and a basic SPA."
---


> About Me  
> What kind of person do my friends think I am? Gather your friends' thoughts and grow your own sprout!

I started web development with Vue and wasn't interested in Vanilla JS until I ran into it for the first time through a Programmers dev-matching assignment, and it struck me as the foundation of web programming.  
To get comfortable with Vanilla JS, I started a project.

## 💾File structure

I set up the basic file structure like this. Since we aren't using a framework, there's no command to run, and you just create the files and folders yourself.

```
├── src
│   ├── assets
│   │    ├── css
│   │    ├── images
│   ├── components
│   ├── pages
│   ├── lib
│   ├── router.js
│   ├── index.js
│   └── app.js
└── index.html
```

-   assets : folder for project assets such as css and image files
-   components : component folder
-   pages : folder for the page that matches each url
-   lib : folder for files that need business logic, such as db communication
-   router.js : routing configuration file
-   index.js : file that registers app.js in the html and handles basic setup
-   app.js : file with the logic that makes it work as an SPA
-   index.html : html file that shows the single page

## 📃Making the SPA page

First, add the js file that makes it work as an SPA to index.html.  
Then give the div tag an id of app so we can control what happens in it.

```html
<!DOCTYPE html>
<html lang="ko">
    <head>
        <meta charset="UTF-8" />
        <meta http-equiv="X-UA-Compatible" content="IE=edge" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>About Me</title>
    </head>
    <body>
        <div id="app"></div>
        <script type="module" src="./src/index.js"></script>
    </body>
</html>
```

Now write the code in app.js so that it works as an SPA.

```js
export default class App {
    constructor({ $target }) {
        this.$target = $target;
    }

    render() {
        const $main = document.createElement('main');
        $main.setAttribute('id', 'page_content');
        this.$target.appendChild($main);
    }
}
```

In index.js, make sure app.js gets attached to the html.

```js
import App from "./App.js";
new App({ $target: document.querySelector("#app") }).render();
```

That gives us the basic skeleton for the SPA.

## 🖥Running it

The project is SPA only, so I didn't create a separate server file.  
I'll install serve and use it to run the project.

```
npm install serve
```

Once the serve package is installed, add a command script to package.json.

```json
{
    "name": "aboutme",
    "version": "1.0.0",
    "description": "",
    "main": "./src/index.js",
    "scripts": {
        "start": "serve", // add this part
    },
    "author": "",
    "license": "ISC",
    ...
}
```

Now run the project with `npm run start` in the terminal and check that the main tag got attached.
