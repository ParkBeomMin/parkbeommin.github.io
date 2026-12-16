---
title: "[Android] Making a Widget"
description: "How to make an Android home screen widget, covering its restrictions, the layout, provider metadata, an AppWidgetProvider class and the manifest entries."
---


## What Is a Widget?

In Android, "widget" can mean widgets like TextView and EditText, or the widgets shown on the phone's home screen.  
Here I'll explain the latter.

The official documentation says a widget **gathers the most important data and features of an app in one place so you can use them right from the home screen**.

There are generally four kinds of widgets.

1. Information widget
2. Collection widget
3. Control widget
4. Hybrid widget

There are also restrictions when you build a widget.

- Gestures

Only **touch** and **vertical swipe** are possible.  
Horizontal swipe is not allowed because it overlaps with the gesture for switching between home screens.  
These days you can swipe vertically on the home screen to see all apps, and I'm not sure whether that case is taken into account.. The official documentation doesn't mention it yet, so I guess it's possible.

- Components and layouts

A widget's layout is based on RemoteViews, so not every kind of layout is possible.

The available layouts are **FrameLayout, LinearLayout, RelativeLayout and GridLayout**.

Components are limited too.

The available components are **AnalogClock, Button, Chronometer, ImageButton, ImageView, ProgressBar, TextView, ViewFlipper, ListView, GridView, StackView and AdapterViewFlipper**.

## Making a Widget

To make a widget, you go through the following steps.

1. Create the widget layout
2. Create the widget properties (meta data)
3. Create a ProviderClass that extends the AppWidgetProvider class
4. Register the widget and the receiver in AndroidManifest

After these four steps you have a widget.  
But it turns out recent Android Studio can do all four steps at once with New > Widget > AppWidget.  
For this post, though, I'll go through the four steps one by one.

### Creating the Widget Layout

You create it the same way as an ordinary layout file.

> res/layout > New > Layout Resource File

One thing to watch out for is the widget restrictions on components and layouts.  
At first I didn't know the restrictions existed and used Constraint Layout, and I kept having problems with the widget setup... ㅠ  
I named the file widget.xml.  
And I'll show two buttons.

> widget.xml

```
<?xml version="1.0" encoding="utf-8"?>
<LinearLayout
    xmlns:android="http://schemas.android.com/apk/res/android"
    xmlns:app="http://schemas.android.com/apk/res-auto"
    xmlns:tools="http://schemas.android.com/tools"
    android:layout_width="match_parent"
    android:layout_height="match_parent"
    android:orientation="horizontal">

    <Button
        android:id="@+id/button"
        android:layout_width="0dp"
        android:layout_height="wrap_content"
        android:layout_marginStart="16dp"
        android:layout_marginTop="16dp"
        android:layout_weight="1"
        android:text="Button" />

    <Button
        android:id="@+id/button2"
        android:layout_width="0dp"
        android:layout_height="wrap_content"
        android:layout_marginEnd="16dp"
        android:layout_marginTop="16dp"
        android:layout_weight="1"
        android:text="Button" />
</LinearLayout>
```

### Creating the Widget Properties (meta data)

You need to create a file that describes the widget's properties.  
The properties include **minimum width and height, update interval, initial layout, resize mode and so on**.

The unit for minimum width and height is dp. Widgets are laid out in cells, so the formula for the minimum value for a given number of cells is as follows.

> (number of cells \* 74) - 2

The update interval is how often onUpdate() gets called.  
The minimum is 30 minutes (86400000 milliseconds), and even if you set a smaller value, it ends up as 30 minutes.  
If you want to update more often than every 30 minutes, you can add a button that lets the user request an update, or use AlarmManager with the intent delivered as AppWidgetManager.ACTION_APPWIDGET_UPDATE.

The layout may change when onUpdate() is called, so you set an initial layout.

The resize mode specifies whether the widget can be resized horizontally and vertically.

There are other properties too, but they aren't required, so please refer to the documentation.

> widget_provider.xml

```
<?xml version="1.0" encoding="utf-8"?>
<appwidget-provider
    android:initialLayout="@layout/widget"
    android:minWidth="146dp"
    android:minHeight="72dp"
    android:updatePeriodMillis="86400000"
    android:resizeMode="horizontal|vertical"
    xmlns:android="http://schemas.android.com/apk/res/android" />
```

### Creating a ProviderClass That Extends AppWidgetProvider

Now create a class file that extends AppWidgetProvider to manage the widget's behavior and lifecycle.  
Then override the following methods.

- onEnabled() : called when a widget is first created, and only the first time for the same widget
- onUpdate() : called to refresh the widget on its update interval, and also when the widget is first attached to the screen (if you set up a separate Configuration activity, it is not called on the first attach)
- onDeleted() : called when the user removes the widget
- onDisabled() : called when the last instance of the widget is removed
- onReceive() : a general broadcast receiver, called when the widget is attached and when it is deleted

> WidgetProvider.kt

