---
title: "BOJ 2206: Break Walls and Move"
description: "Find the shortest path across an n by m map where you may break one wall, using BFS with a three-dimensional visited array."
---

[Break Walls and Move][url]

## Understanding the Problem

The problem asks for the **shortest distance** from (0, 0) to (n-1, m-1) on an n*m map.  
So we should use a **bfs algorithm**, right?!  
**But! The thing to watch out for here is that you can break a wall once and move through it.**  
You have to keep this in mind when solving the problem.  

## Approach

As in an ordinary bfs problem, I use a queue, put visited points in the queue, and move up, down, left and right to decide.  
The key in this problem is that you can break a wall once, so the shortest distance has to be split into two cases.  

1. Moved after breaking a wall once
2. Moved without breaking a wall  

To know whether a path has broken a wall or not, I declare the visited array as a 3-dimensional array.  
That way we can consider both cases above.  

## Core Code

```
static void bfs(int[][] maze, int n, int m) {
	int[] dx = { -1, 1, 0, 0 };
	int[] dy = { 0, 0, -1, 1 };
	int answer = -1;
	int distance = 0;
	boolean[][][] visited = new boolean[n][m][2]; // a last index of 0 means we got here without breaking a wall!
	Queue<Point> queue = new LinkedList<>();
	queue.offer(new Point(0, 0, 1, false));
	visited[0][0][0] = true;
	while (!queue.isEmpty()) {
		Point tmp = queue.poll();
		int x = tmp.x;
		int y = tmp.y;
		boolean b = tmp.isCracked;
		distance = tmp.distance;
		if (x == n - 1 && y == m - 1) {
			answer = distance;
			break;
		}
		for (int i = 0; i < 4; i++) {
			int nx = x + dx[i];
			int ny = y + dy[i];
			if (nx < 0 || nx >= n || ny < 0 || ny >= m) {
				continue;
			}
			if (maze[nx][ny] == 1) {
				if (!b && !visited[nx][ny][1]) { // break the wall
					queue.offer(new Point(nx, ny, distance + 1, true));
					visited[nx][ny][1] = true;
				}
			} else {
				if (!b && !visited[nx][ny][0]) { // move without breaking a wall
					queue.offer(new Point(nx, ny, distance + 1, b));
					visited[nx][ny][0] = true;
				}
				if (b && !visited[nx][ny][1]) { // move after having broken a wall
					queue.offer(new Point(nx, ny, distance + 1, b));
					visited[nx][ny][1] = true;
				}
			}
		}
	}
	System.out.println(answer);
}
```

You can see the full source code [here][solution].


[url]: https://www.acmicpc.net/problem/2206
[solution]: https://github.com/ParkBeomMin/BaekJoonAlgorithm/blob/2206/src/Main.java
