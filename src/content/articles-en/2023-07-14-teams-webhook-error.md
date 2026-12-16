---
title: "[DX] Getting Error Alerts with a Teams Webhook"
description: "How I set up a Microsoft Teams webhook so server errors show up in a channel right away, including how to mention someone with an Adaptive Card."
coverAlt: "DX Development"
---


<img src='/assets/dx/banner.png'>

> Developer, it looks like page A has an error.  
> I'll check.  
> Internal network > server > find the log

Server errors were handled by returning a 500 status and calling console.error().  
When a site has an error, it is usually a server error, which meant getting onto the server through the internal network to dig through the logs.  
Checking after an error was a hassle, and unless someone was monitoring the server logs, an error could pass unnoticed.

## 🔑Can't we find out the moment an error happens?

Our team communicates through Teams and is used to reacting to Teams notifications, so I thought of using them.  
Teams lets you set up a webhook for each channel.

> I can use a Teams webhook to send an alert whenever an error happens!

## 🎊Adding a Teams webhook to the error handling

```
const axios = require('axios');
const config = require('./config/index.js');

let errorMiddleware = (err, req, res, next) => {
   ...
    if (process.env.NODE_ENV === 'production') {
        teamsWebHook(err.stack);
    }
    console.error(`SERVER ERROR (${new Date().toISOString()}) - ${req.originalUrl}\n${err.stack}`);
    res.status(500).end('Server Error');
};

const teamsWebHook = (errMsg) => {
    try {
        const $axios = axios.create({
            baseURL: config.teamsWebHook,
            headers: {
                'Content-Type': 'application/json',
            },
            timeout: 5000,
        });
        $axios.post('/', {
            type: 'message',
            attachments: [
                {
                    contentType: 'application/vnd.microsoft.card.adaptive',
                    content: {
                        type: 'AdaptiveCard',
                        body: [
                            {
                                type: 'TextBlock',
                                size: 'Large',
                                weight: 'Bolder',
                                text: 'Server Error',
                            },
                            {
                                type: 'TextBlock',
                                text: '<at>mention</at>',
                            },
                            {
                                type: 'TextBlock',
                                text: errMsg,
                                wrap: true,
                            },
                        ],
                        $schema: 'http://adaptivecards.io/schemas/adaptive-card.json',
                        version: '1.0',
                        msteams: {
                            width: 'Full',
                            entities: [
                                {
                                    type: 'mention',
                                    text: '<at>mention</at>',
                                    mentioned: {
                                        id: 'abc@def.com',
                                        name: 'name',
                                    },
                                },
                            ],
                        },
                    },
                },
            ],
        });
    } catch (e) {}
};
...
```

I added a teamsWebHook function to `errorMiddleware`, which used to only leave error logs with console.error(), so that it sends an alert.  
Sending a message through a webhook is simpler in general, but mentions only work with an AdaptiveCard.  
Wrap the part where the mention should appear in `<at></at>`, set type to mention under msteams > entities, and set text to the same string as the mention part (it feels like assigning a value to a variable).  
For mentioned, give the email and name you use in Teams. Mentions are matched by email, so you need to enter the email exactly.  
If you don't set `wrap: true` on a TextBlock, the text gets truncated automatically, so add it.  
You also need `width: 'Full'` under msteams to get a full-width notification.
