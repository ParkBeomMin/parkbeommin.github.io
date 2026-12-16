---
title: "[DX] Auto Deploying with Git Actions over SSH"
description: "How I set up GitHub Actions to connect over SSH and run a build and deploy script automatically whenever code is pushed to the master branch."
coverAlt: "DX Development"
---


<img src='/assets/dx/banner.png'>

> Work locally and push  
> Merge into the master branch  
> Log in to the server and build & deploy...

They say developers build good environments because they hate tedious work.  
That routine slowly got tedious, so I decided to set up automatic deployment.  
I use an ubuntu server on goorm ide, and the site I run is a web page built with vue3.

## 🔑Can't a build and deploy run when the master branch changes?

I tried to install jenkins on goorm ide to build a ci/cd environment, but the install didn't go well, so I just kept building and deploying by hand.  
After leaving it alone for a few months, git actions suddenly came to mind.  
Git actions can detect changes on a branch and run commands, so I looked into whether it could also connect over ssh.

> I can use git actions to connect over ssh and run the build & deploy script!

## 📃Writing the deploy script

```
#!/bin/bash

project() {
	cd /workspace/project
	git pull
	npm run build
	pm2 restart project
}

project
```

It's a script that moves to the project folder in the workspace, runs git pull, builds, and restarts pm2.  
If you give cd a relative path, it works fine when run manually but behaves differently over ssh, so use an absolute path.

## 💻Writing the git actions script

`.github/workflows/main.yml`

```
name: remote ssh command
on: [push]
jobs:

  build:
    name: Build
    runs-on: ubuntu-latest
    steps:
    - name: executing remote ssh commands using password
      uses: appleboy/ssh-action@master
      with:
        host: -
        username: -
        password: -
        port: -
        script: /workspace/baepo.sh
```

Go to the github repository and create the main.yml file like the one above.  
Set host, username, password and port properly, and make the script run the baepo.sh file I created earlier.
