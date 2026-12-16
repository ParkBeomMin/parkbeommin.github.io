---
title: "[DX] Building and Deploying Multiple Projects in Parallel"
description: "How I cut build and deploy time by running two projects in parallel with a shell script and the & operator instead of one after another."
coverAlt: "DX Development"
---


<img src='/assets/dx/banner.png'>

> I'll deploy the PC and M projects to the production server~  
> git pull PC  
> ... PC build ...  
> ... PC deploy ...  
> git pull M ...  
> .........

Our team deploys by running a shell script whose steps run one after another.  
Running a single shell script builds and deploys both projects, which was convenient.  
But M only gets built and deployed after PC is done, so it takes twice as long as building and deploying one project.

## 🔑Can't the two projects be built and deployed at the same time?

If the projects don't have to be built and deployed in order, I figured doing them at the same time could save some time.  
I started from the thought: can't I just run the build in the background?

In shell scripts I use the `&&` operator a lot, which runs the next command only after the previous one has finished.  
There is a similar operator, `&`. The `&` operator runs the previous command in the background and moves on to the next command.

> I can use the `&` operator!

## 🎊Writing a shell script that runs in parallel with &

```
#!/bin/bash

# Run task 1 in the background
task1() {
    # Task 1 command
    sleep 5 # Wait 5 seconds as an example
    echo "작업 1 완료"
}

# Run task 2 in the background
task2() {
    # Task 2 command
    sleep 3 # Wait 3 seconds as an example
    echo "작업 2 완료"
}

# Start task 1
task1 &

# Start task 2
task2 &

# Wait until all background tasks have finished
wait

echo "모든 작업 완료"
```

Make each task a function and run it in the background with the `&` operator.
