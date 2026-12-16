---
title: "Getting Started with Android Kotlin - Hello World"
description: "A Hello World app in Android Kotlin using ConstraintLayout, string resources and multi-language support, and the Kotlin Android Extensions."
---


## Creating the Layout

I use **Constraint Layout**, which is the newest layout and the current default in Android.  
I use a **TextView** to show the "Hello World" string.  
I also use a **Button** to change the string and trigger an event.  

The TextView is constrained to the top, left and right of the screen, with a margin on top.  
The Button is constrained to the left, right and bottom of the screen, and its top is constrained to the TextView. 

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
        android:id="@+id/textView"
        android:layout_width="wrap_content"
        android:layout_height="wrap_content"
        android:layout_marginTop="32dp"
        android:text="@string/hello_world"
        app:layout_constraintLeft_toLeftOf="parent"
        app:layout_constraintRight_toRightOf="parent"
        app:layout_constraintTop_toTopOf="parent"/>

    <Button
        android:id="@+id/button"
        android:layout_width="0dp"
        android:layout_height="wrap_content"
        android:text="Button"
        app:layout_constraintBottom_toBottomOf="parent"
        app:layout_constraintEnd_toEndOf="parent"
        app:layout_constraintStart_toStartOf="parent"
        app:layout_constraintTop_toBottomOf="@+id/textView"/>

</android.support.constraint.ConstraintLayout>
```

## Moving Strings into Resources

Look at the text attribute of the TextView in the layout. The string **"@string/hello_world"** is a resource.  
If you don't use a resource, Studio shows a warning on its own.  
It compiles fine either way, but without resources **maintenance** gets harder and **multi-language support** isn't possible.

- How to support multiple languages

Go to res/values/strings/strings.xml in the project.  

```
<resources>
    <string name="app_name">Kotlin_HelloWorld</string>
    <string name="hello_world">Hello World!</string>
</resources>
```

Add the hello_world resource as shown above.  

<img src="/assets/string.png" width="100%" >

Click Open editor to open it.  

<img src="/assets/string2.png" width="100%" >

Click the globe icon and pick a locale.  
A column for that locale is then added to the editor table.  
Enter the matching string in that cell.  

## Kotlin Extension

Kotlin ships with the kotlin-android-extensions library by default.  
In Java you got a view from the layout with the findViewById function, but in Kotlin you can access it directly by its id.  

```
button.setOnClickListener {
    clickNum++
    textView.text = clickNum.toString()
}
```

In the code above, button and textView are the ids of the widgets in the layout.  
As you can see, the code gets a lot shorter.

## Source Code

[Kotlin_HelloWorld][git-url]

## Reference

오준석의 안드로이드 생존코딩 코틀린 편 ( by Junseok Oh / Hanbit Media / 2018.10.01 )


[git-url]: https://github.com/ParkBeomMin/Kotlin_HelloWorld
