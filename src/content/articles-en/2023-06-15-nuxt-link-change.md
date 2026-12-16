---
title: "Changing the target attribute of every a tag at once"
description: "How to change links in Nuxt.js that open in a new window so they navigate in the same page instead, using a small plugin rather than editing every file."
---


> Every link that goes from A to B opens in a new window. Please change all of them to normal page navigation!

If you got a work request like this, how would you handle it?

1. Find all the code and delete target="\_blank".
1. When the DOM is created, find the a tags whose path points to B and change them to target="\_self".

I want to talk about option 2, which takes about 10 lines of code and saves you from going through NN files and editing them one by one.

### Create a plugin file

This approach registers a Nuxt plugin that applies a mixin.  
Create a plugin file called link.js  
and write the code below.

```
import Vue from 'vue';

Vue.mixin({
    mounted() {
        const links = Array.from(document.querySelectorAll('a')).filter((l) => l.getAttribute('href')?.startsWith('/B') && l.target == '_blank');
        links.forEach((link) => {
            link.target = '_self';
        });
    },
});
```

It applies a Vue Mixin globally, so when a Vue component is mounted it finds the a tags that open the B path in a new window and changes their target attribute.  
The attribute has to be changed after the DOM has been drawn for it to take effect properly, so I made this work run in the mounted hook.

### Register the plugin in nuxt.config.js

Now go to nuxt.config.js and register the plugin.

```
module.exports = {
	...
    plugins: [
        { src: '~/plugins/link.js' }
	]
	...
}
```

If you run the page, you can see it works.

### Caveats

In the end I didn't apply this code, and found and fixed all the code by hand instead.  
Changing every tag in bulk is <b>risky</b>, and there could be <b>a conflict if a request later comes in to open some link in a new window again as an exception</b>, so I decided not to use it this time.  
Keep that in mind if you apply it to a real project.
