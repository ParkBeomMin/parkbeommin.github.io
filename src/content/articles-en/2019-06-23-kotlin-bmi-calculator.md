---
title: "Developing Android Kotlin Apps - BMI Calculator"
description: "A BMI calculator in Android Kotlin using the Anko library, Intent data passing between activities, vector drawables and SharedPreference."
---

## Prerequisites

### Adding the Anko Library

To use the Anko library, insert the code below.  
This example only uses the Anko Commons library.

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
The Anko library is made up of four parts.  
1. Anko Commons : a library that makes intents, dialogs, logs and so on easier to use
2. Anko Layouts : a library for writing Android layouts easily in code
3. Anko SQLite : a library that makes SQLite easy to use
4. Anko Coroutines : a library that makes coroutines easy to use  

### Setting Up Vector Drawables

> build.gradle (Module: app)

To use vector images on devices below version 5.0, insert the code below.

~~~
vectorDrawables.useSupportLibrary = true
~~~

<img src="/assets/vector_drawable.png" width="100%" >



## Creating the Layout

I make one activity that takes the input and another that shows the result.  

I use **Constraint Layout**, which is the newest layout and the current default in Android.  
I use **EditText** to take the weight and the height.  
I use a **Button** to trigger the event that passes the weight and the height to the result screen. 
I use a **TextView** to show the result text.  
I use an **ImageView** to show the result as an image.

For the result images, I create vector images in **Asset Studio**. 

> activity_main.xml

```
<?xml version="1.0" encoding="utf-8"?>
<android.support.constraint.ConstraintLayout
    xmlns:android="http://schemas.android.com/apk/res/android"
    xmlns:app="http://schemas.android.com/apk/res-auto"
    xmlns:tools="http://schemas.android.com/tools"
    android:layout_width="match_parent"
    android:layout_height="match_parent"
    android:padding="8dp"
    tools:context=".MainActivity">


    <EditText
        android:id="@+id/weightEdt"
        android:layout_width="0dp"
        android:layout_height="wrap_content"
        android:inputType="numberDecimal"
        android:hint="@string/weight"
        app:layout_constraintBottom_toTopOf="@+id/heightEdt"
        app:layout_constraintEnd_toEndOf="parent"
        app:layout_constraintStart_toStartOf="parent"
        app:layout_constraintTop_toTopOf="parent"/>

    <EditText
        android:id="@+id/heightEdt"
        android:layout_width="0dp"
        android:layout_height="wrap_content"
        android:inputType="numberDecimal"
        android:hint="@string/height"
        app:layout_constraintBottom_toTopOf="@+id/button"
        app:layout_constraintEnd_toEndOf="parent"
        app:layout_constraintStart_toStartOf="parent"
        app:layout_constraintTop_toBottomOf="@+id/weightEdt"/>

    <Button
        android:id="@+id/button"
        android:layout_width="0dp"
        android:layout_height="wrap_content"
        android:text="@string/click"
        app:layout_constraintBottom_toBottomOf="parent"
        app:layout_constraintEnd_toEndOf="parent"
        app:layout_constraintStart_toStartOf="parent"
        app:layout_constraintTop_toBottomOf="@+id/heightEdt"/>
</android.support.constraint.ConstraintLayout>
```

> activity_result.xml

```
<?xml version="1.0" encoding="utf-8"?>
<android.support.constraint.ConstraintLayout
    xmlns:android="http://schemas.android.com/apk/res/android"
    xmlns:app="http://schemas.android.com/apk/res-auto"
    xmlns:tools="http://schemas.android.com/tools"
    android:layout_width="match_parent"
    android:layout_height="match_parent"
    tools:context=".ResultActivity">

    <ImageView
        android:id="@+id/resultIv"
        android:layout_width="100dp"
        android:layout_height="100dp"
        app:layout_constraintBottom_toTopOf="@+id/resultTv"
        app:layout_constraintEnd_toEndOf="parent"
        app:layout_constraintStart_toStartOf="parent"
        app:layout_constraintTop_toTopOf="parent"
        app:srcCompat="@drawable/ic_sentiment_satisfied_black_24dp"/>

    <TextView
        android:id="@+id/resultTv"
        android:layout_width="wrap_content"
        android:layout_height="wrap_content"
        android:text="TextView"
        app:layout_constraintBottom_toBottomOf="parent"
        app:layout_constraintEnd_toEndOf="parent"
        app:layout_constraintStart_toStartOf="parent"
        app:layout_constraintTop_toBottomOf="@+id/resultIv"/>
</android.support.constraint.ConstraintLayout>
```

