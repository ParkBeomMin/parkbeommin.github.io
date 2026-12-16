---
title: "BOJ 2217: Rope"
description: "A greedy solution to Rope that finds the maximum weight N ropes can lift by sorting their limits and trying each one."
---

[Rope][url]

## Conditions

1. N ropes are given.
2. Each rope can lift a different weight.
3. If you connect the ropes in parallel, the weight of the object is divided evenly among them.
4. There is only one of each rope.
5. You don't have to use all the ropes.

## Result

- The maximum weight of an object that can be lifted using the ropes

## Approach

- The key is that the same weight is applied to every rope.
1. Sort the maximum weights the ropes can lift.
2. If the first rope sets the limit, the maximum weight = ( weight the first rope can lift ) * ( N ) 
2. If the second rope sets the limit, the maximum weight = ( weight the second rope can lift ) * ( N - 1 )
3. Repeat up to the Nth rope and compare each maximum weight.

## Core Code

```
Arrays.sort(rope);
for(int i = 0; i < N; i++) {
	w = Math.max(w, rope[i]*(N-i));
}
System.out.println(w);
```

You can see the full source code [here][solution].


[url]: https://www.acmicpc.net/problem/2217
[solution]: https://github.com/ParkBeomMin/Algorithm/blob/master/Backjoon/src/B_2217.java
