---
title: "BOJ 17298: Next Greater Element"
description: "Find the next greater element for every number in a sequence using two stacks, one holding the input and one the comparisons."
---

[Next Greater Element][url]

## Understanding the Problem

If the category hadn't been stack, I probably would have tried to solve it by scanning through the sequence..  
We need to find the next greater element, which is defined as **the next greater element of Ai is the leftmost number among the numbers to the right of Ai that are greater than Ai**.
So for [3, 5, 2, 7], the next greater element of 3 is 5, the leftmost number among [5, 2, 7] that is greater than 3.  

## Approach

I read the sequence, piled it onto a stack, and then popped values one at a time and compared them with the numbers in another stack.  
Let's call the stack that took the input the left stack and the other stack the right stack.  
When I pop the first value from the left stack, the right stack is empty, so the answer is -1, and I push the value popped from the left stack onto the right stack.  
Then I pop from the left stack again, pop from the right stack, and compare them.  
If the value in the right stack is greater, that value is the next greater element, and I push the value popped from the right stack and then the value popped from the left stack back onto the right stack, in that order.  
If the value in the right stack is smaller, I discard it and pop from the right stack again to compare.  
Repeating this n times produces the array of next greater elements.

## Core Code

```
for (int i = 0; i < n; i++) {
	int lTmp = lStack.pop();
	if (rStack.isEmpty()) {
		nge[n - i - 1] = -1;
	} else {
		while (!rStack.isEmpty()) {
			int rTmp = rStack.pop();
			if (lTmp < rTmp) {
				nge[n - i - 1] = rTmp;
				rStack.push(rTmp);
				rStack.push(lTmp);
				break;
			} else {
				if (rStack.isEmpty()) {
					nge[n - i - 1] = -1;
					break;
				} else {
					rTmp = rStack.pop();
				}
			}
		}
	}
	rStack.push(lTmp);
}
```

You can see the full source code [here][solution].


[url]: https://www.acmicpc.net/problem/17298
[solution]: https://github.com/ParkBeomMin/BaekJoonAlgorithm/blob/17298/src/Main.java
