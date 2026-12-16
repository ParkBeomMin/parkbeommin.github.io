---
title: "BOJ 11053: Longest Increasing Subsequence"
description: "Find the length of the longest increasing subsequence of a sequence with DP, comparing each element with those before it."
---

[Longest Increasing Subsequence][url]

## Understanding the Problem

First of all, I referred to [here][여기].   
A sequence is given, and the problem is to find the length of the longest among its increasing subsequences.  

## Approach

Go through the numbers in the array and find the length of the longest increasing subsequence.  
For index 0 there is only one element, so I initialize dp[0] = 1.  
Every dp[1~n] can also have at least 1, so I initialize them to 1 too.  
Now for index 1, the sequence has to be increasing, so I compare index 0 and index 1.  
If the value at index 1 is larger and dp[1] is less than dp[0] + 1, then dp[1] = dp[0] + 1.  
The condition that dp[1] must be less than dp[0] + 1 is there because the values must keep increasing when we compare indexes.  

## Core Code

```
dp[0] = 1;
for(int i = 1; i < n; i++) {
	dp[i] = 1;
	for(int j = 0; j < i; j++) {
		if(arr[i] > arr[j] && dp[i] < dp[j] + 1) {
			dp[i] = dp[j] + 1;
		}
	}
	result = Math.max(result, dp[i]);
}
System.out.print(result);
```

You can see the full source code [here][solution].


[url]: https://www.acmicpc.net/problem/11053
[solution]: https://github.com/ParkBeomMin/BaekJoonAlgorithm/blob/11053/src/Main.java
[여기]: https://www.acmicpc.net/board/view/42010
