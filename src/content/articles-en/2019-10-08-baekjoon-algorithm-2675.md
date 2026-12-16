---
title: "BOJ 2675: Repeat the String"
description: "Repeat each character of a string S exactly R times and print the result, built with substring and nested loops."
---

[Repeat the String][url]

## Understanding the Problem

It's easy to understand.  
Given a string S and a repeat count R, you just print each character of S repeated R times.  
For example, if S=ABC and R=3, AAABBBCCC should be printed.

## Approach

I went through the characters of the string, cut each one out with substring, and appended it to the result string R times.

## Core Code

```
static String makeRepeatString(String s, int n) {
	String result = "";
	for(int i = 0; i < s.length(); i++) {
		for(int j = 0; j < n; j++) {
			result += s.substring(i, i+1);
		}
	}
	return result;
}
```

You can see the full source code [here][solution].


[url]: https://www.acmicpc.net/problem/2675
[solution]: https://github.com/ParkBeomMin/BaekJoonAlgorithm/blob/2675/src/Main.java
