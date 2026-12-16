---
title: "BOJ 11052: Buying Cards"
description: "Find the maximum amount to pay for N cards sold only in card packs, using a DP recurrence over the pack sizes."
---

[Buying Cards][url]

## Conditions

1. Cards can only be bought in the form of card packs.
2. Even a pack with fewer cards contains more high-grade cards if it costs more.
3. There are N kinds of card packs in total: a pack with 1 card, a pack with 2 cards, ... a pack with N cards.

## Result

- The maximum amount you have to pay to get N cards

## Approach

- Find the cases for buying N cards and turn them into a formula.
1. Buy the pack with 1 card, then buy N-1 more cards.
2. Buy the pack with 2 cards, then buy N-2 more cards.
3. Buy the pack with N cards, then buy N-N more cards.

So, dp[n] = cardPackPrice[n] + dp[n-i]

## Core Code

```
for(int i = 1; i <= N; i++) {
	for(int j = 1; j <= i; j++) {
		result[i] = Math.max(result[i], result[i - j] + price[j]);
	}
}
System.out.println(result[N]);
```

You can see the full source code [here][solution].


[url]: https://www.acmicpc.net/problem/11052
[solution]: https://github.com/ParkBeomMin/Algorithm/blob/master/Backjoon/src/B_11052.java
