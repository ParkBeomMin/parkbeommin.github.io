---
title: "BOJ 10610: 30"
description: "Build the largest multiple of 30 from the digits of N, or print -1, by checking the multiple-of-3 and multiple-of-10 rules."
---

[30][url]

## Conditions

1. N consists of at most 10^5 digits.
2. N does not start with 0.

## Result

- The largest multiple of 30 that can be made from N / -1 if it can't be made

## Approach

- Decide whether a multiple of 30 can be made, then sort in descending order.
1. Find the rule for being a multiple of 30.
2. Split it into the rule for multiples of 3 and the rule for multiples of 10.
3. Rule for multiples of 3: if the sum of the digits is a multiple of 3, the number is a multiple of 3.
4. Rule for multiples of 10: if the last digit is 0, the number is a multiple of 10.
5. Read n as a String.
6. Make an array that holds the count of each digit from 0 to 9.
7. Split n into single digits and increase the matching entry in the digit count array.
8. Split n into single digits and add them all up.
9. If the count of 0 in the array is 0, or the sum of the digits is not a multiple of 3, print -1.
10. If a multiple of 30 can be made, take digits out of the array starting from the largest to build the result.

The problem isn't very hard..!  
But.. I kept getting a runtime error, and when I looked into why, it seemed that n is so large that trying to read it as an int caused the error. So I read it as a String instead.

## Core Code

```
String n = scan.nextLine();
int[] arr = new int[10];
String result = "";
long sum = 0;
for(int i = 0; i < n.length(); i++) {
	int num = Integer.parseInt(n.substring(i, i+1));
	arr[num]++;
	sum += num;
}
if(arr[0] == 0 || sum % 3 != 0) {
	result = "-1";
}else {
	for(int i = arr.length-1; i >= 0; i--) {
		while(arr[i] > 0) {
			result += i;
			arr[i]--;
		}
	}
}
System.out.println(result);
```

You can see the full source code [here][solution].


[url]: https://www.acmicpc.net/problem/10610
[solution]: https://github.com/ParkBeomMin/Algorithm/blob/master/Backjoon/src/B_10610.java
