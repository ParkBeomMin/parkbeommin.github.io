---
title: "BOJ 1966: Printer Queue"
description: "Find when the mth document gets printed by repeatedly comparing the front document's priority with the rest, using a linked list."
---

[Printer Queue][url]

## Understanding the Problem

First of all, I referred to [here][여기].   
I tried this and that with a queue somehow, but it didn't work out.. sob..  
I still have a long way to go.  
In this problem, you take the priority of the document at the front of the queue, compare it with the other documents, and decide whether to send it to the back or print it, to find out when the mth document is printed.  

## Approach

We compare the priority of the first document with the others and then add or remove items, so I use a linked list.  
While comparing, if the first value has the highest priority, I remove it, and since the elements shift forward by one, I subtract 1 from m. Then I increase the count. If m was 0, I stop comparing and print the count, which tells the print order.  
If the first value doesn't have the highest priority, I add it to the back. The elements shift forward by one here too, so I subtract 1 from m. If m is 0, I change it to the total length minus 1.  

## Core Code

```
while (!queue.isEmpty()) {
	boolean isPriority = true;
	for (int j = 1; j < queue.size(); j++) {
		if (queue.peek() < queue.get(j)) {
			isPriority = false;
			break;
		}
	}
	if (isPriority) {
		cnt++;
		queue.poll();
		if (m != 0) {
			m -= 1;
		}else {
			break;
		}
	} else {
		queue.add(queue.poll());
		if (m == 0) {
			m = queue.size() - 1;
		} else {
			m -= 1;
		}
	}
}
System.out.println(cnt);
```

You can see the full source code [here][solution].


[url]: https://www.acmicpc.net/problem/1966
[solution]: https://github.com/ParkBeomMin/BaekJoonAlgorithm/blob/1966/src/Main.java
[여기]: https://qlyh8.tistory.com/153
