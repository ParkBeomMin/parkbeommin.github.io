---
title: "[Android] Getting the Current Time and Calculating Time"
description: "How to get the current time and calculate time differences and offsets on Android with System.currentTimeMillis(), SimpleDateFormat and Date."
---


## currentTimeMillis

We use the currentTimeMillis() function of the System class, an API class that Java provides by default.  
Kotlin, the official Android language, is also JVM based, so you can use it without any problem.

> long currentTimeMillis()

The return type is long.  
The return value is the number of ms from January 1, 1970 to the moment of the call.

## Getting the Current Time

Let's get the current time from the value we get from currentTimeMillis().  
You can easily show it with the SimpleDateFormat class and the Date class.

```
val time = System.currentTimeMillis()
val dateFormat = SimpleDateFormat("yyyy-mm-dd hh:mm:ss")
val curTime = dateFormat.format(Date(time))
```

If you print curTime, the current time is printed in the given format.

## Calculating Time

Now let's apply this a little further.

### Getting a Time Difference

Let's get the difference between the time a task started and the time it ended.  
As an example, we get the time difference between launching the app and pressing a button.

```
override fun onCreate(savedInstanceState: Bundle?) {
    super.onCreate(savedInstanceState)
    setContentView(R.layout.activity_main)

    val startTime = System.currentTimeMillis()

    button.setOnClickListner {
        val clickTime = System.currentTimeMillis()
        val time = (clickTime - startTime) / 1000
        Log.d("TEST", "$time 초 걸림")
    }
}
```

### Getting a Time with an Added Offset

Let's print the time you get when you add some time to the current time.  
As an example, we print the time 30 minutes from now.

```
var reservationTime = System.currentTimeMillis() + 1800000
val dateFormat = SimpleDateFormat("yyyy-mm-dd hh:mm:ss")
val curTime = dateFormat.format(Date(reservationTime))
```

Since the return value of currentTimeMillis() is in milliseconds (ms), I converted 30 minutes to milliseconds and added it.

Thank you.

## References

[https://ra2kstar.tistory.com/123][ref-url-1]
[https://aroundck.tistory.com/10][ref-url-2]

<!-- [ref-url-1]: "https://ra2kstar.tistory.com/123"
[ref-url-2]: "https://aroundck.tistory.com/10" -->
