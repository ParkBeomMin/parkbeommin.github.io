---
title: "Blog Makeover EP.3"
description: "The final blog makeover episode: moving posts from the old Jekyll blog, adding Giscus comments, and the deployment attempts that ended up on Vercel."
coverAlt: "Blog Makeover EP.3"
---


<img src='/images/blog/banner.png'>

> A blog makeover I started because I want a clean blog that suits my taste..!

## 🚛 Moving the posts

My [old blog](https://parkbeommin.github.io/), run on Jekyll, was made of md files, and I hoped to reuse them as they were.

<img src='/images/blog/blog-3-1.png'>

With the [nuxt/content module](https://nuxt.com/modules/content), which even has a verification mark(?) on the official Nuxt site, I was able to move my existing md files over without trouble.

## 🚀 Deployment

> The deployment process was seriously full of problems. 🤦‍♂️

### github pages

<img src='/images/blog/blog-3-2.png'>

It works locally, but... I experienced that classic problem again with github pages...

I couldn't give up the github.io domain, so I tried one thing after another based on similar cases in the official github issues, but I never solved it..

I even left my first ever [discussion](https://github.com/nuxt/content/discussions/2236), but it's still unresolved..

[Stupidly, because it does SSR (Server Side Rendering)](https://velog.io/@anjoy/%EB%B8%94%EB%A1%9C%EA%B7%B8%EB%A7%8C%EB%93%A4%EA%B8%B011-Vercel%EB%A1%9C-%ED%94%84%EB%A1%A0%ED%8A%B8%EB%8B%A8-%EB%B0%B0%ED%8F%AC%ED%95%98%EA%B8%B0), that seems to have been the cause of the problem, but I haven't pinned it down or fixed it yet ㅠㅠㅠ

### firebase hosting

Deploying through Firebase wasn't very difficult, and since it's built with Nuxt, I had to enable the Firebase Function feature too.

I enabled Function without any trouble (which could mean charges) and deployed, but the performance was terrible..

I think the Function feature probably caused some unintended server communication (as a static page it doesn't need any server communication..)

### goorm ide

I thought Firebase would solve it, but because of the performance issue,, I went to goorm ide, where I was already running a server for free.

I added the blog to the server that was running a chatbot server and a web app, and deployed it there.

Of course this went fine too: I pulled the code onto the server, ran it, and it deployed well.

But.. 🤦‍♂️

Since it's the free tier, there were limits on cpu and ram,, and it affected the services that were already running.. so I had to give up on this approach too..

### vercel

I found vercel, a service that makes it easy to deploy static sites, and finally!! I got a working deployment!

You just connect a git repo and the deployment goes through..

After all that struggle, it was deployed so easily it felt unreal..!

I also got a free domain and switched the domain. ✨✨

## 🎊 BeomLog

[https://blog.beommin.kro.kr/](https://blog.beommin.kro.kr/)

It may be a modest blog, but I'll keep improving it...!!

## What I regret

On my old blog I could attach Google AdSense and think about making a bit of money,, but kro.kr domains can't apply for AdSense.. (because the top-level domain is kro.kr)  
I did attach Kakao AdMob,, but it was rejected recently because I don't have enough posts, so I need to work hard.. and write more posts..!!
