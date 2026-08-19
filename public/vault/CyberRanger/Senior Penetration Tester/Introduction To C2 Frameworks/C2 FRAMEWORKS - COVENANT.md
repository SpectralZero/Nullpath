## **INTRODUCTION**

Covenant is a .NET command and control framework that aims to highlight the attack surface of .NET, make the use of offensive .NET tradecraft easier, and serve as a collaborative command and control platform for red teamers.

Covenant is an ASP.NET Core, cross-platform application that includes a web-based interface that allows for multi-user collaboration.

The project can be found on Github here: **https://github.com/cobbr/Covenant.**

### Features of Covenant

- **Intuitive Interface**
    
- **Multi-Platform**
    
- **Multi-User**
    
- **Listener Profiles**
    
- **Inline C# Execution**
    

## **LAB ACCESS GUIDELINES**

To support the completion of this scenario, you are provided with a Kali VM.

Browser-based access is provided via the web service for GUI and ssh service for web shell.

|**VM**|**IP**|**Username**|**Password**|
|---|---|---|---|
|Kali|192.168.125.177|kali|password|
|Windows|1921.68.125.100|student|890_word777|

For VPN access steps see the Rules section.

## **COVENANT USAGE**

Covenant is written in C# language and therefore requires .NET framework to run. On the provided Kali VM .Net and covenant are already installed.To start Covenant go first in **/opt/Covenant/Covenant** directory location.

`cd /opt/Covenant/Covenant`

Then run `sudo dotnet run`

After you this command it will show as the image below.

