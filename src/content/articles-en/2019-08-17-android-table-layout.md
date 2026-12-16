---
title: "[Android] TableLayout"
description: "How Android's TableLayout works: its structure, the collapseColumns, shrinkColumns and stretchColumns attributes, and layout_column on child widgets."
---


## 0.

In Android, we can build all kinds of screens with the main layouts: LinearLayout, RelativeLayout, and ConstraintLayout.

But if a layout for a specific shape is provided, it would be easier to build, right?

This time, let's look at the table layout, which gives us a table shape.

## 1. Structure

The structure of a table layout is as follows.

```
<TableLayout>
  <TableRow></TableRow>
  <TableRow></TableRow>
  ...
</TableLayout>
```

 <img src="https://postfiles.pstatic.net/MjAxOTA3MjRfMTYz/MDAxNTYzOTQ2NTQwMzEx.ehbF-a5zKKs16GDTMRX-ea84MJ3ZGUSGXgMfvAl3Apog.GW9TPdE5JrlIrCpblZQZp4hdJsv25Hw0iUlMfbpqPIYg.PNG.club1294/image.png?type=w773">

TableLayout wraps everything, and each row inside it is a TableRow.

Then you add the widgets you need inside that row.

## 2. Attributes

Before explaining the attributes, I'll first build a basic table layout and explain by adding attributes one at a time and showing how it changes.

```
<?xml version="1.0" encoding="utf-8"?>
<TableLayout
        xmlns:android="http://schemas.android.com/apk/res/android"
        android:layout_width="match_parent"
        android:layout_height="match_parent">

    <TableRow
            android:layout_width="match_parent"
            android:layout_height="match_parent">
        <Button
                android:text="1"
                android:layout_height="wrap_content"
                android:layout_width="wrap_content"/>
        <Button
                android:text="2"
                android:layout_height="wrap_content"
                android:layout_width="wrap_content"/>
    </TableRow>
    <TableRow android:layout_width="match_parent"
              android:layout_height="match_parent">
        <Button
                android:text="3"
                android:layout_height="wrap_content"
                android:layout_width="wrap_content"/>
        <Button
                android:text="4"
                android:layout_height="wrap_content"
                android:layout_width="wrap_content"/>
    </TableRow>

</TableLayout>
```

<img src="https://postfiles.pstatic.net/MjAxOTA3MjRfMTIg/MDAxNTYzOTQ4MzQ2OTgz.kpGUdeipNxivzCgyxPoS1cKpOMdkh0Sleaxc5C8PkaEg.4qVsZW_6C3OPvYhHr3z_J2dD32FZu50Ci-Nib2PiGLEg.PNG.club1294/image.png?type=w773">

### 2.1 TableLayout Attributes

The video only mentions the stretchColumns attribute, but the official Android docs list two more besides it.

> collapseColumns / shrinkColumns / stretchColumns

You can set these three attributes on a table layout.

All three take column index values.

#### 2.1.1 collapseColumns

collapseColumns removes the specified column.

I set index 0 as the collapseColumns attribute on the table layout tag.

```
<TableLayout
        android:collapseColumns="0"
        xmlns:android="http://schemas.android.com/apk/res/android"
        android:layout_width="match_parent"
        android:layout_height="match_parent">
```

 <img src="https://postfiles.pstatic.net/MjAxOTA3MjRfMjc2/MDAxNTYzOTQ4NTM2ODQ3.L4yAdSkFEBu-Nunx8F6MceeCljSBBD1R2fCFA4NA6oIg.jVdPGkTBR2o-xOnD-q5hNbxTnEGH5_Ds0-TE9C7kb6Yg.PNG.club1294/image.png?type=w773">

You can see the first column is gone.

You can specify several columns as the attribute value.

Separate them with a comma (',').

```
<TableLayout
        android:collapseColumns="0, 1"
        xmlns:android="http://schemas.android.com/apk/res/android"
        android:layout_width="match_parent"
        android:layout_height="match_parent">
```

 <img src="https://postfiles.pstatic.net/MjAxOTA3MjRfMTgy/MDAxNTYzOTQ4NjU1Mzc5.IR2DQUIuHrPbReW9LQS36EjTTahR3DsXPYkyX63YGC0g.CF7xQqP8IkbWbY0fg2buM21HSfbl3hFV9dn6s3WYkwQg.PNG.club1294/image.png?type=w773">

If an attribute value is outside the table's column indexes, it is ignored.

#### 2.1.2 shrinkColumns

shrinkColumns shrinks the specified column.

shrinkColumns shrinks the given index when the content goes off the screen, so I'll explain it with several more buttons added to the basic layout.

I set index 0 as the shrinkColumns attribute on the table layout tag.

```
<TableLayout
        xmlns:android="http://schemas.android.com/apk/res/android"
        android:shrinkColumns="0"
        android:layout_width="match_parent"
        android:layout_height="match_parent">
```

 <img src="https://postfiles.pstatic.net/MjAxOTA3MjRfMjIg/MDAxNTYzOTQ5Mzg1NzQ4.RIseIecXDYjNMpp4-XUBIWi7fY3OdW4-Fyhzu3bPSIEg.kVrVTQbA_B1_olwpHl7rgzek99SRwACXzKMupfsMqKUg.PNG.club1294/image.png?type=w773">

The button in the first column looks like it has disappeared.

That is because the buttons in columns 1 to 5 are still larger than the screen.

Let's specify several columns.

