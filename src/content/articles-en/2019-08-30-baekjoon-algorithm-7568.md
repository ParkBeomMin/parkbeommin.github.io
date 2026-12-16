---
title: "BOJ 7568: Body Size"
description: "Rank each of N people by body size, given weight and height, by counting how many people are strictly bigger."
---

[Body Size][url]

## Conditions

1. The total number of people N (2 <= N <= 50) is given.
2. Each person's weight (x) and height (y) are given. (10 <= x,y <= 200)
3. If the body sizes of two people A and B are (x,y) and (p,q), and x>p and y>q, we say A's body size is **bigger** than B's.
4. In a group of N people, each person's rank is determined by the number of people with a "bigger body size" than theirs.
5. If k people are bigger than a person, that person's rank is k+1. With ranks decided this way, several people can have the same rank.

## Result

- The body size rank of the people listed in the input

## Approach

- Use a brute-force algorithm and try every case.
1. Compare height and weight across all N people.
2. If there is someone bigger, increase the rank at that position by 1.
3. Ranks start from 1, so add 1 to every rank and print.

## Core Code

```
for (int i = 0; i < N; i++) {
	int weight = arr[i][0];
	int height = arr[i][1];
	for (int j = 0; j < N; j++) {
		if (weight < arr[j][0] && height < arr[j][1]) {
			result[i] = result[i] + 1;
		}
	}
}
for (int i = 0; i < N; i++) {
	System.out.print(result[i]+1 + " ");
}
```

You can see the full source code [here][solution].


[url]: https://www.acmicpc.net/problem/7568
[solution]: https://github.com/ParkBeomMin/BaekJoonAlgorithm/blob/7568/src/Main.java
