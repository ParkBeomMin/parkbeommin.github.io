---
title: "Applying Line Breaks in a Placeholder"
description: "How to put a line break in an HTML placeholder, why it fails in iPhone Safari, and a couple of ways around the browser compatibility problem."
coverAlt: "Web Development"
---


<img src='/images/web/banner.png'>

> 🙋🏻‍♂️: Please make the placeholder text in the textarea show on two lines.  
> 👨🏻‍💻: Can I just put in a newline character...?

When the request for a line break in a placeholder came in, the first thing that came to mind was adding a newline character.  
It didn't seem like a requirement worth worrying about.

## 😋 Easy fix with a newline character

```html
<textarea placeholder="-첫번째줄 &#10;-두번째줄"></textarea>
```

<img src='/images/web/placeholder-1.png'>

In plain html, you can apply a line break with the `&#10;` character code.

In a Vue environment, if you want to assign the placeholder value as a variable or constant, you can also use `\n`.

## 😩 The line break doesn't work in iPhone Safari

> It's always the iPhone that's the problem..

<img src='/images/web/placeholder-2.png'>

The [Can I Use](https://caniuse.com/mdn-html_elements_textarea_placeholder_line_breaks) site said that line breaks in placeholders aren't supported in Safari..

It's not that the feature is broken, only that Safari doesn't break the line, so I was about to give up and move on,, but I found a way with the help of our publisher!

## 🥳 Another way, and the versions

```html
<textarea
    placeholder="-첫번째줄
-두번째줄"
></textarea>
```

If you press enter like above and leave no whitespace on the left or right, the line break works!!  
And if you update the iPhone to the latest version, 16.6 (as of 2023.08), it works properly on the iPhone too.

---

For older versions, the text unavoidably shows up without the line break..  
As a workaround, there is also a way to overlap html elements and control them with js, so if you really need it, you could implement it that way.
