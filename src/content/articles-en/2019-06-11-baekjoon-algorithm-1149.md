---
title: "BOJ 1149: RGB Street"
description: "Find the minimum cost to paint every house red, green or blue with no two neighbors sharing a color, using DP."
---

[RGB Street][url]

## Conditions

1. Each house is painted red, green, or blue.
2. Neighboring houses cannot be painted the same color.

## Result

- The minimum cost to paint all the houses

## Approach

- Find the minimum cost when the nth house is red, when it is green, and when it is blue.
1. dp[n, r] = min(dp[n-1, g], dp[n-1, b]) + price[n, r]
2. dp[n, g] = min(dp[n-1, r], dp[n-1, b]) + price[n, g]
3. dp[n, b] = min(dp[n-1, g], dp[n-1, r]) + price[n, b]

## Core Code

```
for(int i = 0; i < house_num; i++) {
	if(i == 0) {
		result[i][0] = price[i][0];
		result[i][1] = price[i][1];
		result[i][2] = price[i][2];				
	}else {
		result[i][0] = Math.min(result[i-1][1], result[i-1][2]) + price[i][0];
		result[i][1] = Math.min(result[i-1][0], result[i-1][2]) + price[i][1];
		result[i][2] = Math.min(result[i-1][1], result[i-1][0]) + price[i][2];
	}
}
System.out.println(Math.min(result[house_num-1][0], Math.min(result[house_num-1][1], result[house_num-1][2])));
```

You can see the full source code [here][solution].


[url]: https://www.acmicpc.net/problem/1149
[solution]: https://github.com/ParkBeomMin/Algorithm/blob/master/Backjoon/src/B_1149.java
