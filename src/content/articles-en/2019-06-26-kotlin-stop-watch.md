---
title: "Developing Android Kotlin Apps - StopWatch"
description: "A stopwatch app in Android Kotlin with FloatingActionButton, timer and runOnUiThread, and lap times added to a ScrollView at runtime."
---

## Prerequisites

### Adding the Design Library

To use FloatingActioinButton, you need to add the design library.  
Insert the following code.

> build.gradle (Module: app)

~~~
implementation 'com.android.support:design:28.0.0'
~~~

<img src="/assets/stop-watch/design_library.png" width="100%" >

### Setting Up Vector Drawables

> build.gradle (Module: app)

To use vector images on devices below version 5.0, insert the code below.

~~~
vectorDrawables.useSupportLibrary = true
~~~

<img src="/assets/vector_drawable.png" width="100%" >

## Creating the Layout

I use **Constraint Layout**, which is the newest layout and the current default in Android.  
I use **TextView** to show the seconds and the milliseconds.  
I use a **Button** to trigger the event that records a lap time. 
I use **FloatingActionButton** to trigger the start, pause and reset events of the stopwatch.  
I use a **ScrollView** to show the recorded lap times.

For the images on the FloatingActionButtons, I create vector images in **Asset Studio**. 

> activity_main.xml

```
<?xml version="1.0" encoding="utf-8"?>
<android.support.constraint.ConstraintLayout
    xmlns:android="http://schemas.android.com/apk/res/android"
    xmlns:app="http://schemas.android.com/apk/res-auto"
    xmlns:tools="http://schemas.android.com/tools"
    android:layout_width="match_parent"
    android:layout_height="match_parent"
    tools:context=".MainActivity">

    <TextView
        android:id="@+id/secondTv"
        android:layout_width="wrap_content"
        android:layout_height="wrap_content"
        android:text="0"
        android:textAppearance="@style/TextAppearance.AppCompat.Large"
        android:textSize="100sp"
        app:layout_constraintBottom_toBottomOf="parent"
        app:layout_constraintLeft_toLeftOf="parent"
        app:layout_constraintRight_toRightOf="parent"
        app:layout_constraintTop_toTopOf="parent"
        app:layout_constraintVertical_bias="0.1"/>

    <TextView
        android:id="@+id/milliSecondTv"
        android:layout_width="wrap_content"
        android:layout_height="wrap_content"
        android:layout_marginStart="8dp"
        android:text="00"
        android:textAppearance="@style/TextAppearance.AppCompat.Large"
        android:textSize="22sp"
        app:layout_constraintBaseline_toBaselineOf="@+id/secondTv"
        app:layout_constraintStart_toEndOf="@+id/secondTv"/>

    <android.support.design.widget.FloatingActionButton
        android:id="@+id/playFab"
        android:layout_width="wrap_content"
        android:layout_height="wrap_content"
        android:layout_marginBottom="16dp"
        android:clickable="true"
        android:tint="@android:color/white"
        app:backgroundTint="@color/colorPrimary"
        app:layout_constraintBottom_toBottomOf="parent"
        app:layout_constraintEnd_toEndOf="parent"
        app:layout_constraintStart_toStartOf="parent"
        app:srcCompat="@drawable/ic_play_arrow_black_24dp"/>

    <android.support.design.widget.FloatingActionButton
        android:id="@+id/refreshFab"
        android:layout_width="wrap_content"
        android:layout_height="wrap_content"
        android:layout_marginBottom="16dp"
        android:layout_marginStart="16dp"
        android:clickable="true"
        app:backgroundTint="@color/colorPrimary"
        android:tint="@android:color/white"
        app:layout_constraintBottom_toBottomOf="parent"
        app:layout_constraintStart_toStartOf="parent"
        app:srcCompat="@drawable/ic_refresh_black_24dp"/>

    <Button
        android:id="@+id/lapBtn"
        android:layout_width="wrap_content"
        android:layout_height="wrap_content"
        android:layout_marginBottom="16dp"
        android:layout_marginEnd="16dp"
        android:text="랩 타임"
        app:layout_constraintBottom_toBottomOf="parent"
        app:layout_constraintEnd_toEndOf="parent"/>

    <ScrollView
        android:layout_width="wrap_content"
        android:layout_height="0dp"
        android:layout_marginBottom="8dp"
        android:layout_marginTop="8dp"
        app:layout_constraintBottom_toTopOf="@+id/lapBtn"
        app:layout_constraintEnd_toEndOf="parent"
        app:layout_constraintStart_toStartOf="parent"
        app:layout_constraintTop_toBottomOf="@+id/secondTv">

        <LinearLayout
            android:id="@+id/lapLayout"
            android:layout_width="match_parent"
            android:layout_height="wrap_content"
            android:orientation="vertical"/>
    </ScrollView>

</android.support.constraint.ConstraintLayout>
```