```
package com.beomji.parkbeommin.soundreservation

import android.app.PendingIntent
import android.appwidget.AppWidgetManager
import android.appwidget.AppWidgetProvider
import android.content.Context
import android.content.Intent
import android.media.AudioManager
import android.net.Uri
import android.support.v4.content.ContextCompat.getSystemService
import android.util.Log
import android.widget.RemoteViews


class WidgetProvider : AppWidgetProvider() {
    private val MY_ACTION = "android.action.MY_ACTION"

    //    called to refresh the widget on its update interval
    override fun onUpdate(context: Context?, appWidgetManager: AppWidgetManager?, appWidgetIds: IntArray?) {
        super.onUpdate(context, appWidgetManager, appWidgetIds)
        appWidgetIds?.forEach { appWidgetId ->
            val views: RemoteViews = addViews(context)
            appWidgetManager?.updateAppWidget(appWidgetId, views)
        }
    }

    override fun onReceive(context: Context?, intent: Intent?) {
        super.onReceive(context, intent)
        var action = intent?.action
        if (action == MY_ACTION) {
            // TODO
        }
    }

    //    called when a widget is first created, and only the first time for the same widget
    override fun onEnabled(context: Context?) {
        super.onEnabled(context)
    }

    //    called when the last instance of the widget is removed
    override fun onDisabled(context: Context?) {
        super.onDisabled(context)
    }

    //    called when the user removes the widget
    override fun onDeleted(context: Context?, appWidgetIds: IntArray?) {
        super.onDeleted(context, appWidgetIds)
    }

    private fun setMyAction(context: Context?): PendingIntent {
        val intent = Intent(MY_ACTION)
        return PendingIntent.getBroadcast(context, 0, intent, PendingIntent.FLAG_UPDATE_CURRENT)
    }

    private fun buildURIIntent(context: Context?): PendingIntent {
        val intent = Intent(Intent.ACTION_VIEW).setData(Uri.parse("http://parkbeommin.github.io"))
        return PendingIntent.getActivity(context, 0, intent, 0)
    }

    private fun addViews(context: Context?): RemoteViews {
        val views = RemoteViews(context?.packageName, R.layout.widget)
        views.setOnClickPendingIntent(R.id.button, setMyAction(context))
        views.setOnClickPendingIntent(R.id.button2, buildURIIntent(context))
        return views
    }
}
```

In the code above, I build the layout with RemoteViews and add click events to the buttons.  
For button, I made a custom action. When the button is clicked, an event is sent as a broadcast, and onReceive receives and handles it. (In this case, the background policy changed from Oreo onwards, so it has to be implemented a bit differently. I'll add that later.)  
button2 takes you to a website.

### Registering the Widget and Receiver in AndroidManifest

Now everything is ready, and we need to register it in the manifest.

> AndroidManifest.xml

```
<?xml version="1.0" encoding="utf-8"?>
<manifest xmlns:android="http://schemas.android.com/apk/res/android"
          package="com.beomji.parkbeommin.soundreservation">

    <application
        android:allowBackup="true"
        android:icon="@mipmap/ic_launcher"
        android:label="@string/app_name"
        android:roundIcon="@mipmap/ic_launcher_round"
        android:supportsRtl="true"
        android:theme="@style/AppTheme">
        <activity android:name=".MainActivity">
            <intent-filter>
                <action android:name="android.intent.action.MAIN"/>

                <category android:name="android.intent.category.LAUNCHER"/>
            </intent-filter>
        </activity>

        <receiver
            android:name=".WidgetProvider">
            <intent-filter>
                <action android:name="android.appwidget.action.APPWIDGET_UPDATE"/>
                <action android:name="android.action.MY_ACTION"/>
            </intent-filter>

            <meta-data
                android:name="android.appwidget.provider"
                android:resource="@xml/widget_provider"/>
        </receiver>
    </application>
</manifest>
```

That completes it. Now add the widget to your home screen and check that it works.

Thank you.

## Reference

[https://developer.android.com/guide/topics/appwidgets/overview][ref-url-1]
[http://klutzy.nanabi.org/android-design-ko/patterns/widgets.html][ref-url-2]
[https://tech.wanted.co.kr/android/2018/02/12/android-widget.html][ref-url-3]
[https://arabiannight.tistory.com/entry/%EC%95%88%EB%93%9C%EB%A1%9C%EC%9D%B4%EB%93%9CAndroid-App-widget%EC%9D%84-%EB%A7%8C%EB%93%A4%EC%96%B4-%EB%B3%B4%EC%9E%90-2][ref-url-4]

<!-- [ref-url-1]: "https://developer.android.com/guide/topics/appwidgets/overview"
[ref-url-2]: "http://klutzy.nanabi.org/android-design-ko/patterns/widgets.html"
[ref-url-3]: "https://tech.wanted.co.kr/android/2018/02/12/android-widget.html"
[ref-url-4]: "https://arabiannight.tistory.com/entry/%EC%95%88%EB%93%9C%EB%A1%9C%EC%9D%B4%EB%93%9CAndroid-App-widget%EC%9D%84-%EB%A7%8C%EB%93%A4%EC%96%B4-%EB%B3%B4%EC%9E%90-2" -->