![](https://cdn.cyberranges.com/public/user/627e36c2574e500007cc35f9/4915dae6_startcovenant.png)

Click the URL : **https://127.0.0.1:7443** or copy it and launch a browser and paste the URL to access the login page.

Use the credentials: **kali : password**

After logging in on Covenant, you will be represented with the web interface as the image below.

![](https://cdn.cyberranges.com/public/user/627e36c2574e500007cc35f9/dd90b7c1_dashboardtab.png)

The first tab is the Dashboard showing a summary of Grunts, Listeners, and Taskings. For our case, it's empty as we have not performed any activities yet.

The table below explains the tabs on the left that Covenant has.

|Tab Name|Description|
|---|---|
|Dashboard|Shows a summary of grunts, listeners, and taskings|
|Listeners|To get an operation started, you will want to create a new listener. Covenant supports native listeners and 'bridge' listeners, to get back the connection from the payload.|
|Launchers|Launchers are used to generate, host, and download binaries, scripts, and one-liners to launch new Grunts.|
|Grunts|Grunts are Covenant's C# implant. Most of an operator's time will be spent interacting with grunts to assign tasks and collect information. Grunts are like agents in the Empire C2 framework|
|Templates|The templates tab is for editing or creating the implant types.|
|Tasks|Tasks, or "modules", are built-in functions that can be assigned to active grunts.|
|Taskings|Taskings have all the tasks that you sent when interacting in the grunt tab|
|Graph|The graph displays Listeners and Grunts in a graph that indicates the flow of network traffic.|
|Data|The Data page displays certain types of information collected by Grunts during an operation, including credentials, indicators, and downloads.|
|Users|User management tab, creating users here and assign the roles|

Now that we have some familiarity with the interface we will use covenant to interact with a Windows victim.

### **1. Setting up a Listener**

Covenant supports native listeners and "bridge" listeners. In this section, we will set up a native listener. Currently, the only built-in native listener that Covenant supports is the `HttpListener`.

On the Listeners tab, click on **create**.

![](https://cdn.cyberranges.com/public/user/627e36c2574e500007cc35f9/99e55558_listenertab.png)

Some of the options of the HttpListener can be left as default for now. We will modify the `ConnectAddresses` parameter to use the IP address of the Kali VM as the image below then create it.

![](https://cdn.cyberranges.com/public/user/627e36c2574e500007cc35f9/57193a23_listenersetup.png)

Once created our new listener will show up on the Listeners page. We see the listener is listening on IP 192.168.125.177 on port 80.

![](https://cdn.cyberranges.com/public/user/627e36c2574e500007cc35f9/8c976528_listenercreated.png)

### **2. Creating a payload**

With our listener configured, we need to create a payload that will be executed on our victim machine. This is achieved on the **launcher** tab from where we will use the **PowerShell launcher**.

![](https://cdn.cyberranges.com/public/user/627e36c2574e500007cc35f9/17734eb1_launchersetup.png)

The PowerShell launcher is used to generate a PowerShell code that launches a Grunt using powershell.exe. The listener will be specified automatically with the one we created, so we just need to change the **Implant Template** from **brute** to **GruntHTTP**.

Covenant provides three types of Implant Templates namely Brute, GruntHTTP and Grunt SMB. The Brute template is used to generate implants that use .NET Core and can target Mac and Linux systems. The GruntHTTP template is used to generate implants that specifically target Windows systems and uses the Hypertext Transfer Protocol (HTTP) to communicate back to the C2 server. The GruntSMB template generates implants that use the Server Message Block (SMB) protocol as named pipes to leverage the existing outbound communication channels.

We'll leave the other options as default, now scroll down to the end and click the **Generate** button.

![](https://cdn.cyberranges.com/public/user/627e36c2574e500007cc35f9/e5a26532_generatelauncher.png)

You will see a generated payload on the launcher field and another field named encoded launcher. We can either copy and paste it directly to the target machine or download it and send it manually or host it in the Covenant web-hosting feature.

Now we have the launcher ready, we will use the covenant hosting feature so click **Host** tab and change the URL from **/path/to/file** to **/kali** or whatever name you want to use and then click the **Host** button as shown in the image below.

![](https://cdn.cyberranges.com/public/user/627e36c2574e500007cc35f9/e536697c_hostingfeature.png)

After the launcher is hosted, we go to the **launcher** tab and click on the right button named **Action** and click on **Copy LauncherString** as shown in the image below.

![](https://cdn.cyberranges.com/public/user/627e36c2574e500007cc35f9/87e7a914_copylauncherstring.png)

Now that we have the payload hosted and copied on our clipboard, let's execute it on the victim.

### **3. Executing the Payload and getting a grunt**

On a normal pentest or red team engagement, we would find a better way to get the victim to execute our payload such as sending a phishing email. But for our case, we will execute it manually.

After accessing the provided Windows VM we just open powershell and will paste the copied string that we got from the **Launcher** tab in Covenant.

![](https://cdn.cyberranges.com/public/user/627e36c2574e500007cc35f9/425a925c_executingpayload.png)

After you execute this, the powershell window will close automatically.

Go back to the Kali VM and on Covenant go on the `Grunts` tab , we have a new grunt that is active.

![](https://cdn.cyberranges.com/public/user/627e36c2574e500007cc35f9/d9f032d7_newgrunt.png)

From the image above **the name** is the name of the session that is created after executing the payload, **the hostname** is the name of the target machine, **the user** is the username of the user in windows that executed our payload, and the **integrity** which gives the privilege context of the user session that launched the payload which in our case shows as Medium integrity.

Open the grunt session by clicking the name (in my case **b279c1db12**) and we will be presented with more information about the grunt session itself.

Go to the **Interact** subtab as in the image below so that we can execute commands.

![](https://cdn.cyberranges.com/public/user/627e36c2574e500007cc35f9/e6c0b54a_interactsubtab.png)

### **4. Interacting with a Grunt**

To see the supported commands we can execute, let's run **help**.

![](https://cdn.cyberranges.com/public/user/627e36c2574e500007cc35f9/b09f33d1_helpcommand.png)

We are presented with all the commands that we can use and their description.

When we put a starting word of a command on the input field, it will autofill with a range of optional commands that we can use. In this case, I typed **Get** and now the tool is suggesting using one of the commands in the list.

I will use **GetDomainUser** so just click on it and then click send or press enter. Wait some seconds, and don't forget to scroll down to see the output of the command you entered.

![](https://cdn.cyberranges.com/public/user/627e36c2574e500007cc35f9/447e4ee8_enumerateuser.png)

Since we got the machine in control let's do some enumeration about the user and the system.

![](https://cdn.cyberranges.com/public/user/627e36c2574e500007cc35f9/07e62dcc_userinformation.png)

Do you see? It's showing us all the information about the users in the domain. We can use the **Seatbelt -group=all** command to get information about the groups and many things in the system.

The command will be like : `Seatbelt -group=all`

![](https://cdn.cyberranges.com/public/user/627e36c2574e500007cc35f9/159f7f8f_seabelt.png)

Another command we can use in the interact tab is using the **shellcmd**. If we give a command like **whoami /all**, it will do nothing because the covenant in-built commands don't know that command. To execute such a command we can leverage the **shellcmd** command which executes the commands supplied in a cmd session on the victim box and returns the output back to the session before displaying it for us. Similarly, we can run powershell commands by leveraging the **powershell** option in the interact tab.

The command will be like : `shellcmd whoami /all`

![](https://cdn.cyberranges.com/public/user/627e36c2574e500007cc35f9/bae5d4c6_whoamicoomand.png)

Let's do a fun command. The screenshot command takes screenshots in the target machine. Do it in the interact tab and wait some seconds for the command to complete and a screenshot will be shown in the interact tab.

Just execute : `ScreenShot`

![](https://cdn.cyberranges.com/public/user/627e36c2574e500007cc35f9/65f247d6_screenshotcommand.png)

Another way of running tasks on the victim instead of using **Interact** is by using **Task** which is a sub menu that gives you all the tasks available for us to run. Go on the **Task** subtab in the grunts tab as in the image below.

![](https://cdn.cyberranges.com/public/user/627e36c2574e500007cc35f9/67462218_tasksubtab.png)

This will allow you to choose a command from the list. Click the list below the **GruntTask** name and scroll it down until you find the **ProcessList** task.

Click on it and then click the **Task** button as shown in the image below.

![](https://cdn.cyberranges.com/public/user/627e36c2574e500007cc35f9/8942cfee_taskprocceslist.png)

After you click the button, the task will execute direct and it will redirect you to the **Interact** tab to display the output of the command as shown in the image below.

![](https://cdn.cyberranges.com/public/user/627e36c2574e500007cc35f9/39a63d9e_proccesslist.png)

You can scroll down and see all the process list that is running on the system.

Next, we can use the **Taskings** tab on the menu on the left which will show you all the commands and tasks you sent to the target, and the status of these tasks, such as **completed, time,** and the **date.**

![](https://cdn.cyberranges.com/public/user/627e36c2574e500007cc35f9/5221f70b_taskingstab.png)

Go now and click the **Graph** tab. It will show you the listener in (red color) and the grunt HTTP in (blue color).

![](https://cdn.cyberranges.com/public/user/627e36c2574e500007cc35f9/3f8ddf26_graphtab.png)

If we would have used an SMB Grunt in the graph tab it will be shown in green color.

There are four types of grunt templates to use. The image below shows the **Templates** tab and its description. Here we can also create new implant templates or edit the existing ones.

![](https://cdn.cyberranges.com/public/user/627e36c2574e500007cc35f9/0088f949_templatetab.png)

**Data** tab is very useful in terms of collecting the credentials, information about the system, downloads, and screenshots.

The **Credentials** subtab has all the info about passwords, hashes, and Kerberos tickets taken from the Grunt tasks that you may have sent when attacking with Mimikatz tool to dump them.

**Indicators** subtab is for getting information from the task you ran and it saves there so it can be useful to provide to the blue team after an operation is complete.

So if you have managed to take sensitive info in a real-life scenario, you just go on the tab named **Data** and look there for everything you got while you were doing the red team engagement.

Next, go to the **Screenshots** subtab and we can find the screenshot name that we took some minutes before. Click the **Action** button and then click **download** for downloading the screenshot you took.

![](https://cdn.cyberranges.com/public/user/627e36c2574e500007cc35f9/3228a777_datatab.png)

Another tab that you may find useful is the **Task** tab (not the task subtab on the grunt tab). Covenant provides a very useful dataset for creating and configuring Tasks.

![](https://cdn.cyberranges.com/public/user/627e36c2574e500007cc35f9/1e5013b3_taskstab.png)

An excellent thing about this tool is the management of each operator who can use this tool and collaborate with each other. The **Users** tab at the end of the menu on the left comes in handy to achieve this.

You as an administrator can create another user and assign a role to it or edit it if exists. Simple users can just log in and operate with active grunts but administrator users can control everything. Another user role is **Listener** which is only for listeners that integrate into the API and does not need to operate anything.

![](https://cdn.cyberranges.com/public/user/627e36c2574e500007cc35f9/b2a79cd1_userstab.png)

In our case, we have only one user named **kali** and the role of it is an **administrator**.

The Conclusion is that Covenant is a very useful framework when doing red team operations. It is a matter of choice if you prefer this tool or another one to make the attack happen.