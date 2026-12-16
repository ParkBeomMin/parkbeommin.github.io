---
title: "[Android Studio] Getting Meaningful Parameter Names When Overriding Functions"
description: "How to get meaningful parameter names instead of p0 and p1 when overriding functions in Android Studio, by installing the matching Sources for Android."
---

Android Studio has an **autocomplete feature**, and I find it really, really convenient.  

But when I implement a callback function, the function is generated automatically, and sometimes its parameters have meaningless names.  

<img src="/assets/match-sdk/no-mean.png" style="width: 100%">

As in the picture, the variable names are meaningless ones like p0 and p1.  
It isn't a big problem, but meaningful names would make the code nicer to read and probably easier to maintain.  

This happens when **the SDK sources matching the compile SDK version are not installed** in Android Studio.  

## Checking compileSdkVersion

First, check the compileSdkVersion of your Android Studio project.  
Mine is 28.  

> build.gradle (Module: app)

<img src="/assets/match-sdk/sdk-version.png" style="width: 100%">

## Opening the SDK Manager

Click the icon in the top toolbar of Android Studio to open the SDK Manager.  

<img src="/assets/match-sdk/sdk-manager.png" style="width: 100%">

## Installing Sources for Android (version)

Now install the Sources for Android that match your compileSdkVersion.  
I installed Sources for Android 28.  

<img src="/assets/match-sdk/set-sdk.png" style="width: 100%">

## Restarting Android Studio

Now restart Android Studio and override the function again.  

<img src="/assets/match-sdk/mean.png" style="width: 100%">

You can see the variable names have changed to meaningful ones like sensor, accuracy and event.

## Reference

오준석의 안드로이드 생존코딩 코틀린 편 ( by Junseok Oh / Hanbit Media / 2018.10.01 )
