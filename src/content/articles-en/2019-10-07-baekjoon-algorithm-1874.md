---
title: "BOJ 1874: Stack Sequence"
description: "Decide whether a given sequence can be built by pushing 1 to n onto a stack and popping, and print the push/pop operations."
---

[Stack Sequence][url]

## Understanding the Problem

When I first saw the problem, I thought, what is this even saying..  
I hadn't read the problem properly, you see..  
Only after carefully reading the phrase **by putting the numbers from 1 to n into a stack and popping them out in a row** did the problem make sense.  
So the problem is to decide whether the sequence given in the input can be made by pushing the numbers 1 to n onto a stack and popping them.  
Looking at example 1, the sequence [4, 3, 6, 8, 7, 5, 2, 1] has to be completed.  
If you push 1 to 4 onto the stack, it looks like this. ([1, 2, 3, 4])
If you pop twice here, the stack becomes ([1, 2]) and the sequence becomes [4, 3].  
You just repeat this until the sequence is complete.  

## Approach

I declared an array to hold the sequence, and compared the number in the array with the number to be pushed onto the stack to decide whether to push or pop.  
For example, if the first number in the array is 4 and the numbers to push start from 1, then 1 to 4 are less than or equal to the first number in the array, so I push them.  
The next number is 5, which is greater than the first number 4 in the array, so I pop and increase the array index.  
I repeat this process, and if the popped number doesn't match the number at the current array index, I use a flag to record that the sequence can't be made.  

## Core Code

```
for (int i = 0; i < n; i++) {
	if (num <= arr[i]) {
		stack.push(num);
		num++;
		i--;
		result.add("+");
	} else {
		int popNum = stack.pop();
		if(popNum != arr[i]) {
			isRight = false;
		}
		result.add("-");
	}
}
if (isRight) {
	for (int i = 0; i < result.size(); i++) {
		System.out.println(result.get(i));
	}
} else {
	System.out.print("NO");
}
```

You can see the full source code [here][solution].


[url]: https://www.acmicpc.net/problem/1874
[solution]: https://github.com/ParkBeomMin/BaekJoonAlgorithm/blob/1874/src/Main.java
