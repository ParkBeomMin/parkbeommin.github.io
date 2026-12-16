---
title: "Blog Makeover EP.2"
description: "I added little touches of fun to the blog: header changes on scroll, a profile image hover effect, animations, a running cat and fireworks, built with Nuxt and TailwindCSS."
coverAlt: "Blog Makeover EP.2"
---


<img src='/images/blog/banner.png'>

> A blog makeover I started because I want a clean blog that suits my taste..!

## 🔑 Little touches of fun

### Header change and image banner change on scroll

<img src='/images/blog/blog-1.gif'>

When you scroll, the header changes color.  
The image banner also scales up as you scroll, which makes it feel more interactive.

### Logo text redrawn as lines on mouse over

<img src='/images/blog/blog-7.gif'>

I made the logo text an svg file so the lines are redrawn when you hover over it.

```html
<svg
    :class="[
        { 'fill-white hover:animate-[stroke_1s_linear]': !isScroll },
        { 'hover:animate-[strokeBlack_1s_linear]': isScroll },
    ]"
    width="180"
    height="100%"
    viewBox="0 0 180 100"
>
    <text
        y="50%"
        :class="`text-xl animate-[${
            isScroll ? 'strokeBlack' : 'strokeBlack'
        }_1s_linear]`"
    >
        Beom Log
    </text>
</svg>
```

```css
text {
    stroke-dasharray: 24px;
}

@keyframes stroke {
    0% {
        stroke: white;
        stroke-width: 1px;
        stroke-dashoffset: 24px;
    }
    70% {
        fill: transparent;
    }
    98% {
        stroke: white;
        stroke-width: 1px;
    }
    100% {
        fill: white;
        stroke-dashoffset: 0px;
    }
}

@keyframes strokeBlack {
    0% {
        stroke: black;
        stroke-width: 1px;
        stroke-dashoffset: 24px;
    }
    70% {
        fill: transparent;
    }
    98% {
        stroke: black;
        stroke-width: 1px;
    }
    100% {
        fill: black;
        stroke-dashoffset: 0px;
    }
}
```

### Profile picture zoom

<img src='/images/blog/blog-2.gif'>

When you hover over the profile picture, it animates and scales up.  
With tailwindCSS you can add animation effects easily.

```html
<img
    class="m-auto w-24 h-24 rounded-full object-cover border-double border-2 border-slate-300 transition duration-500 hover:scale-125"
    src="~/assets/profile.jpg"
    alt="profile"
/>
```

### Counting how long the blog has been running

<img src='/images/blog/blog-3.gif'>

The footer shows how long the blog has been running so far.  
When the page renders, it randomly picks days, hours, minutes or seconds to show, and a bounce effect shows time passing.

```html
<div class="flex">
    <span>{{ timer }}</span>
    <span class="mx-1 animate-[bounce_1s_infinite]">.</span>
    <span class="mr-1 animate-[bounce_1s_infinite_100ms]">.</span>
    <span class="animate-[bounce_1s_infinite_200ms]">.</span>
</div>
```

```js
let diffDay = reactive({
    date: 0,
    hour: 0,
    min: 0,
    sec: 0,
});

const random = Math.floor(Math.random() * 4);
const timer = computed(() => {
    const suffix = ["일", "시간", "분", "초"];
    const diffKeys = Object.keys(diffDay);
    const selectedDiffKey = diffKeys[random] as keyof typeof diffDay;
    return `${diffDay[selectedDiffKey]}${suffix[random]} 동안 운영중`;
});

onMounted(() => {
    setInterval(() => {
        // diffDay = getDate();
        const { date, hour, min, sec } = getDate();
        diffDay.date = date;
        diffDay.hour = hour;
        diffDay.min = min;
        diffDay.sec = sec;
        // console.log(diffDay);
    }, 1000);
});

const getDate = () => {
    const startDate = new Date("2023/08/10 22:30:00");
    const curDate = new Date();
    const diff = curDate.getTime() - startDate.getTime();
    const diffDate = Math.floor(diff / (24 * 60 * 60 * 1000));
    const diffHour = Math.floor(diff / (60 * 60 * 1000));
    const diffMin = Math.floor(diff / (60 * 1000));
    const diffSec = Math.floor(diff / 1000);
    return { date: diffDate, hour: diffHour, min: diffMin, sec: diffSec };
};
```

