---
title: "BOJ 1157: Word Study"
description: "Find the most frequently used letter in a string, ignoring case, and print ? if there is a tie, using a count array."
---

[Word Study][url]

## Understanding the Problem

It's easy to understand.  
Given a string, you just find the letter used most often in it.  
For example, if S=zZa, case doesn't matter, so Z is the most used, appearing twice.  
If there is more than one most-used letter, print ?.  

## Approach

First, the string can have mixed upper and lower case, so it has to be converted to all upper case.  
Then I go through the string, work out which letter each character is, and increase the matching entry in the letter count array.  
Now I find the largest value in the letter count array and its index.  
Since I need to detect when more than one letter is the most used, I look for the largest value again, excluding the index of the largest value.  
If more than one letter is the most used, I print "?", and if there is only one, I add the index of the largest value to 'A', convert it to a character, and print it.

## Core Code

```
for (int i = 0; i < inputString.length(); i++) {
	for (int j = 0; j < alphabetCnt.length; j++) {
		if (inputString.charAt(i) == 'A' + j) {
			alphabetCnt[j]++;
		}
	}
}
for (int i = 0; i < alphabetCnt.length; i++) {
	if (maxCnt < alphabetCnt[i]) {
		maxCnt = alphabetCnt[i];
		maxIndex = i;
	}
}
for (int i = 0; i < alphabetCnt.length; i++) {
	if (maxCnt == alphabetCnt[i] && i != maxIndex) {
		isDuplicated = true;
	}
}
if (isDuplicated) {
	System.out.print("?");
} else {
	System.out.print(Character.toChars('A' + maxIndex));
}
```

You can see the full source code [here][solution].


[url]: https://www.acmicpc.net/problem/1157
[solution]: https://github.com/ParkBeomMin/BaekJoonAlgorithm/blob/1157/src/Main.java
