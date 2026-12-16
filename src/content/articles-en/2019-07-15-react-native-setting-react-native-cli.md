---
title: "[React Native] Getting Started with React Native - React Native CLI"
description: "Setting up React Native with the React Native CLI on macOS and Android: installing dependencies, the Android SDK, environment variables, and fixing build errors."
---


In the [last post][last-posting], I looked at setting up the React Native development environment with Expo.  
I thought I could just keep developing with Expo, but after reading a bit more, Expo lets you set up the environment and start quickly, yet it has limits compared to the React Native CLI. So let's look at setting things up with the React Native CLI.  
My laptop setup is basically as follows.

> macOS Mojave 10.14.3
> 2.3 GHz Intel core i5
> 8GB 2133 MHz LPDDR3
> Macintosh HD
> intel Iris Plus Graphics 640 1536 MB

## Getting Started

Let's go to the [React Native docs][docs-url] and do what they say.

I installed Expo last time, so I'll skip the Expo section and look at the part that says "If you are familiar with native development".

They say that if Xcode or Android Studio is installed, the setup is done in a few minutes.  
I have both installed, but I've hardly ever used Xcode, so I'll go with Android Studio.

The installation differs a bit depending on your development OS and the target platform.  
I'll pick macOS and Android for now and follow the instructions.

### Installing dependencies

The docs say Node, Watchman, the React Native command line interface, JDK, and Android Studio must be installed.  
The docs walk you through installing them with Homebrew, using the following commands.

```
brew install node
brew install watchman
brew tap AdoptOpenJDK/openjdk
brew cask install adoptopenjdk8
npm install -g react-native-cli
```

Node must be version 8.3 or higher.  
Watchman is a tool made by Facebook that watches for file system changes. They recommend installing it for better performance.  
JDK must be version 8 or higher.

I already upgraded Node to 10.16.0 during the Expo setup last time, so I'll skip it and install Watchman, JDK, and the React Native CLI.

<img src="/assets/react-native-cli-setting/watchman.png">

After installing watchman, this error shows up.  
But it kindly tells you what to do, so I just copy and paste it.

<img src="/assets/react-native-cli-setting/jdk1.png">
<img src="/assets/react-native-cli-setting/jdk2.png">

The JDK installation is done too.  
Now once the React Native CLI is installed, all the installs are finished.  
I put sudo in front when installing the React Native CLI.

<img src="/assets/react-native-cli-setting/install-react-native-cli.png">

Now all the required installs are done.

### Android SDK

To develop React Native apps, the Android SDK is required to be the Pie version.  
I follow the docs to install the SDK.

<img src="/assets/react-native-cli-setting/install-sdk.png">
<img src="/assets/react-native-cli-setting/install-sdk2.png">

Click show package details at the bottom right, check the right items, and install them.

Then I set up the environment variables as the docs say.  
Open a terminal window, open the .bash_profile file, and add the code below.

```
export ANDROID_HOME=$HOME/Library/Android/sdk
export PATH=$PATH:$ANDROID_HOME/emulator
export PATH=$PATH:$ANDROID_HOME/tools
export PATH=$PATH:$ANDROID_HOME/tools/bin
export PATH=$PATH:$ANDROID_HOME/platform-tools
```

<img src="/assets/react-native-cli-setting/set-bash-profile.png">

Now the environment variables are set up too.

### Creating a Project

Now let's create a project with react-native-cli.

```
react-native init AwesomeProject
```

<img src="/assets/react-native-cli-setting/cocoapod.png">

When creation finishes, it asks whether to install cocoapod, which is needed for iOS development. Enter y and let the installation go on, and the creation is done.

### Running the Project

I use an Android smartphone, so I won't use a virtual machine.  
Move into the project folder and run the project with the command below.

```
react-native run-android
```

<img src="/assets/react-native-cli-setting/err1.png">

An error..  
It looks like an error related to the Android environment variables, so what went wrong..?  
It turns out the SDK installation had not finished properly.  
Even after installing it and trying again, the error was not resolved..
Let's check whether the environment variables were set properly.  
I opened .bash_profile and it's set just as the docs say.  
Then is the path wrong..?

<img src="/assets/react-native-cli-setting/confirm-sdk-path.png">

I went into the SDK manager and checked the SDK path, and it doesn't seem wrong..

<img src="/assets/react-native-cli-setting/empty-path.png">

I printed it with echo and nothing comes out..

Let's read the docs once more.. in case I missed something..

> Type source $HOME/.bash_profile to load the config into your current shell. Verify that ANDROID_HOME has been added to your path by running echo $PATH.

No way.. it says you have to load the changed settings with the command below..

```
source $HOME/.bash_profile
```

<img src="/assets/react-native-cli-setting/path.png">

Now the settings are in place..!  
I ran it again right away and got another error..

<img src="/assets/react-native-cli-setting/err2.png">

But it looks a bit different.  
The SDK path seems to be printed a bit strangely.

Just in case, I created the project again.  
Same result, of course..  
What is the problem..

I searched for the error and fixed it by following [this][ref-url-1]!!

<img src="/assets/react-native-cli-setting/import-project.png">

First, launch Android Studio and import the React Native project.

<img src="/assets/react-native-cli-setting/sync.png">

Then sync it.

<img src="/assets/react-native-cli-setting/solution.png">

Then an error message shows up.  
It says there is a problem with the SDK path..  
If you click the part in blue, it fixes the error for you!!

Now go back to the terminal window and enter the commands below.

```
react-native start
react-native run-android
```

<img src="/assets/react-native-cli-setting/start.png">
<img src="/assets/react-native-cli-setting/run-android.png">

The docs said you only need react-native run-android, but for me I had to start a kind of server with react-native start.

<img src="/assets/react-native-cli-setting/finish.jpeg">

Then it shows up on the device like this!!

That was my setup full of fumbling around..

Thank you.

## References

[React Native docs][docs-url]

<!-- [last-posting]: "https://parkbeommin.github.io/react-native/react-native-setting-expo/"
[docs-url]: "https://facebook.github.io/react-native/docs/getting-started"
[ref-url-1]: "https://stackoverflow.com/questions/32634352/react-native-android-build-failed-sdk-location-not-found" -->
