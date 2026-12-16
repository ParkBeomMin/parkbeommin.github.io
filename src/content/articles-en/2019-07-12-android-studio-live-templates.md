---
title: "[Android Studio] Live Templates to Save Time"
description: "How to use Android Studio Live Templates to generate code from your own keywords, with a walkthrough of adding a keyword for xml layouts."
---


## Live Templates

If you use the Live Templates feature in Android Studio well, it can noticeably speed up development and improve your working environment.  
Live Templates isn't unique to Android Studio. I hear most IDEs have it.  
I only found out about it recently..

Live Templates means generating a block of code from a keyword that you define.

One of the most annoying things in Android development was findViewById, but I got rid of that chore when I started using Kotlin.  
But since ConstraintLayout came out, adding all those constraints has been a hassle.  
Now let's use Live Templates to cut down on that work!!

## TODO

On a Mac, click the top left of Android Studio and open Preferences (Command + ,).

When the Preferences window opens, search for live in the search box.  
Live Templates then shows up, as in the picture below.  
<img src="/assets/live-templates/live-templates-1.png" >

We are going to add a keyword, so click the + button on the right and choose Live Template.

<img src="/assets/live-templates/live-template-2.png" >

Now enter the keyword in abbreviation.  
Fill in Description and Template text as well.  
Then click Define at the bottom.

<img src="/assets/live-templates/live-templates-3.png" >

The keyword we are creating will be used in xml, so check xml.

<img src="/assets/live-templates/live-templates-4.png">

Now go back to an xml file and type the keyword. You can see it shows up as an autocomplete suggestion.

<img src="/assets/live-templates/live-templates-5.png" >

From here you can build other keywords too and develop more conveniently. :smile:

Of course it also works in Kotlin and Java, not only in xml.  
In code you can use several variables, and for those you can refer to the [documentation][ref-url-1] provided by JetBrains.

Thank you.

## Reference

[https://family-gram.tistory.com/293][ref-url-2]

<!-- [ref-url-1]: "https://www.jetbrains.com/help/idea/template-variables.html"
[ref-url-2]: "https://family-gram.tistory.com/293" -->
