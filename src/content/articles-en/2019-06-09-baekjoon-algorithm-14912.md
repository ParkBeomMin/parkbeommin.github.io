---
title: "BOJ 14912: Frequency of Digits"
description: "Count how many times the digit d appears in the numbers from 1 to n, by checking each number digit by digit."
---

[Frequency of Digits][14912]

1. The input doesn't tell us how many values there are, so I split the input into the separate variables.
2. We need the number of times d appears in the numbers from 1 to n, so I compare d with the ones digit of each number.
3. To compare every digit with d, I keep dividing each number by 10, 100, 1000, ... and compare the ones digit with d.
4. Every time it equals d, I increase result.


The core code is as follows.
```
for(int i = 1; i <= n; i++) {
	tmp = i;
	while(tmp > 0) {
		if(tmp%10 == d) {
			result++;
		}
		tmp /= 10;
	}
}
```

You can see the full source code [here][solution].


[14912]: https://www.acmicpc.net/problem/14912
[solution]: https://github.com/ParkBeomMin/Algorithm/blob/master/Backjoon/src/B_14912.java
