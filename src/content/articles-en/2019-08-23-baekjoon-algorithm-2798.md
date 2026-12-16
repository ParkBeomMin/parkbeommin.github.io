---
title: "BOJ 2798: Blackjack"
description: "Pick 3 of N cards so the sum is as close to M as possible without exceeding it, solved by brute force over all triples."
---

[Blackjack][url]

## Conditions

1. N (3 <= N <= 100) cards are given.
2. The dealer calls out a number M (10 <= M <= 300,000).
3. Only cases where 3 cards with a sum not exceeding M can be found are given.

## Result

- The sum of 3 cards that is as close to M as possible without exceeding it.

## Approach

- Use a brute-force algorithm and try every case.
1. Sort the cards.
2. Pick the first 3 cards and compute the sum. After that, swap one card at a time and compute the sum again.
2. If the sum is less than or equal to M and greater than or equal to the previously chosen sum, replace the result.

## Core Code

```
int result = 0;
		for(int i = 0; i < N-2; i++) {
			for(int j = i+1; j < N-1; j++) {
				for(int k = j+1; k < N; k++) {
					int sum = card[i] + card[j] + card[k];
					if(sum <= M && result <= sum) {
						result = sum;
					}
				}
			}
		}
```

You can see the full source code [here][solution].


[url]: https://www.acmicpc.net/problem/2798
[solution]: https://github.com/ParkBeomMin/BaekJoonAlgorithm/blob/2798/src/Main.java