### Category mouse over effect

<img src='/images/blog/blog-4.gif'>

When you hover over a category filter, it scales up and gets highlighted so it's clearly marked.

```html
<ul class="flex mb-8 flex-wrap">
    <li
        v-for="(category, i) of categoryList"
        :key="`category-${i}`"
        :class="[
                `mr-3 p-1 px-2 rounded-3xl transition duration-500 hover:scale-125 hover:bg-blue-400 hover:text-white`,
                { 'bg-blue-400 text-white': getIsSelected(category) },
            ]"
    >
        <a
            href="javascript:void(0)"
            @click="setCategory({ category }), getPostList()"
        >
            #{{ category }}
        </a>
    </li>
</ul>
```

### A cat that runs along with the scroll position in post details

<img src='/images/blog/blog-5.gif'>

I built the running cat by referring to 1yoouoo's [blog](https://1yoouoo.tistory.com/38).  
It calculates the scroll position and changes the left value to match.

```html
<div
    ref="cat"
    :class="[
            { hidden: !catState.isShow },
            { '-scale-x-50': isScrollDown && !catState.isBack },
            `scale-50 bg-[url(~/assets/cats.png)] bg-no-repeat absolute w-[112px] h-32 animate-[run_1s_steps(10)_infinite]`,
        ]"
></div>
```

```css
@keyframes run {
    0% {
        background-position: 0 0;
    }

    100% {
        background-position: -1120px 0;
    }
}
```

### Fireworks and a toast message when copying

<img src='/images/blog/blog-6.gif'>

I built the fireworks effect by referring to wwendy's [blog](https://wwendy.tistory.com/1005).  
As the fireworks go off, a toast message appears in the bottom right.

```js
import copy from 'copy-to-clipboard';
const shareRef = ref();

const { showToast } = useToast();

let particles: Array<any> = [];
onMounted(() => {
    window.setTimeout(init, 700);
});
const share = () => {
    pop();
    const route = useRoute();
    // console.log(route.fullPath);
    copy(`${window.location.host}${route.fullPath}`);
    showToast({ text: '클립보드에 복사되었습니다.' });
};
const init = () => {
    // for (let i = particles.length - 1; i--; i > -1) {
    for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.style.transform = `translate3d(${p.x}px, ${p.y}px, 1px)`;

        p.x += p.vel.x;
        p.y += p.vel.y;

        p.vel.y += 0.5 * p.mass;
        if (p.y > (shareRef.value as HTMLElement).offsetTop * 2) {
            p.remove();
            particles.splice(i, 1);
        }
    }
    requestAnimationFrame(init);
};

const colors = ['#eb6383', '#fa9191', '#ffe9c5', '#b4f2e1'];
const pop = () => {
    for (let i = 0; i < 150; i++) {
        const p = document.createElement('particule') as any;
        // start position
        p.x = window.innerWidth * 0.5;
        p.y = (shareRef.value as HTMLElement).offsetTop + Math.random() * window.innerHeight * 0.3;
        // velocity ?
        p.vel = {
            x: (Math.random() - 0.5) * 10,
            y: Math.random() * -20 - 15,
        };
        p.mass = Math.random() * 0.2 + 0.8;
        particles.push(p);
        p.style.transform = `translate(${p.x}px, ${p.y}px)`;
        const size = Math.random() * 15 + 5;
        p.style.width = size + 'px';
        p.style.height = size + 'px';
        p.style.background = colors[Math.floor(Math.random() * colors.length)];
        document.body.appendChild(p);
    }
    init();
};
```

## 🎢 To Be Continued..

<img src="/images/blog/to-be-continued.gif">

I'm happy with how the little animation effects fill things in.  
I'll keep running the blog and fill it with more fun things!
