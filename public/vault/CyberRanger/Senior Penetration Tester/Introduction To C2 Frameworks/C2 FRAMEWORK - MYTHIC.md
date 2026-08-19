## **INTRODUCTION**

**Mythic** is a command & control framework used for red team operations. The main goal of this tool is to provide quality of life improvements to operators, improve the maintainability of agents, have customizations, and give data analytics and data modeling to the operators. The framework uses a web panel to do the operations and for back-end used docker containers and a python server to handle the requests.

The GitHub URL of this framework is here: **https://github.com/its-a-feature/Mythic**

## **LAB ACCESS GUIDELINES**

To support the completion of this scenario, you are provided with a Kali VM that can be used for receiving reverse connections.

Browser-based access is provided via the web service for GUI and ssh service for web shell.

|**VM**|**IP**|**Username**|**Password**|
|---|---|---|---|
|Kali|192.168.125.200|kali|password|
|Windows|192.168.125.150|administrator|Mythicadmin555|

For VPN access steps see the Rules section.

## **MYTHIC USAGE & ATTACK**

Mythic is built in the Python3 language. Let's open the kali box with web proxy and open the web browser. I have already installed mythic framework.

Type this URL in the browser to show the mythic login page: **https://127.0.0.1:7443/new/login**

The following output from this image should be the same on your screen.

