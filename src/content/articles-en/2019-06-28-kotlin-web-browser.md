---
title: "Android Kotlin Development - WebBrowser"
description: "Building a simple web browser app in Kotlin: Anko setup, WebView settings, option and context menus, and implicit intents."
---

## Initial Setup

### Adding the Anko Library

To use the Anko library, add the following code.  
In this example, I only use the Anko Commons library.

> build.gradle (Module: app)

~~~
ext.anko_version = '0.10.8'
~~~

<img src="/assets/anko_project.png" width="100%" >

> build.gradle (Project)

~~~
implementation "org.jetbrains.anko:anko-commons:$anko_version"
~~~

<img src="/assets/anko_app.png" width="100%" >


- What is the Anko library?

A library developed by JetBrains that makes writing code more convenient.  
Anko consists of four libraries.  
1. Anko Commons : a library that makes intents, dialogs, logs and so on easy to use
2. Anko Layouts : a library for writing Android layouts easily in code
3. Anko SQLite : a library that makes SQLite easy to use
4. Anko Coroutines : a library that makes coroutines easy to use 

### Adding the Internet Permission

On Android, when you do something that needs a specific permission, you have to add that permission.  
Since we need to show web pages in a WebView, we add the internet permission.  

> AndroidManifest.xml

~~~
<uses-permission android:name="android.permission.INTERNET" />
~~~

<img src="/assets/web-browser/internet.png" width="100%" >

### Allowing http Connections

Starting with Android 9 (API level 28), the stricter network security policy may restrict http connections.  
So we add code to allow them.  

> AndroidManifest.xml

~~~
android:usesCleartextTraffic="true"
~~~

<img src="/assets/web-browser/http.png" width="100%" >

## Building the Layout

I use **Constraint Layout**, the newest layout and the current default on Android.  
I use an **EditText** to take the url address.  
I use a **WebView** to show the web page.  

Additionally, set the imeOptions attribute of the EditText to actionSearch.  
The enter icon on the keyboard will change.

<img src="/assets/web-browser/layout.png" width="100%" >

## Showing a Web Page

### Basic WebView Setup

When you use a WebView, there are always two basic settings to make.  

1. Turn on the javaScriptEnabled feature.
2. Set a WebViewClient class.  

You need to turn on javaScriptEnabled for the JavaScript on the web page to work.  
You need to set a WebViewClient class for the page to be shown in the WebView.  
If you don't, the built-in web browser will run instead.

To load a web page, use the loadUrl() method.  

~~~
webView.apply {
    // Set up so that JavaScript works properly
    settings.javaScriptEnabled = true
    // Set up so that the page is shown in the WebView instead of launching the built-in web browser
    webViewClient = WebViewClient()
}

webView.loadUrl("https://www.google.com")
~~~

### Handling the Keyboard Search (Enter) Button

When you type a url into the EditText and press the search button, the page should go to that url.  
So we need to fire an event on the keyboard's search button so that the web page navigates.   

setOnEditorActionListener is called every time the EditText is selected and a character is typed.  
It takes three arguments: the view that reacted, the action Id, and the event. Arguments you don't use can be replaced with _.

~~~
// Called every time the EditText is selected and a character is typed
urlEdt.setOnEditorActionListener { _, actionId, _ -> // view that reacted, action ID, event
    if (actionId == EditorInfo.IME_ACTION_SEARCH) {
        webView.loadUrl(urlEdt.text.toString())
        true
    } else {
        false
    }
}
~~~

### Overriding the Back Button

By default, pressing the back button closes the app.  
But on a web page, pressing the back button usually takes you back to the previous page.  
So to override the back button event, we override the onBackPressed() method and write the code there.  

~~~
override fun onBackPressed() {
    if (webView.canGoBack()) {
        webView.goBack()
    } else {
        super.onBackPressed()
    }
}
~~~

## Using Menus

### Using an Option Menu

The menu shown in the top toolbar is called an option menu.  

To use an option menu, follow these steps.  

1. Prepare a menu resource.
2. Override the onCreateOptionsMenu() method, attach the menu, and return true.
3. Override the onOptionsItemSelected() method and write the event for when a menu item is selected.

To create a menu resource, you first need a menu directory.  
Right-click res > New > Android Resource Directory.  
Change the Resource type to menu and press OK.  

Now create the menu resource in the menu directory.  
Right-click the menu directory > New > Menu resource file.  
Set the File name. (In this example I used main.)  

> main.xml

