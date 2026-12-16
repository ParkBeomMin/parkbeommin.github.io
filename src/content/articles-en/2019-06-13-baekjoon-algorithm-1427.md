---
title: "BOJ 1427: Sort Inside"
description: "Sort the digits of a given number in descending order by splitting it into an array and using bubble sort."
---

[Sort Inside][url]

## Conditions

1. A number is given.

## Result

- Print the given number's digits in descending order

## Approach

- Split the number into digits, put them in an array, and sort it.
1. Convert the number to a String.
2. Convert each char (one per digit) of the String to an int and put it in an int array.
3. Sort in descending order with bubble sort.

## Core Code

```
int N = scan.nextInt();
String tmp = String.valueOf(N);
int[] result = new int[tmp.length()];
for(int i = 0; i < tmp.length(); i++) {
	result[i] = Character.getNumericValue(tmp.charAt(i));
}
for(int i = 0; i < tmp.length(); i++) {
	for(int j = 0; j < tmp.length()-i-1; j++) {
		if(result[j] < result[j+1]) {
			int tmpInt = result[j];
			result[j] = result[j+1];
			result[j+1] = tmpInt;
		}
	}
}
for(int i = 0; i < tmp.length(); i++) {
	System.out.print(result[i]);
}
```

You can see the full source code [here][solution].


[url]: https://www.acmicpc.net/problem/1427
[solution]: https://github.com/ParkBeomMin/Algorithm/blob/master/Backjoon/src/B_1427.java
