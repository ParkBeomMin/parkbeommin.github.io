---
title: "Java Variables and Constants"
description: "An introduction to variables and constants in Java: how they differ, how to declare them, and the naming and static conventions for constants."
---


One of the first concepts you meet when you start programming is the **variable**.  

## Variables vs Constants

Variables and constants always come as a pair.

- Variable

A variable is a space whose stored value can change at any time while the program runs.  
In other words, it is a memory space where you can store a value.  
Example) The distance between two points, distance, can change while the program is running.

- Constant

A constant is data that never needs to change once it has been set.  
Example) The value of pi, 3.141592, is stored in the program and never needs to change.

> If the value can change, it is a variable. If it cannot, it is a constant.

## Declaring

To use a variable or a constant, you first have to declare it.  
To declare it, you first decide what kind of data it will hold.  
That kind is called a **data type**.  
Here I will keep it simple and use an integer, a real number, and a string as examples.  
> Integer: int  
Real number: double  
String: String

You declare a variable as **data type + variable name (= initial value);**.
```
int intType;  
int intType = 10;  
double doubleType;  
double doubleType = 10.5;  
String stringType;  
String stringType = "string";
```

You declare a constant as **final + data type + constant name = value;**.  
A constant is declared outside of methods, and since it is a resource shared within the class, you add static.  
By convention, the constant name is an uppercase noun.
```
final static int INT_CONSTANT = 10;  
final static double DOUBLE_CONSTANT = 10.5;  
final static String STRING_CONSTANT = "string";
```
