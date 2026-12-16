---
title: "BOJ 1931: Meeting Room Assignment"
description: "A greedy solution to Meeting Room Assignment that sorts meetings by end time to fit the most meetings in one room."
---

[Meeting Room Assignment][url]

## Conditions

1. The start time and end time of each meeting are given.
2. Meetings must not overlap.
3. A meeting cannot be stopped midway.
4. Another meeting can start at the same moment a meeting ends.

## Result

- The maximum number of meetings that can use the room

## Approach

- Sort the meetings by end time in ascending order, then compare them.
1. Sort by end time in ascending order.
2. Compare the previous meeting's end time with the current meeting's start time.
3. If the end time is less than or equal to the start time, increase result by 1.

## Core Code

```
ArrayList<MeetTime> arr = new ArrayList();
for(int i = 0; i < N; i++) {
	arr.add(new MeetTime(scan.nextInt(), scan.nextInt()));
}

Collections.sort(arr);
        
int result = 0;
int prevEnd = 0;
for(MeetTime t:arr) {
    if(prevEnd <= t.getStartTime()) {
            result += 1;
            prevEnd = t.getEndTime();
    }
}
System.out.println(result);
```

You can see the full source code [here][solution].


[url]: https://www.acmicpc.net/problem/1931
[solution]: https://github.com/ParkBeomMin/Algorithm/blob/master/Backjoon/src/B_1931.java
