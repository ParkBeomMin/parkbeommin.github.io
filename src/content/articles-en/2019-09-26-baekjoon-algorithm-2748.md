---
title: "BOJ 2748: Fibonacci Number 2"
description: "Compute the nth Fibonacci number for n up to 90, using long so the result doesn't overflow."
---

[Fibonacci Number 2][url]

## Conditions

1. n is a natural number less than or equal to 90.
2. The 0th Fibonacci number is 0 and the 1st is 1. From the 2nd onward, each is the sum of the two preceding Fibonacci numbers.
3. As a formula, Fn = Fn-1 + Fn-2 (n>=2).

## Result

- The nth Fibonacci number.

## Approach

- Use the formula given in the problem as it is.
- One thing to watch out for is that n goes up to 90, so you have to be careful about the data type.

## Core Code

```
long[] dp = new long[n+1];
dp[0] = 0;
dp[1] = 1;
for(int i = 2; i <= n; i++) {
	dp[i] = dp[i-1] + dp[i-2];
}
System.out.print(dp[n]);
```

You can see the full source code [here][solution].


[url]: https://www.acmicpc.net/problem/2748
[solution]: https://github.com/ParkBeomMin/BaekJoonAlgorithm/blob/2748/src/Main.java
