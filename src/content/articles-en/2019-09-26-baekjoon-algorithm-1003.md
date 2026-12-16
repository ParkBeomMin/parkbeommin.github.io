---
title: "BOJ 1003: Fibonacci Function"
description: "Count how many times 0 and 1 are called when computing the nth Fibonacci number, using DP instead of slow recursion."
---

[Fibonacci Function][url]

## Conditions

1. n is a natural number less than or equal to 40.
2. The 0th Fibonacci number is 0 and the 1st is 1. From the 2nd onward, each is the sum of the two preceding Fibonacci numbers.
3. As a formula, Fn = Fn-1 + Fn-2 (n>=2).

## Result

- How many times 0 and 1 are each called when computing the nth Fibonacci number.

## Approach

- If you use the code given in the problem as it is, it's recursive, so you get a time limit exceeded.
- The number of calls to 0 and 1 also follows the same pattern as computing Fibonacci numbers.

## Core Code

```
for (int j = 0; j <= num; j++) {
	if(j == 0) {
		dp_zero[j] = 1;
		dp_one[j] = 0;
	}else if(j == 1) {
		dp_zero[j] = 0;
		dp_one[j] = 1;
	}else {
		dp_zero[j] = dp_zero[j-1] + dp_zero[j-2];
		dp_one[j] = dp_one[j-1] + dp_one[j-2];	
	}			
}
System.out.println(dp_zero[num] + " " + dp_one[num]);
```

You can see the full source code [here][solution].


[url]: https://www.acmicpc.net/problem/1003
[solution]: https://github.com/ParkBeomMin/BaekJoonAlgorithm/blob/1003/src/Main.java