## Switching Screens (Intent)

### The Basic Way

~~~
val intent = Intent(this, ResultActivity::class.java)
startActivity(intent)
~~~

### The Anko Commons Way

~~~
startActivity<ResultActivity>()
~~~

*You can clearly see the code gets shorter.*  

Here we need to pass the weight and height values to the result screen, so let's add data passing between activities.  

### The Basic Way - Passing Data

~~~
val intent = Intent(this, ResultActivity::class.java)
intent.putExtra("weight", weightEdt.text.toString())
intent.putExtra("height", heightEdt.text.toString())
startActivity(intent)
~~~

### The Anko Commons Way - Passing Data

~~~
startActivity<ResultActivity>(
        "weight" to weightEdt.text.toString(),
        "height" to heightEdt.text.toString()
)
~~~

Now the result screen has to receive the values.

### Receiving the Values

~~~
val weight = intent.getStringExtra("weight").toInt()
val height = intent.getStringExtra("height").toInt()
~~~

You get them with the **key** you specified when passing the values.

### Setting the Parent Activity

If you set a parent activity, a back button is automatically added to the navigation bar at the top.  

> AndroidManifest.xml

~~~
<activity android:name=".ResultActivity"
    android:parentActivityName=".MainActivity">
</activity>
~~~

<img src="/assets/manifest.png" width="100%" >


## Calculating

Now that we have the weight and the height, we need to calculate the BMI.  

> BMI = weight / (height/100)^2

~~~
val bmi = weight / Math.pow(height / 100.0, 2.0)
~~~

The result text and image should differ depending on the bmi value.

~~~
when {
    bmi >= 35 -> resultTv.text = "고도 비만"
    bmi >= 30 -> resultTv.text = "2단계 비만"
    bmi >= 25 -> resultTv.text = "1단계 비만"
    bmi >= 13 -> resultTv.text = "과체중"
    bmi >= 18.5 -> resultTv.text = "정상"
    else -> resultTv.text = "저체중"
}

when {
    bmi >= 23 -> resultIv.setImageResource(R.drawable.ic_sentiment_very_dissatisfied_black_24dp)
    bmi >= 18.5 -> resultIv.setImageResource(R.drawable.ic_sentiment_satisfied_black_24dp)
    else -> resultIv.setImageResource(R.drawable.ic_sentiment_dissatisfied_black_24dp)
}
~~~

## Saving Data (SharedPreference)

I make the weight and height values stay there when the app is launched again.  

### Saving the Data

The values are saved when you enter them and press the button.  

> MainActivity.kt

~~~
private fun saveData(weight: Int, height: Int) {
    val pref = PreferenceManager.getDefaultSharedPreferences(this)
    val editor = pref.edit()

    editor.putInt("KEY_WEIGHT", weight)
            .putInt("KEY_HEIGHT", height)
            .apply()
}
~~~

### Loading the Data

When the app launches, I load the values.  
The default value is 0.

~~~
private fun loadData() {
    val pref = PreferenceManager.getDefaultSharedPreferences(this)
    val weight = pref.getInt("KEY_WEIGHT", 0)
    val height = pref.getInt("KEY_HEIGHT", 0)

    if( weight != 0 && height != 0) {
        weightEdt.setText(weight.toString())
        heightEdt.setText(height.toString())
    }
}
~~~

## Source Code

[Kotlin_BMI_Calculator][git-url]

## Reference

오준석의 안드로이드 생존코딩 코틀린 편 ( by Junseok Oh / Hanbit Media / 2018.10.01 )


[git-url]: https://github.com/ParkBeomMin/Kotlin_BMI_Calculator