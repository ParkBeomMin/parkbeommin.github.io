---
title: "Installing nginx on a Mac"
description: "A short walkthrough for installing nginx on a Mac with Homebrew, starting it as a service and finding the config file."
---


> 🙋🏻‍♂️: MAC pro 14 / M2 / Ventura 13.5 / Homebrew 4.2.2  
> 👨🏻‍💻: Let's install nginx on the Mac!

<img src="/images/mac/nginx.png" />

## 🌟 Summary

1. brew services
2. brew install nginx
3. brew services start nginx
4. nano /opt/homebrew/etc/nginx/nginx.conf

## 😋 Installing

First, check whether nginx is already installed with `brew services`.

<img src="/images/mac/mac-nginx1.png" />

Once you've confirmed it's not in the list, install it with the command below.  
`brew install nginx`

<img src="/images/mac/mac-nginx2.png" />

The install is done, and you can see it went into the `/opt/homebrew/etc/nginx/` path.

## 🐣 Running

Start it with `brew services start nginx`.

<img src="/images/mac/mac-nginx3.png" />

Now if you go to `localhost:8080`, you can see the page come up like this.

<img src="/images/mac/mac-nginx4.png" />

Edit the config file with `nano /opt/homebrew/etc/nginx/nginx.conf` and use it from there.
