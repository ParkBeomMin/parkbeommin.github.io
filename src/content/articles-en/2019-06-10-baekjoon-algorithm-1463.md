---
title: "BOJ 1463: Make It 1"
description: "A dynamic programming solution to Make It 1, built bottom-up from small values to large ones."
---

[Make It 1][url]

This is a dynamic programming problem, and I solved it bottom-up. 
Starting from small values and moving to larger ones, you reuse the results you got for the smaller values.
1. Create an array of size input + 1. (To start from 1, array[0] is not used.)
2. When the value is 1 the result is 0, so put 0 in array[1].
3. Put array[i-1] + 1 into array[i].
4. If i is divisible by 2, put the smaller of array[i] and array[i/2]+1 into array[i].
5. If i is divisible by 3, put the smaller of array[i] and array[i/3]+1 into array[i].
6. Repeat steps 3 to 5 up to n.
7. Print array[n].


The core code is as follows.
```
for(int i = 1; i <= n; i++) {
	if(i == 1) {
		result[i] = 0;
	}else {
		result[i] = result[i-1] + 1;
		if(i%2 == 0) {
			result[i] = Math.min(result[i], result[i/2] + 1);
		}
		if(i%3 == 0) {
			result[i] = Math.min(result[i], result[i/3] + 1);
		}
	}
}
System.out.println(result[n]);
```

You can see the full source code [here][solution].


[url]: https://www.acmicpc.net/problem/1463
[solution]: https://github.com/ParkBeomMin/Algorithm/blob/master/Backjoon/src/B_1463.java