![](https://cdn.cyberranges.com/public/user/62ac2d5124b42e0007457cb5/6a97f00c_mythiclogin1.png)

The default username for mythic is **mythic_admin** and then the password is generated on a file named **env** which is inside the mythic installation folder on the kali home directory. This can be accessed by running the following command in a terminal on the kali machine (Note: in this instance Mythic is installed in the home directory of the kali user):

`cat Mythic/.env | grep ADMIN`

![](https://cdn.cyberranges.com/public/user/62ac2d5124b42e0007457cb5/6a420890_mythic.png)

In this case, I have saved the login credentials so you can just click the login button and you will be logged on to the framework via the web browser.

Once you log in you will be welcomed to a dashboard that looks like the image below:

![](https://cdn.cyberranges.com/public/user/62ac2d5124b42e0007457cb5/a436163f_mythicoverviiew.png)

You can see that there is a guide to the framework itself starting with the header **Welcome To Mythic** and below another header shows the agent/c2 overview list.

In our case is **an apollo** agent listed.

In the right part of the framework, you have 3 icons: **settings & logout**, **help documentation**, and **event feed**. After the **event feed**, there is the name of the operator we are logged in as, which in our case is mythic_admin as shown in the screenshot below.

![](https://cdn.cyberranges.com/public/user/62ac2d5124b42e0007457cb5/74be8faf_rightpanelicons.png)

On the **settings icon** (number 1) you can either log out from this operator or you can click the **user managemen**t button to create new operators, assign them admin roles or modify the existing operator, and an option to delete any operator profile.

On **help documentation** (number 2) is the documentation that this framework gives it. **Event feed** (number 3) is the events that happen and you can see them on this icon.

Mythic has 3 agents :

- Apollo
    
- Poseidon
    
- Apfell
    

I have installed apollo because we have a windows target and apollo is an agent for Windows OS. Poseidon is for Linux and Mac OS so if you want to access a Linux or a mac machine you need the Poseidon agent installed while Apfell is an agent built on javascript automation only for Mac OS.

Since the target is using Windows we will use the apollo agent and we will build a payload with it. Before we build the payload, we go to the left **menu** and click it.

Then under **Services** click **payload types** as in the image below**.**

![](https://cdn.cyberranges.com/public/user/62ac2d5124b42e0007457cb5/2b3ba6c0_leftmenu.png)

This is how the payload types page looks.

![](https://cdn.cyberranges.com/public/user/62ac2d5124b42e0007457cb5/3ac398f7_payloadtypespage.png)

Here we have again only apollo installed and more information about it like building info or documentation about this agent. On the right side of this page, we have c2 profiles. Now c2 profiles mean the profile that we will use when building payload. There are some profiles listed below :

- HTTP
    
- SMB
    
- TCP
    
- WebSocket
    
- DNS
    
- dynamic HTTP
    

I have installed 3 of them (http, smb, tcp) but you can install more if you want, you can follow the installation procedure as per the documentation on agents and profiles here: https://docs.mythic-c2.net/installation

What does a c2 profile do in mythic? I will be taking the HTTP profile as an example. It simply provides a way to get HTTP messages and forward them to the Mythic server. This profile includes:

- Kill Dates
    
- Sleep Intervals
    
- Custom Headers
    
- Proxy Information
    
- Support for SSL
    

Ok now that we know this, we go again to the left menu, and under **Create** click **create payload.** The following output will be shown to you:

![](https://cdn.cyberranges.com/public/user/62ac2d5124b42e0007457cb5/c3ee8fcd_createpayload.png)

Since we only have the apollo agent installed, it only shows Windows on the target operating system, but if we would have more agents installed we would choose here what type of OS will be the target. So just click the **next** button in this case.

After this, we will choose the payload type agent as apollo in our case and the formats output file. We have two types of formats: **winexe** and **shellcode**. We will choose **winexe** means executable format.

![](https://cdn.cyberranges.com/public/user/62ac2d5124b42e0007457cb5/15b99b13_agentandformattype.png)

Click the **Next** button again. The next page is the built-in commands page. This will look like the image below:

![](https://cdn.cyberranges.com/public/user/62ac2d5124b42e0007457cb5/c6bf077e_bultincommandspage.png)

The left side tab contains the **available commands** that you can use to input into the agent. Mythic allows us to choose what types of commands we want to include or if we want to include all of them we can just click the first arrow as in the image below on number 1 highlighted with green.

![](https://cdn.cyberranges.com/public/user/62ac2d5124b42e0007457cb5/90b8f054_choosecommands.png)

If you want to include one or some of them you just tick them on their box for each command that you want to include and then click the second arrow as in the above image (number 2 highlighted).

If you change your mind you can do the other 2 arrows below and they can exclude the commands from the list so they are not inbuilt into the implant that is compiled. If you need the commands added later you can use the **load** command to then load the necessary command functionality into the agent that calls back.

Now scroll down and type the **next** button. The next page will be selecting the c2 profile.

![](https://cdn.cyberranges.com/public/user/62ac2d5124b42e0007457cb5/aa66c200_selectc2profiles.png)

We are going to choose the HTTP profile. So turn it on and some other options will be shown directly after you turned on this profile.

![](https://cdn.cyberranges.com/public/user/62ac2d5124b42e0007457cb5/ec677f4f_optionsofhttpprofile.png)

On the **Callback Hos**t parameter, the default URL is **domain.com**.We need to change this to our kali IP. So after the execution of the payload on the target we can take back the connection and will go through this HTTP profile. This field is very important, if you leave it in default, no connection back will happen.

![](https://cdn.cyberranges.com/public/user/62ac2d5124b42e0007457cb5/58390aa3_ipkaliprofile.png)

Follow the URL that I have input as in the image above and the other options leave it as default. Scroll down to the end and click the **next** button.

Ok, the last page for the payload creation has come. Here you can give it the name of the payload you want and the description of it like I'm doing it on the image below.

![](https://cdn.cyberranges.com/public/user/62ac2d5124b42e0007457cb5/674e8b47_payloaddescription.png)

Click **create payload** button at the end. Now the payload will start to build and should be ready in under 1 minute.

But in our case it will not work because the kali VM does not have network access to the WAN network as our scenario is in a private network with no internet access. Since mythic uses docker containers in the back end, the server that communicates for building the payload will not work because it requires some packages there should have access to the internet. This means if you install mythic framework in your local machine it will work building payloads perfectly as long as your local machine has internet access.

I have built an example payload which is shown with a green color download button and is accessible by clicking on the **payload** icon as shown in the image below with an arrow and you should be able to access it.

![](https://cdn.cyberranges.com/public/user/62ac2d5124b42e0007457cb5/2f497f47_payloadtab.png)

The one you are trying to build will show with a red triangle because we don't have internet access in the kali VM and the build will fail.

What we will do now is download the **apollo.exe** file that has a green color sign (the one that I have highlighted). It will save the file in the downloads directory.

Open the folder and then a terminal and type the following command:

```
python -m http.server
```

This will open a simple server for hosting the files under the downloads directory.

![](https://cdn.cyberranges.com/public/user/62ac2d5124b42e0007457cb5/c5134a42_hostapyload1.png)

We have hosted the **apollo.exe** file so we can go to the Windows machine and download the payload from there. Go and **open Windows VM web proxy** and open internet explorer.

Type the following URL in the browser: **http://192.168.125.200:8000**

Now download the payload that we hosted as shown in the image below.

![](https://cdn.cyberranges.com/public/user/62ac2d5124b42e0007457cb5/35d2bc4a_downloadpayload.png)

Save and run it.

Good, a black **cmd** window will open and the payload is running. So go back to kali VM and see any notification that has come about the active callback made when we ran the **apollo.exe** file, which means the connection has been sent back to the mythic server.

Click the **active callbacks** icon (number 1 highlighted) and it will show you the active callback connection that we have to our c2 server.

![](https://cdn.cyberranges.com/public/user/62ac2d5124b42e0007457cb5/f58d1d56_activecallbackandinteraction.png)

Click on the **interaction** red button and a callback has been opened so you can send commands to the victim now.

In the field that says "talk to agent" type **whoami** and type enter. The command will be sent.

![](https://cdn.cyberranges.com/public/user/62ac2d5124b42e0007457cb5/27af0a75_whoamicommand.png)

In mythic, there are 3 statuses of the command when the command has been sent. The first one is **submitted**, the second one is **processing** and the third one is **processed**. If the command has been sent and returned successfully it will be with **green** color on the left side part of the command, if is not successful it will be with a **red** color.

Now you can try a lot of commands on the victim like **pwd**, **ls**, **cd**, and many more. I will go with a screenshot command. Type **screenshot** and send it to the victim. In a minute a screenshot will be taken. After the command will be processed, click the button **view screenshots** as shown below.

![](https://cdn.cyberranges.com/public/user/62ac2d5124b42e0007457cb5/aaf8204b_screenshotcommand.png)

Good, we have captured the first screenshot of the victim.

Since we can't use **keylog** command because it requires an internet connection let's go with another command. We can use the **ps** command to get the process list of the victim machine.

![](https://cdn.cyberranges.com/public/user/62ac2d5124b42e0007457cb5/747374ac_procceslist.png)

In the process list, the one highlighted is the **PID** (Process ID) of the process and the name of the process where I have put the green arrow, you also have an **Actions** button on the right of every process as in the image above, which means some options that you can do like: inject keylog, steal token, more info, screenshot and kill command.

If you go on the **credentials** icon ( is with the key icon) you have a lot of sub-tabs there.

- Callbacks -> the active callback connections
    
- Tasks -> every task you have processed in the whole operation
    
- Files - > you can find any files that you have discovered and the screenshots also
    
- Credentials -> credentials stuff
    
- Keylogs -> keylogs strokes captured if injected
    
- Artifacts -> files that you have found/tasked
    
- Tokens -> tokens found
    
- Socks -> socks connection if used
    

Every sub-tab gives information about the things you have found on the victim. If you have found credentials with **mimikatz** command or any other post exploitation technique, it will be shown here in the credentials sub-tab. If you have captured keylog strokes with **keylog** command it will be shown on the **keylogs** sub-tab.

Let's do another command on the active callback connection so go back to that tab and type **ls**. It will show every file that is on this directory of the victim.

From the image below we see only one file named **desktop.ini**.We can use the cat command to read the contents of that file, just click the **cat** button, or we can click the **Actions** button and then the **download** button to download it onto the mythic host server.

![](https://cdn.cyberranges.com/public/user/62ac2d5124b42e0007457cb5/733b9721_catandactions.png)

Just wait until it downloads the file on the mythic host server.

If you go on the artifacts tab you can see the file that you have tasked some commands to do on it. Open task 8 (in my case is 8 number as in the image below).

![](https://cdn.cyberranges.com/public/user/62ac2d5124b42e0007457cb5/a5709dc9_task8.png)

You will get much more information here and also the techniques of MITRE ATTACK used. Mythic has a lot of mitre technique descriptions and in every task, it will describe automatically what attack techniques you have used like in the image below.

![](https://cdn.cyberranges.com/public/user/62ac2d5124b42e0007457cb5/bc32d67d_mitretechniquestaksdescription.png)

If you want to download the file, go back to the active callback icon and click the **DOWNLOAD - HOST WINDOWS -PATH** button. It will download the file to your local machine, then after the file downloads, you can find it in the Downloads folder on kali.

![](https://cdn.cyberranges.com/public/user/62ac2d5124b42e0007457cb5/32c0f7c3_downloadartifact.png)

Another interesting tab is the **mitre attack map** icon and **operation name**. If you click **mitre** icon like in the image below, that is with number 1 highlighted, you will see all the techniques mapped and their documentation. You can also fetch the commands there to the specific agent, in our case apollo, and it will tell you the commands you should use and their technique names.

![](https://cdn.cyberranges.com/public/user/62ac2d5124b42e0007457cb5/f4cf7b8c_operations.png)

The number 2 highlighted form is **Operation Chimera**, so if you click on it it will allow you to edit the operator lead of this operation or you can configure the operation and changes things like **name**, **completed** operation or not, and some other settings like in the image above.

You can also create new operations to assign to new operators as you see on the green button on the right side of this tab.

Another tab that is important when you finalize an operation is the **reporting** tab.

![](https://cdn.cyberranges.com/public/user/62ac2d5124b42e0007457cb5/57898fb6_reportingpdf.png)

As in the image above you should click on the finalize icon and it will show you the reporting options. You can choose 3 formats on the output format option.

- PDF
    
- LATEX
    
- JSON
    

Scroll down to the end and click **generate** button. It will generate the pdf report if you choose pdf as the format output and in a second it will pop up a window to download the report on your local machine.

**This scenario concludes that the Mythic framework is a very stable framework to use in red team operations with your red team squad.**

![](https://cdn.cyberranges.com/public/user/62ac2d5124b42e0007457cb5/ba01a4a7_2022-07-20_02-02.png)