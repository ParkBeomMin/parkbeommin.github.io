---
title: "BOJ 2579: Climbing Stairs"
description: "Solving Climbing Stairs with dynamic programming by finding the recurrence for the two ways to reach the last step."
---

[Climbing Stairs][url]

I've only just started solving algorithm problems.. so I'm working through problems sorted by category to get a feel for the problem types..  
Since I already knew this was a dynamic programming problem, I decided to look for the recurrence first.  
The given conditions are

1. You can't step on 3 stairs in a row
2. You can move 1 or 2 steps at a time
3. You must step on the last stair

so when you step on the last stair, there are two possible cases.

1. You came from the previous stair
2. You came from the stair before the previous one

So let's build the recurrence.

1. dp[n] = score[n-1] + score[n] + dp[n-3]
2. dp[n] = score[n] + dp[n-2]

These are the two formulas we get. (score is the score of each stair, dp is the maximum total score.)  

1. Make two arrays of the input size. (One holds each stair's score, the other holds the maximum score when stepping on that stair.)
2. The recurrence doesn't hold for indexes 0 to 2, so calculate those values by hand and fill them in.
3. Put the larger value of the two formulas above into dp[i].
4. Repeat step 3 up to n.
5. Print dp[n-1].


The core code is as follows.
```
result[1] = Math.max(score[1], score[0] + score[1]);
result[2] = Math.max(score[0] + score[2], score[1] + score[2]);
for(int i = 3; i < stairs; i++) {
	result[i] = Math.max(result[i-3] + score[i-1] + score[i], result[i-2] + score[i]);
}
System.out.println(result[stairs-1]);
```

You can see the full source code [here][solution].


[url]: https://www.acmicpc.net/problem/2579
[solution]: https://github.com/ParkBeomMin/Algorithm/blob/master/Backjoon/src/B_2579.java
