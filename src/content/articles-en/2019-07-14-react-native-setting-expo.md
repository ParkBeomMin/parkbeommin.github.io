---
title: "[React Native] Getting Started with React Native - Expo"
description: "Setting up a React Native development environment with Expo CLI on macOS, including the Node upgrade, permission errors, and running the app on a phone."
---


In the [last post][last-posting], I looked into what React Native is.  
Now let's set up the React Native development environment.  
My laptop setup is basically as follows.

> macOS Mojave 10.14.3
> 2.3 GHz Intel core i5
> 8GB 2133 MHz LPDDR3
> Macintosh HD
> intel Iris Plus Graphics 640 1536 MB

## Getting Started

Let's go to the [React Native docs][docs-url] and do what they say.

They say that for web developers, the fastest way is to use a tool called Expo, without installing Xcode or Android Studio separately.  
Apparently you can set up the development environment with Expo CLI and build a React Native app right away. They also say you can develop directly on a site called Snack.

I'm a native developer, so I was going to ignore that advice.. but since I'm learning React Native for a team project, I'll set it up that way.

### Node 10+

The docs say they assume Node version 10 or higher, so I need to check the Node version installed on my laptop.  
Open a terminal window and check the Node version with the following command.

```
node -v
```

<img src="/assets/react-native-setting/node-version.png">

Mine is 8.11.1 right now.  
I need to update it.  
Enter the following commands in the terminal window.

```
sudo npm cache clean -f
sudo npm install -g n
sudo n stable
node -v
```

<img src="/assets/react-native-setting/node-update.png">

Now Node is version 10.16.0.  
Let's go back to the React Native setup.

### Installing Expo CLI

Now we install Expo CLI for React Native development.  
I don't really know yet what the Expo tool is, but it's definitely needed for React Native development.  
Enter the following in the terminal window to install Expo CLI.

```
sudo npm install -g expo-cli
```

<img src="/assets/react-native-setting/expo-cli-install.png">

The installation is done. It took a bit longer than I expected..

### Creating and Running a Project

Let's create a React Native project along with its folder.  
Expo CLI is installed, so we create it with the Expo command.  
The docs tell us to create a project named AwesomeProject.

```
expo init AwesomeProject
cd AwesomeProject
npm start # you can also use: expo start
```

<img src="/assets/react-native-setting/choose-template.png">

It asks me to choose a template.  
I don't really know what they are, but I picked blank, which has the minimum dependencies to run and an empty root component.

<img src="/assets/react-native-setting/name.png">

It asks me to set the initial configuration and press enter.  
I only saw "Please enter" at first and kept pressing the enter key, and it wouldn't move on, so I wondered what was going on...

<img src="/assets/react-native-setting/name2.png">

It wanted me to put a value in the "name" part..  
You just type it and press enter, and it moves on.

<img src="/assets/react-native-setting/err1.png">

Then suddenly a bunch of error messages show up..  
It looks like it tried to create some folder and was refused because of permissions..  
Just in case, I checked, and the project had been created.  
So I moved into the project folder and just tried running it.

<img src="/assets/react-native-setting/confirm-chrome.png">

I figured it wouldn't work because of the error, but the screen above showed up.  
Something is running on port 19002 and it seems to want to show something in the Chrome browser.  
I pressed OK and opened port 19002 in the browser.

<img src="/assets/react-native-setting/err2.png">

It looked like something was coming up.. and then an error message said the project could not be run..

I was flustered, but since it was a permission error, I thought maybe adding sudo when creating the project would help.  
Let's create a project named test.

```
sudo expo init test
```

<img src="/assets/react-native-setting/test-project.png">

Sure enough.. it was created successfully.  
Let's run it again.

<img src="/assets/react-native-setting/err3.png">

I was sure it would work this time.. but it's a permission error again..  
Let's add sudo when running it too.

```
sudo npm start
```

<img src="/assets/react-native-setting/npm-start1.png">

Sure enough, it ran successfully.  
A QR code shows up and I can see an IP address.  
And the screen also appears in the web browser.

<img src="/assets/react-native-setting/npm-start2.png">

It looks like a dashboard where you can manage the project.  
According to the docs, it is the development server.  
Looking at the QR code and the IP address, I guess I need to connect from a mobile device.

<img src="/assets/react-native-setting/qrcode.jpeg">

I scanned the QR code with Bixby Vision and this is what came up.  
I expected the mobile screen to appear, but an IP address came up instead.  
I guess it wants me to connect to that IP address..?

<img src="/assets/react-native-setting/mobile.jpeg">

... What went wrong..  
I think it means I should never expect a mobile screen to show up.

<img src="/assets/react-native-setting/web.png">

Just in case, I tried connecting from the web browser too, but it's the same.

Let's go back to the docs and see the next step.  
Scanning the QR code was right, but it says to install the Expo app.

<img src="/assets/react-native-setting/expo-install.jpeg">

I downloaded it from the Play Store.  
And the phone has to be on the same network as the laptop.

<img src="/assets/react-native-setting/expo-qrcode.jpeg">

When I ran the Expo app, it had a Scan QR Code feature as shown above.  
I scanned the QR code right away.

<img src="/assets/react-native-setting/permit.jpeg">

This time it really seems like it will run.  
It asks for permission to draw over other apps, so I tapped OK and allowed it.

<img src="/assets/react-native-setting/building.jpeg">

Something is in progress at the bottom.  
It is building the JavaScript bundle.

<img src="/assets/react-native-setting/success.jpeg">

It finally ran!  
I guess it shows this because the template is blank.

<img src="/assets/react-native-setting/add-device.png">

In the dashboard-like page in the web browser from earlier, it shows that a device has connected.

Now let's change what is displayed.

<img src="/assets/react-native-setting/open-appjs.png">

When I open the App.js file, I can see the text that was displayed.

<img src="/assets/react-native-setting/modify-appjs.png">

I change this part.

<img src="/assets/react-native-setting/appjs-permit.png">

But again.. it says it needs permission.. Even saving the changed file needs sudo..  
There seems to be something wrong here, but I'll look into it after checking the modified text.

I saved and checked, and nothing changed..  
The docs say the change shows up when you reload the application after editing, so I looked for the reload button, and it was in the status bar.

<img src="/assets/react-native-setting/reload-err.jpeg">

Nothing ever works on the first try..  
Another problem came up.

<img src="/assets/react-native-setting/reload-err2.png">

Every time I press the reload button, a warning like the one above shows up in the terminal window.  
It seems to ask me to run the command below.  
Just in case.. I stopped the running expo development server and started it again, and it works great..  
I don't even need to press the reload button. When I edit and save, the app changes right away.  
<img src="/assets/react-native-setting/modify-success.jpeg">

Even this simple development environment setup took several rounds of fumbling around.. 'ㅁ';

Thank you.

## References

[React Native docs][docs-url]
[Node Update][ref-url-1]

<!-- [last-posting]: "https://parkbeommin.github.io/react-native/react-native-start/"
[docs-url]: "https://facebook.github.io/react-native/docs/getting-started"
[ref-url-1]: "https://velopert.com/1351" -->