```
<TableLayout
        xmlns:android="http://schemas.android.com/apk/res/android"
        android:shrinkColumns="0, 1, 2"
        android:layout_width="match_parent"
        android:layout_height="match_parent">
```

 <img src="https://postfiles.pstatic.net/MjAxOTA3MjRfNDUg/MDAxNTYzOTQ5NTIyNTkx.0qWmhodZdUmxE2J-Nt5kfqSlMwOlGsOJvyTdwZ7zJ7gg.YCX1iSWdi4a6jbX6Pn68QepqXQJJAZK8d8z2oQCYW4Yg.PNG.club1294/image.png?type=w773">

You can see the columns for the given indexes have shrunk.

If you want to apply it to every column, put '\*'.

```
<TableLayout
        xmlns:android="http://schemas.android.com/apk/res/android"
        android:shrinkColumns="*"
        android:layout_width="match_parent"
        android:layout_height="match_parent">
```

 <img src="https://postfiles.pstatic.net/MjAxOTA3MjRfMTUz/MDAxNTYzOTQ5NjMwNTcz.4UXgUuUkOjtG-KfG83DIqqAp4NtpegzihPfrjLI5cdQg.pU0qQ7Uu0qSrH6cCtz4HsofVO1VsEjoUDEZxGKpxAQ8g.PNG.club1294/image.png?type=w773">

You can see all the columns have shrunk to fit the screen.

#### 2.1.3 stretchColumns

stretchColumns stretches the specified column.

I set index 0 as the stretchColumns attribute on the table layout tag.

```
<TableLayout
        xmlns:android="http://schemas.android.com/apk/res/android"
        android:stretchColumns="0"
        android:layout_width="match_parent"
        android:layout_height="match_parent">
```

 <img src="https://postfiles.pstatic.net/MjAxOTA3MjRfODAg/MDAxNTYzOTQ5OTQ5Nzk0.PNfjklwvoGkftBdZ6bm6bs85VILeEssOoY-0nBMXZfMg.feQI33Fh6DG97hLt1VimQK-86gMlx1cu82N71ImXVK4g.PNG.club1294/image.png?type=w773">

You can see that the column stretches to fit the screen.

Like the other attributes, you can specify several columns,

and like the shrink attribute, put '\*' if you want to apply it to every column.

```
<TableLayout
        xmlns:android="http://schemas.android.com/apk/res/android"
        android:stretchColumns="*"
        android:layout_width="match_parent"
        android:layout_height="match_parent">
```

 <img src="https://postfiles.pstatic.net/MjAxOTA3MjRfMzgg/MDAxNTYzOTUwMDc1ODkz.m9dw-WoF1iQav72IFYIjFhd4BKwAwAdp5MZfUHFVh8Yg.qiey47SEiGhbDAjmhShbZz47Lgkpay_cQLLKeKL7zFUg.PNG.club1294/image.png?type=w773">

### 2.2 Widget Attributes inside a TableLayout

For widgets placed inside a table layout, you can set an attribute called layout_column.

The value of layout_column is likewise a column index, and the widget is placed at that index.

But there is something to watch out for.

If you move a widget that comes earlier in order to a later column, the widgets after it are moved back along with it.

In other words, even if you change the index of a later widget to a value before another widget, it won't be applied.


Let's move button 2 to the 3rd column (index value = 2).

```
<Button
                android:layout_column="2"
                android:text="2"
                android:layout_height="wrap_content"
                android:layout_width="wrap_content"/>
```

 <img src="https://postfiles.pstatic.net/MjAxOTA3MjRfMjEw/MDAxNTYzOTUwNzQwNTQ3.z8Gr-Mb7bvtQLl3mN2n2zAJgtxpYMWBRpdJxop3OltUg.QC_kM58DRn177w2UMcOKHA1Pj2nnRcL1YWOro0UBXpMg.PNG.club1294/image.png?type=w773">

Button 2, which was in column 2, moved to column 3 just fine.

Now let's move button 1 to column 2 (index 1) and set button 2 to column 1 (index 0).

```
<Button
                android:layout_column="1"
                android:text="1"
                android:layout_height="wrap_content"
                android:layout_width="wrap_content"/>
        <Button
                android:layout_column="0"
                android:text="2"
                android:layout_height="wrap_content"
                android:layout_width="wrap_content"/>
```

<img src ="https://postfiles.pstatic.net/MjAxOTA3MjRfMjI0/MDAxNTYzOTU3NjM0ODgw.qmmUifiJs3So_RJotioio4ugRfrv7G_VM6I2x-DbjzEg.d7cDKaAAS0AX0DwSg5fQgyM8eDYaYYb7TZIUO39vOHsg.PNG.club1294/image.png?type=w773">

Button 1 moved fine, but button 2 doesn't work properly.

I think it's because button 1 comes first in order.



## 3. Think About It

<img src="https://postfiles.pstatic.net/MjAxOTA3MjRfMTQx/MDAxNTYzOTU3Nzg4NjU3.-gA2d_wflwGBsYqQBmgXP8MwfIYA9Kf8vfOlU7jmFuMg.vNULTjr02-_2AqCTX2I3mYptSuef9qLspdCSDuqlKz8g.PNG.club1294/image.png?type=w773">

A) I think it would be less convenient to maintain.

With the attributes the table layout provides, it is much easier to get the shape right.

If you build it with a linear layout, you have to modify every single row.
Thank you.

## References

[#boostcourse][ref-url-1]

<!-- [ref-url-1]: "https://www.edwith.org/boostcourse-android/lecture/17050/" -->
