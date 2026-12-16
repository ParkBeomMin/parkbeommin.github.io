---
title: "BOJ 2193: Pinary Number"
description: "Count the N-digit pinary numbers by spotting that the counts follow the Fibonacci recurrence, using long to avoid overflow."
---

[Pinary Number][url]

## Conditions

1. It consists only of 0s and 1s.
2. It does not start with 0.
3. 1 cannot appear twice in a row.
4. 1 <= N <= 90

## Result

- The number of N-digit pinary numbers

## Approach

- Find the pattern in how many pinary numbers there are for each N.
1. When N = 1, 1 -> 1 number
2. When N = 2, 10 -> 1 number
3. When N = 3, 100, 101 -> 2 numbers
4. When N = 4, 1000, 1001, 1010 -> 3 numbers
5. From this, we can see that when N is 2 or more, the number always starts with 10.
6. Looking at N = 4, the last 2 digits of 10**00**, 10**01**, 10**10** match the last 2 digits for N = 3 and for N = 2.
7. When N = 5, 10**000**, 10**001**, 10**010**, 10**100**, 10**101** -> 5 numbers

So, dp[n] = dp[n-1] + dp[n-2]

Also, since N goes up to 90, the result goes beyond the range of an int (because the recurrence is Fibonacci!!).

## Core Code

```
long[] result = new long[N+1];
result[0] = 0;
result[1] = 1; // n = 1, 1
for(int i = 2; i <= N; i++) {
	result[i] = result[i-1] + result[i-2];
}
System.out.println(result[N]);
```

You can see the full source code [here][solution].


[url]: https://www.acmicpc.net/problem/2193
[solution]: https://github.com/ParkBeomMin/Algorithm/blob/master/Backjoon/src/B_2193.java
