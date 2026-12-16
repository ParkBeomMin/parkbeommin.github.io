---
title: "Web Worker and Service Worker"
description: "Web Worker and Service Worker are background threads that run apart from the browser's main thread. This post covers what each one does and how to use it."
coverAlt: "Web Worker and Service Worker"
---


> Web Worker and Service Worker are both Web APIs.  
> They are technologies for running background tasks in a web application.

<img src="/assets/web/web-worker-and-service-worker.avif">

Source: [web.dev][이미지출처1]

## Web Worker API

> A web worker is a technology that lets you run script operations in a background thread separate from the main execution thread of a web application. By handling heavy work in a separate thread, the main thread (usually the UI thread) can keep running without freezing or slowing down.  
> \- MDN web docs -

### Web Worker helps make web applications more responsive

JavaScript is single-threaded and handles tasks one by one by putting them on the call stack, so it is weak at heavy workloads.

The Web Worker API appeared to cover this weakness at browser runtime. A Web Worker runs in a background thread separate from the main thread, so the main thread isn't blocked and can keep doing other work, which helps keep a web application responsive.

A Web Worker can also talk to the main thread through message passing and send back the results of its work, so it can interact with the rest of the web application.

A Web Worker is also a runtime thread that provides a JavaScript execution environment, so it can do any kind of work. The only catch is that it can't manipulate the DOM directly, and some methods and properties of the window object are unavailable.

## Service Worker API

> A service worker acts as a proxy server between the web application, the browser, and (when available) the network. It was designed for several purposes, among them creating effective offline experiences, intercepting network requests and taking appropriate action depending on whether the network is available, and updating assets on the server. It also provides access to push notifications and the Background Sync API.
> \- MDN web docs -

### Service Worker gives an effective offline experience through caching

A Service Worker is an event-driven worker and exists in the form of a JavaScript file.

It can intercept, modify and control network requests, and through caching it can control things so that the app keeps working in an offline environment.

A Service Worker can't access the DOM, and because it runs in a thread separate from JavaScript's main thread, it doesn't block (no-blocking).

It is designed to work asynchronously, so synchronous APIs such as XHR and Web Storage can't be used in a Service Worker.

JavaScript modules can't be imported dynamically, so they have to be declared in the global scope.

Because a Service Worker can intercept and handle network requests, it could be vulnerable to attacks such as man-in-the-middle attacks, so for security reasons it only works over HTTPS. In some browsers it may not work in private mode either.

## Web Worker vs Service Worker

Both Web Worker and Service Worker are APIs for improving the usability of a web app.  
What they have in common is that they run in an extra thread without blocking the main thread.

You can create several Web Workers within a single page, but a Service Worker can only be used within the scope registered for a single domain.  
A Web Worker's lifetime ends when the web page is closed, but a Service Worker stays alive in the background even after the page is closed.

## References

-   [Blog][참고자료1]
-   [Blog][참고자료4]
-   [MDN Web Worker API][참고자료2]
-   [MDN Service Worker API][참고자료3]

[참고자료1]: https://velog.io/@oneook/Web-Worker%EC%99%80-Service-Worker%EC%97%90-%EB%8C%80%ED%95%B4-%EC%95%8C%EC%95%84%EB%B3%B4%EA%B8%B0
[참고자료2]: https://developer.mozilla.org/en-US/docs/Web/API/Web_Workers_API
[참고자료3]: https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API
[참고자료4]: https://velog.io/@yrnana/Web-Worker%EC%99%80-Service-Worker
[이미지출처1]: https://web.dev/workers-overview/