## Implementing the Timer

### Using timer

This is how to implement a timer in Kotlin.  
A timer is used when you want to repeat an action at a fixed interval.  

~~~
timer(period = 1000) { // every 1 second (1000ms)
    // action to perform
}
~~~

### Updating the UI

As time passes, we need to show the elapsed time to the user.  

In Android, the UI has to be manipulated on the main thread.  
Long-running work is done on a worker thread, which runs behind the scenes.  
You can't touch the UI from a worker thread.  
And since timer runs on a worker thread, it can't touch the UI either.  
So inside timer, you have to use the **runOnUiThread()** method to manipulate the UI.  

~~~
timer(period = 1000) {
    runOnUiThread {
        // UI work
    }
}
~~~

### Starting the Timer

When the timer starts, the image on the start button changes.  
Then the timer runs in units of 0.01 seconds.  
I calculate the seconds and the milliseconds accordingly.  
To manipulate the UI, I set the values on the TextViews inside runOnUiThread.  

~~~
private fun start() {
    playFab.setImageResource(R.drawable.ic_pause_black_24dp)
    timerTask = timer(period = 10) {
        time++
        val sec = time / 100
        val milli = time % 100
        runOnUiThread {
            secondTv.text = "$sec"
            milliSecondTv.text = "$milli"
        }
    }
}
~~~

### Pausing the Timer

Opposite to starting, when the timer is paused the image on the button changes back.  
And if a timer is running, I cancel it.  

~~~
private fun pause() {
    playFab.setImageResource(R.drawable.ic_play_arrow_black_24dp)
    timerTask?.cancel() // if a timer is running, stop it
}
~~~

### Resetting the Timer

I reset every variable used by the timer.

~~~
private fun reset() {
    timerTask?.cancel()
    time = 0
    isRunning = false
    playFab.setImageResource(R.drawable.ic_play_arrow_black_24dp)
    secondTv.text = "0"
    milliSecondTv.text = "00"
    lapLayout.removeAllViews()
    lap = 1
}
~~~

## Recording Lap Times

### Adding Views Dynamically

When the lap button is pressed, a TextView has to be added to the LinearLayout inside the ScrollView.  
You create a TextView object and add it to the layout.  
Use the addView() method on the LinearLayout.  
The first argument is the view to add.  
The first argument alone is enough, but you can also pass a second argument that sets where in the layout the new view goes.  
If you pass 0 as the second argument, the view is always added at the very top of the layout.  

~~~
val textView = TextView(this)
textView.text = "글자"
lapLayout.addView(textView, 0)
~~~

### Showing Lap Times

When the button is pressed to show a lap time, I read the current time.  
Then I create a TextView object and set that time on it.  
Then I add the TextView to the layout.  

~~~
private fun recordLapTime() {
    val lapTime = this.time
    val lapTv = TextView(this)
    lapTv.text = "$lap LAB : ${lapTime / 100}.${lapTime % 100}"

    lapLayout.addView(lapTv, 0) // add the view at the top
    lap++
}
~~~

## Source Code

[Kotlin_Stop_Watch][git-url]

## Reference

오준석의 안드로이드 생존코딩 코틀린 편 ( by Junseok Oh / Hanbit Media / 2018.10.01 )


[git-url]: https://github.com/ParkBeomMin/Kotlin_Stop_Watch