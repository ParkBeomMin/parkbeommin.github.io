---
title: "BOJ 15953: Prize Hunter"
description: "Compute the prize money for given ranks in the 1st and 2nd Code Festivals by comparing each rank against the prize tiers."
---

[Prize Hunter][url]

## Conditions

1. The number of hypothetical cases T (1 <= T <= 1000) is given.
2. For each case, the rank in the 1st festival (a) and the rank in the 2nd festival (b) are given. (0 <= a <= 100, 0 <= b <= 64)
3. The prize for each rank and the number of people who get each prize are given for both the 1st and 2nd festivals.

## Result

- The prize money won in each case.

## Approach

- We need to find the prize money each hypothetical rank can receive.
1. For each case, check whether the ranks in the 1st and 2nd festivals win a prize.
2. Add up the prizes from the 1st and 2nd festivals.
3. Print the total prize.

## Core Code

```
for(int i = 0; i < T; i++) {
	int a = input[i][0];
	int b = input[i][1];
	if(a <= 21 && a > 0) {
		if( a == 1) {
			result[i] += first[0];
		}else if( a > 1 && a <= 3 ) {
			result[i] += first[1];
		}else if( a > 3 && a <= 6 ) {
			result[i] += first[2];
		}else if( a > 6 && a <= 10 ) {
			result[i] += first[3];
		}else if( a > 10 && a <= 15 ) {
			result[i] += first[4];
		}else if( a > 15 && a <= 21 ) {
			result[i] += first[5];
		}
	}
	if(b <= 31 && b > 0) {
		if( b == 1) {
			result[i] += second[0];
		}else if( b > 1 && b <= 3 ) {
			result[i] += second[1];
		}else if( b > 3 && b <= 7 ) {
			result[i] += second[2];
		}else if( b > 7 && b <= 15 ) {
			result[i] += second[3];
		}else if( b > 15 && b <= 31 ) {
			result[i] += second[4];
		}
	}
}

for(int i = 0; i < T; i++) {
	System.out.println(result[i]);
}
```

You can see the full source code [here][solution].


[url]: https://www.acmicpc.net/problem/15953
[solution]: https://github.com/ParkBeomMin/BaekJoonAlgorithm/blob/15953/src/Main.java