~~~
<?xml version="1.0" encoding="utf-8"?>
<menu xmlns:app="http://schemas.android.com/apk/res-auto"
      xmlns:android="http://schemas.android.com/apk/res/android">

    <item android:title="검색 사이트">
        <menu
            >
            <item
                android:id="@+id/action_google"
                android:title="구글"/>
            <item
                android:id="@+id/action_naver"
                android:title="네이버"/>
            <item
                android:id="@+id/action_daum"
                android:title="다음"/>
        </menu>
    </item>
    <item android:title="개발자 정보">
        <menu
            >
            <item
                android:id="@+id/action_call"
                android:title="전화하기"/>
            <item
                android:id="@+id/action_send_text"
                android:title="문자보내기"/>
            <item
                android:id="@+id/action_email"
                android:title="이메일 보내기"/>
        </menu>
    </item>
    <item
        android:id="@+id/action_home"
        android:icon="@drawable/ic_home_black_24dp"
        android:title="Home"
        app:showAsAction="ifRoom"/>
</menu>
~~~

The code is as above, but it may be more convenient to build it by drag and drop in the design tab.  
The home item has the showAsAction attribute, which decides whether it is shown in the toolbar or not.  

- showAsAction attribute
1. never : never show it outside the overflow menu.
2. ifRoom : show it in the toolbar if there is room.
3. always : always show it.
4. withText : show the text together with the icon.
5. collapseActionView : combined with an action view, you can make a collapsible menu.

Now the menu resource is done, so we need to set the option menu and handle the events.  

To set the option menu, override the onCreateOptionsMenu() method and use the inflate() method of the menuInflater object.  
You have to return true for it to recognize that there is an option menu.  

~~~
override fun onCreateOptionsMenu(menu: Menu?): Boolean {
    menuInflater.inflate(R.menu.main, menu)
    return true
}
~~~

Events for each menu item are handled by overriding the onOptionsItemSelected() method.  

~~~
override fun onOptionsItemSelected(item: MenuItem?): Boolean {
    when (item?.itemId) {
        R.id.action_google, R.id.action_home -> {
            webView.loadUrl("http://google.com")
            return true
        }
        R.id.action_naver -> {
            webView.loadUrl("http://naver.com")
            return true
        }
        R.id.action_daum -> {
            webView.loadUrl("http://daum.com")
            return true
        }
        R.id.action_call -> {
            val intent = Intent(Intent.ACTION_DIAL)
            intent.data = Uri.parse("tel:010-2434-7280")
            if (intent.resolveActivity(packageManager) != null) {
                startActivity(intent)
            }
            return true
        }
        R.id.action_send_text -> {
            sendSMS("010-0000-0000", webView.url)
            return true
        }
        R.id.action_email -> {
            email("club20608@gmail.com", "Good Site!", webView.url)
            return true
        }
    }
    return super.onOptionsItemSelected(item)
}
~~~

### Using a Context Menu

A context menu is a menu shown when you long-press a specific view.  
It works the same way as an option menu, only the methods you override are different.  

Create a menu resource file. (In this example I named it context.)

> context.xml

~~~
<?xml version="1.0" encoding="utf-8"?>
<menu xmlns:android="http://schemas.android.com/apk/res/android">
    <item
        android:id="@+id/action_share"
        android:title="페이지 공유"/>
    <item
        android:id="@+id/action_browser"
        android:title="기본 브라우저에서 열기"/>
</menu>
~~~

Override the onCreateContextMenu() method to set the context menu.  
Unlike the option menu, it has no return value.  
Instead, you have to call registerForContextMenu() inside onCreate(), passing the view that will get the context menu.  

~~~
override fun onCreateContextMenu(menu: ContextMenu?, v: View?, menuInfo: ContextMenu.ContextMenuInfo?) {
    super.onCreateContextMenu(menu, v, menuInfo)
    menuInflater.inflate(R.menu.context, menu)
}
~~~

~~~
// Set the target view for the context menu
registerForContextMenu(webView)
~~~

Now override the onContextItemSelected() method to implement the events.  
~~~
override fun onContextItemSelected(item: MenuItem?): Boolean {
    when (item?.itemId) {
        R.id.action_share -> {
            share(webView.url)
            return true
        }
        R.id.action_browser -> {
            browse(webView.url)
            return true
        }
    }
    return super.onContextItemSelected(item)
}
~~~

## Using Implicit Intents

The example has features like making a call, sending an SMS, and sending an email, and each of them brings up an activity that can do the job.  
We didn't write those activities ourselves, but Android has predefined intents like these, which is what makes these features possible.  
These predefined intents are called implicit intents.  

Implementing various features with implicit intents can take a fair amount of code, but we use the Anko library.  

1. Making a call : makeCall(phone number)
2. Sending a text : sendSms(phone number, [text])
3. Opening in a web browser : browse(url)
4. Sharing a string : share(text, [subject])
5. Sending an email : email(recipient address, [subject], [body])

Anything in [] is optional.

## Source Code

[Kotlin_Web_Browser][git-url]

## References

오준석의 안드로이드 생존코딩 코틀린 편 ( by Junseok Oh / Hanbit Media / 2018.10.01 )
[Fixing the exception on android http connections (ERR CLEARTEXT NOT PERMITTED)][refer-url]

[git-url]: https://github.com/ParkBeomMin/Kotlin_Web_Browser
[refer-url]: https://developside.tistory.com/85
