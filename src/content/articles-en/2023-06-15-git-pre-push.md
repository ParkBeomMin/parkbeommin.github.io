---
title: "[GIT] Setting Up a Push Policy"
description: "How to use a git pre-push hook to stop pushes with an unchanged version, which break the build in an automated Jenkins build environment."
---


> Teammate: We brought Jenkins into this project for automatic build and deployment. Just note that pushing with the same version causes an error, so please remember to change the version before you push!

A teammate recently improved our deployment setup a lot, so a push alone now triggers a build and deployment.  
But if you push with the same package version, the build fails, so they also asked us to be careful when pushing.  
I kept forgetting to bump the version before pushing, so I looked for a way to block the push when the version hasn't changed, and found out that you can set up a git push policy.

You just create a file named pre-push in the .git/hooks directory and write a script in it.

### Creating the pre-push file

Create the pre-push file like this.

```
cd .git/hooks
echo > pre-push // touch pre-push
```

Open the pre-push file and write the following script.

```
#!/bin/bash

# Get the version field from package.json.
current_version=$(node -pe "require('./package.json').version")

# Get the branch currently being worked on.
current_branch=$(git rev-parse --abbrev-ref HEAD)

# Get the version in package.json on the remote repository.
remote_version=$(git show origin/${current_branch}:package.json | awk -F'"' '/"version"/{print $4}')

# Block the push if the version has not changed.
if [ "$current_version" == "$remote_version" ]; then
  echo "Error: package.json version has not been updated."
  exit 1
fi

```

### Trying git push

If you try to push without changing the version, you will see an error message like this.

<img src="/assets/git/pre-push.png">
