---
title: "BOJ 2231: Decomposition Sum"
description: "Find the smallest generator of a natural number N by brute force, checking the decomposition sum of every number below N."
---

[Decomposition Sum][url]

## Conditions

1. A natural number N (1 <= N <= 100000) is given.
2. For a natural number M, the decomposition sum of M is M plus the sum of each of its digits.
3. If the decomposition sum of a natural number K is M, then K is a generator of M.
4. If there is no generator, the result is 0.

## Result

- The smallest generator of N.

## Approach

- Use a brute-force algorithm and try every case.
1. Compute the decomposition sum for every number from 1 to N.
2. Compare the decomposition sum with N, and if they are equal, save it as a generator. Then compare it with the previous generator and keep the smaller one.
3. If there is no generator, print 0.

## Core Code

```
for(int i = 0; i < N; i++) {
			int sum = 0;
			if(i / 100000 != 0) {
				sum = i + (i / 100000) + ((i%100000)/10000) + ((i%10000)/1000) + ((i%1000)/100) + ((i%100)/10) + i%10;
			}else if(i / 10000 != 0) {
				sum = i + ((i%100000)/10000) + ((i%10000)/1000) + ((i%1000)/100) + ((i%100)/10) + i%10;
			}else if(i / 1000 != 0) {
				sum = i + ((i%10000)/1000) + ((i%1000)/100) + ((i%100)/10) + i%10;
			}else if(i / 100 != 0) {
				sum = i + ((i%1000)/100) + ((i%100)/10) + i%10;
			}else if( i / 10 != 0) {
				sum = i + ((i%100)/10) + i%10;
			}else {
				sum = i + i%10;
			}
			if(sum == N && result > i) {
				result = i;
			}
		}
		if(result == N) {
			result = 0;
		}
		System.out.print(result);
```

You can see the full source code [here][solution].


[url]: https://www.acmicpc.net/problem/2231
[solution]: https://github.com/ParkBeomMin/BaekJoonAlgorithm/blob/2231/src/Main.java
