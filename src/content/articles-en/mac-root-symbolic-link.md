---
title: "Creating a Folder in the Mac Root Path"
description: "How to create a LOGS folder in the root directory on a Mac, covering the permission problem and the symbolic link workaround."
---


> 🙋🏻‍♂️: Please create a LOGS folder in the root on the mac too.  
> 👨🏻‍💻: I can just run mkdir LOGS, right?

<img src='/images/mac/root-symbolic-link.png'/>

Since mac Catalina, you can't create directories in the root path for security reasons..

You get a Read-only file system error message and nothing gets created.

## 😋 Let's use a symbolic link

Create the LOGS folder under `USERS/{userName}`.

> mkdir LOGS

Now set up the symbolic link.

> vi /etc/synthetic.conf

Open that file and enter the following.

```
LOGS    /Users/{userName}/LOGS
```

The space between LOGS and /Users/{userName}/LOGS must be entered with a tab.

It means /Users/{userName}/LOGS will be treated as LOGS in the root.

Now save it and reboot, and you will see LOGS created in the root.
