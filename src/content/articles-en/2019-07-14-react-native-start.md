---
title: "[React Native] Getting to Know React Native"
description: "A beginner's look at React Native: what it is, how it differs from React, and its pros and cons for developing Android and iOS apps together."
---


Hello.  
I'm someone who dreams of being a developer and has only done Android development so far. :smile:  
I'm writing this post as I start React Native for the first time.  
So it will be the process as seen through a complete beginner's eyes.  
I started React Native because I wanted to try [D2 CAMPUS FEST mini][d2-campus-fest-mini-url], hosted by Naver, and while picking a topic with my friends we chose one that needs React Native.  
There isn't much time left, so my goal for now is to pick it up quickly, and I'm glad to have a reason to learn a new technology. :smile:
First, let's find out what React Native is.

## What Is React Native?

What is React Native..?  
I've heard the name React Native a lot while doing Android development.

_Facebook made it. It's cross-platform. And so on.._

I also had this question.

_But what's the difference between React and React Native..? Is it just web versus app?_

Now let's go through these questions (or things I only half heard?) one by one.

### Facebook Made It.

That's right!
React Native is an open source project of Facebook.  
It carries Facebook's philosophy of learning once and using it anywhere (Learn once, write anywhere).  
Since it's an open source project, you can contribute by solving issues or by building and uploading the native modules you need.

### It's Cross-Platform.

That's right!
React Native is a cross-platform tool that lets you develop for Android and iOS at the same time.  
Developing Android and iOS separately is usually called developing natively, so I guess that's where the Native in the name comes from..  
The idea of hybrid apps came about to develop Android and iOS together. They generally showed a web view inside a native app, but they were slow, so React Native came out.

### What's the Difference Between React and React Native?

React is also an open source project of Facebook, and it's a JavaScript library that is useful for web development.  
React Native is a JavaScript library that was extended(?) from React so you can build native mobile apps.  
So React Native lets you develop mobile apps using the rules of React.

## Pros and Cons of React Native

Now we know React Native is a JavaScript library for developing Android and iOS at the same time, and an open source project of Facebook.  
So what are the pros and cons of using React Native?
Let's find out.

### Pros

First, as I said earlier, React Native is cross-platform.  
That means you can develop Android and iOS at the same time in JavaScript, which saves a huge amount of time.  
You can also use native modules (camera, GPS and so on), just like in native development.  
And this part really caught my eye: when you change the UI during development, it live reloads without compiling separately. ( I remember that being a bit frustrating in Android development.. )  
Also, even though it isn't an old technology, many talented developers have built lots of modules, so the resources are rich and there are plenty of questions and answers going around.

Overall, **saving time** seems to be the main keyword.

To sum up:

1. You can develop Android and iOS at the same time in one language (JavaScript).
2. You can develop using native modules.
3. There is Live Reloading, so you don't need to compile separately.
4. The development ecosystem is active.

### Cons

It sounds all good, but every technology has downsides.

The features it provides can be limited.  
If you need a feature that doesn't exist, you have to develop it natively on Android or iOS.  
Also, Android and iOS have different characteristics, so for some features you have to use each platform's own API.  
And when the business logic or the view stack grows, performance drops.

Overall, there seem to be **limits to fully replacing native development**.

To sum up:

1. The provided features are limited, so native development may be needed.
2. Sometimes you have to use each platform's API.
3. Performance drops when the business logic or the view stack grows.

Thank you.

## Reference

[https://starvinglion-rn.tistory.com/2][ref-url-1]
[https://tansfil.tistory.com/57][ref-url-2]
[https://zeddios.tistory.com/409][ref-url-3]

<!-- [d2-campus-fest-mini-url]: "http://d2campusfest.kr/7th/"
[ref-url-1]: "https://starvinglion-rn.tistory.com/2"
[ref-url-2]: "https://tansfil.tistory.com/57"
[ref-url-3]: "https://zeddios.tistory.com/409" -->
