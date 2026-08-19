## **INTRODUCTION**

Empire is a pure PowerShell post-exploitation framework built on cryptological-secure communications and flexible architecture. Empire implements the ability to run PowerShell agents without needing powershell.exe, rapidly deployable post-exploitation modules ranging from keyloggers to Mimikatz, and adaptable communications to evade network detection, all wrapped up in a usability-focused framework.

PowerShell Empire recently received an update and is now officially supported and maintained by Kali Linux, more information regarding the update can be found here: https://www.kali.org/blog/empire-starkiller/

The current version Empire 3 (at the time of publishing this scenario) currently maintained by BC-Security is the merger of the previous PowerShell Empire and Python EmPyre projects. The framework offers cryptologically-secure communications and flexible architecture.

In addition to being updated and modernized, BC Security, the company responsible for maintaining the Empire has also developed a companion to Empire called Starkiller. Starkiller is a Front-end for the Powershell Empire. It is an Electron application written in VueJS and provides users with an intuitive way of interacting with Empire.

In order to get an understanding of how Empire works and the components that make up the framework, I would recommend going through the official documentation which can be found here: https://www.powershellempire.com/?page_id=100

Now that you have an idea of what Empire is and what it is used for, we can take a look at how it can be installed on Kali Linux.

## **LAB ACCESS GUIDELINES**

To support the completion of this scenario, you are provided with a Kali VM, a Windows 10 Workstation, and an Ubuntu server.

Browser-based access is provided via the web service for GUI and ssh service for webshell.

|**VM**|**IP**|**Username**|**Password**|
|---|---|---|---|
|Kali|192.168.125.11|rangeadmin|password_CR1|
|Workstation1|192.168.125.125|admin|password|
|WEB_SERVER|192.168.125.200|rangeadmin|password_CR1|

For VPN access steps see the Rules section.

## **INSTALLATION AND SETUP**

**In this scenario you are not required to install PowerShell-Empire & Starkiller as they have already been installed and are fully functional, however, for your own personal reference, we have added the section below if you would like to install PowerShell-Empire and Starkiller on your own distribution.**

PowerShell Empire and Starkiller can be installed on Kali Linux by following the procedures outlined below:

Update your repositories and packages, this can be done by running the following command:

```
sudo apt-get update && sudo apt-get upgrade
```

The next step will involve installing PowerShell Empire and Starkiller, this can be done by running the following command:

```
sudo apt-get install powershell-empire starkiller -y
```

After installing PowerShell Empire and Starkiller, you can start up the Empire server by running the following command:

```
sudo powershell-empire server
```

This will start up the server and will expose the Empire Restful API on port 1337 as shown in the screenshot below.

![](https://cdn.cyberranges.com/public/user/60d2feb33ef748000614968e/5c3c3dff_EmpireServer.png)

Once the Empire server is up and running, you can connect to the server through the Empire client by running the following command:

```
sudo powershell-empire client
```

## **EMPIRE CLIENT USAGE**

### Main Menu

Once you run `sudo powershell-empire client` you will be welcomed with the Empire client console.

![](https://cdn.cyberranges.com/public/user/60d2feb33ef748000614968e/9ce2850b_EmpireCLient.png)

This lists currently loaded modules, active listeners, and active agents.

Running `help` will list commands you can run via the Empire client.

![](https://cdn.cyberranges.com/public/user/60d2feb33ef748000614968e/2d844a88_Empirehelp.png)

TAB completion is also supported across all empire menus to show you commands you can run.

### Listeners

Listeners are used to handling connections from active agents on victim machines. This is typically what you want to set up first when you load empire.

The command `listeners` will list any listeners running. If you're running empire for the first time no listeners will be active.

![](https://cdn.cyberranges.com/public/user/60d2feb33ef748000614968e/8fa13634_EmpireListeners.png)

To start a listener you run `uselistener` followed by <TAB> to view the different available listeners. Here we will use a `http` listener.

Once we select the listener, run `info` to see the options available to configure the listener.

![](https://cdn.cyberranges.com/public/user/60d2feb33ef748000614968e/c7301427_Uselistener.png)

The default configuration should be fine to start with for our tutorial. If you would like to change any of the options like Name the `set` command is used, similar to Metasploit.

Running `set Name listener1` followed by `options`confirms we have changed the Name of the listener.

![](https://cdn.cyberranges.com/public/user/60d2feb33ef748000614968e/0ceb4561_ListenerName.png)![](https://cdn.cyberranges.com/public/user/60d2feb33ef748000614968e/981f41d2_Listener1options.png)

We can then configure the listener port to run on port 80, this can be done by running the following command:

```
set port 80
```

On this menu, we can also use `help` to see more commands we can run to manipulate our listener. Then we can start it by running `execute`.

![](https://cdn.cyberranges.com/public/user/60d2feb33ef748000614968e/288bea0a_Setportandexecute.png)

### Stagers

There are various stagers supported by Empire for various operating systems and architectures. For Windows, we have vbs, csharp, bat, and several others.

A stager is executed on the victim to kick off the connection back to Empire and setup the agent.

To create a stager we use the `usestager` command from the main menu. You can go back to the main menu by running `main`.

The `usestager` command followed by **TAB** will show possible stagers to use. Here we will use `windows/launcher_bat` which is a bat file that will automatically delete itself after execution.

![](https://cdn.cyberranges.com/public/user/60d2feb33ef748000614968e/c96ca5dc_UseStager.png)

Similar to listener we will set the available options for our stager. Here the needed option to configure is Listener. By running `set Listener listener1`, we set the stager to use the listener configured previously.

This means it will connect to our kali machine on port 80 that we configured on the listener. For now, we will leave the other options as default.

![](https://cdn.cyberranges.com/public/user/60d2feb33ef748000614968e/58ec5d6d_Listenerandstageroptions.png)

Now we run `execute` command to generate the stager and it will be saved to the location configured on the `OutFile` option which is `/var/lib/powershell-empire/empire/client/generated-stagers/launcher.bat`.

![](https://cdn.cyberranges.com/public/user/60d2feb33ef748000614968e/4b13037b_generatestager.png)

Remember you can also use `help` command in this menu to see other commands you can run under this stager.

Now with the stager ready, we will need to execute it on the target system. Typically we would use methods like phishing/using a vulnerability to execute this stager on a victim if we have no access to it. However, for our tutorial, we have the credentials of the Windows workstation. We will therefore host the stager on a web server on kali then download and execute it on the victim.

In **another terminal window**, change the directory into the directory where the stager was saved then launch a python web server as outlined below.

```
cd /var/lib/powershell-empire/empire/client/generated-stagers/
```

```
python3 -m http.server 8080
```

![](https://cdn.cyberranges.com/public/user/60d2feb33ef748000614968e/1916009d_WebServer.png)

Now our stager is accessible via the webserver on port 8080.

Access the victim - **workstation1**, in this case, it's a windows 10 system that can be accessed via RDP (see Rules section for credentials). After you access the Windows system, you can access the kali webserver on the Chrome browser to download the launcher and execute it by visiting the URL: `http://192.168.125.11.8080`

![](https://cdn.cyberranges.com/public/user/60d2feb33ef748000614968e/6c77466d_Downloadstager.png)

You can execute the stager by clicking on it.

After executing the stager, it will automatically delete itself. If we turn our attention to the Empire client running on Kali, you should see that the stager was executed successfully and the agent checked in.

![](https://cdn.cyberranges.com/public/user/60d2feb33ef748000614968e/ac565b96_Agentstage.png)

### Agents

Now that we have an agent we can switch to the agents menu by running `agents` command. This will show all active agents.

![](https://cdn.cyberranges.com/public/user/60d2feb33ef748000614968e/bcce324a_Agents.png)

From here we can interact with the agent and issue commands to the victim. To interact we execute the `interact` command followed by the agent name.

Since the name given to the agent by Empire is random we can rename it and then use it by running `rename` command.

![](https://cdn.cyberranges.com/public/user/60d2feb33ef748000614968e/669c05ea_RenameAgent.png)

We can now perform some basic local enumeration to learn more about the target system. This can be done by running the following commands:

```
whoami
```

![](https://cdn.cyberranges.com/public/user/60d2feb33ef748000614968e/58b20c13_Commandresults.png)

There are commands supported directly on the agent menu. To view them we can run `help`.

![](https://cdn.cyberranges.com/public/user/60d2feb33ef748000614968e/9d8d0692_Agenthelp.png)

To execute commands that are not on this list we use the `shell` command.

![](https://cdn.cyberranges.com/public/user/60d2feb33ef748000614968e/21848d76_Agentshell.png)

This should feel familiar if you have used Metasploit before. Similarly, you can also run `help` to see commands available to run such as download, upload, sysinfo, etc.

### Modules

Modules allow for extending your capabilities once you have an agent. These range from privilege escalation modules to lateral movement.

For our tutorial, we will use a bypassuac module to increase our privileges.

To begin with, we can identify what users are part of the local administrators group, this can be done by running the following command:

```
net localgroup administrators
```

![](https://cdn.cyberranges.com/public/user/60d2feb33ef748000614968e/46cd77d9_Agentshellgroups.png)

Despite our user being part of the administrators group the agent was launched with a medium integrity level, therefore, we cannot perform high-privilege activities such as adding users or dumping credentials with mimikatz.

If we try to execute mimikatz it will fail.

![](https://cdn.cyberranges.com/public/user/60d2feb33ef748000614968e/88c12fb2_mimikatzfail.png)

Running `usemodule` command then TAB will show available modules to run. To bypass UAC we will execute `usemodule powershell/privesc/bypassuac` .

![](https://cdn.cyberranges.com/public/user/60d2feb33ef748000614968e/986414b6_bypassuacmodule.png)

Then run info to see needed options to set. Here the agent is already set, therefore we need to set the listener by running

```
set Listener listener1
```

Then finally `execute`. We see that we get another agent but this time on the username we have ***** which means it has high privileges.

![](https://cdn.cyberranges.com/public/user/60d2feb33ef748000614968e/a4e7fdfe_privilegedagent.png)

We can interact with the privileged agent to confirm that we have successfully elevated our privileges.

```
interact <AGENT-NAME>
```

```
info
```

![](https://cdn.cyberranges.com/public/user/60d2feb33ef748000614968e/001fdb98_highintegrityagent.png)

> Note the agent name will be different on your case as empire assigns them randomly.

We can conclusively identify that the agent has a high integrity level.

We can now run `mimikatz` we can dump credentials.

![](https://cdn.cyberranges.com/public/user/60d2feb33ef748000614968e/48a10ea5_mimikatz.png)

In this case, mimikatz runs successfully, however, we are only able to identify NTLM hashes and not any cleartext passwords.

Now that you have a good understanding of how to use Empire, let us take a look at another practical example that involves the use of an http_hop listener.

## **C2 Via HTTP_HOP With Empire & Starkiller**

When deploying C2 infrastructure, it is very common for adversaries to deploy additional servers that double as redirectors or proxies in order to mask the IP of the master C2 server.

PowerShell-Empire gives us the ability to configure an http_hop listener on a web server that you own or have compromised. This will allow us to configure a stager that will connect to the http_hop server, where the http_hop server will be responsible for forwarding/redirecting communication/data to the master C2 server and vice versa.

Furthermore, PowerShell-Empire also has a GUI client called Starkiller. Starkiller is a Frontend for the Powershell Empire. It is an Electron application written in VueJS and provides users with an intuitive way of interacting with Empire.

In order to work correctly, the PowerShell-Empire server must be started and running in order for Starkiller to connect and authenticate successfully.

For the purpose of this example, we will be utilizing Starkiller to setup our http_hop listener and respective stager.

To begin with, ensure you have started the PowerShell-Empire server, this can be done by running the following command:

```
sudo powershell-empire server
```

  
  
You can now launch Starkiller by searching for it in the menu as shown in the following screenshot.

![](https://cdn.cyberranges.com/public/user/60d2feb33ef748000614968e/dd4a79d2_starkillermenu.png)

Starkiller will prompt you to login with a username and password, the default credentials for Starkiller are: **empireadmin/password123.**

You can change the default credentials after logging in.

![](https://cdn.cyberranges.com/public/user/60d2feb33ef748000614968e/58e1d1d8_Starkillerlogin.png)

Once logged in, you should see a similar interface to the one shown in the screenshot below.

![](https://cdn.cyberranges.com/public/user/60d2feb33ef748000614968e/36d3b30b_StarkillerUI.png)

To begin with, we will need to setup a listener on the Kali Linux system running on port 80, this can be done by navigating to listeners and clicking on the "CREATE" button.

![](https://cdn.cyberranges.com/public/user/60d2feb33ef748000614968e/1d872c0f_SkCreateListener.png)

  
  
You will be prompted to specify the type of listener, in this case, we will select the HTTP listener option. After which, you will need to configure the listener options.

We will be running this listener on the Kali Linux system on port 80 as shown in the screenshot below.

![](https://cdn.cyberranges.com/public/user/60d2feb33ef748000614968e/11000462_SKListenerOptions.png)

You can also configure additional listener options, however, in this case, we will leave them as default. Once done configuring the listener, click on the "SUBMIT" button on the top right.

Now that we have set up the HTTP listener on the Kali Linux system, we will need to set up the http_hop listener and configure it accordingly.

Repeat the process of creating a listener, however, for this new one, we will select the listener type as http_hop.

This scenario has provided you with access to an Ubuntu web server for the purpose of demonstrating this technique, the IP address of the WEB_SERVER is `192.168.125.200`

We will need to configure the http_hop listener to use the IP address of the WEB_SERVER system as shown in the following screenshot.

Ensure you select the HTTP listener we created earlier as the "RedirectListener".

![](https://cdn.cyberranges.com/public/user/60d2feb33ef748000614968e/a08787f5_http_hopoptions.png)

Once configured, click on the "SUBMIT" button on the top right to create the http_hop listener. You should now have two listeners as shown in the following screenshot.

![](https://cdn.cyberranges.com/public/user/60d2feb33ef748000614968e/c7f6be1a_twolisteners.png)

The relevant http_hop server files in the following directory: `/tmp/http_hop`

You will need to copy these files to the WEB_SEVER.

![](https://cdn.cyberranges.com/public/user/60d2feb33ef748000614968e/29fa26b9_http_hopfiles.png)

In order to copy them to the WEB_SERVER efficiently, you will need to compress them into an archive. This can easily be done with Kali File manager.

![](https://cdn.cyberranges.com/public/user/60d2feb33ef748000614968e/5e9790e4_http_hopfilescompressed.png)

After compressing the files into an archive, we can copy the archive to the WEB_SEVER via SSH using `scp`.

```
scp http_hop.tar.gz rangeadmin@192.168.125.200:/home/rangeadmin
```

This will prompt you to specify the password for the "rangeadmin" user. The credentials for the WEB_SERVER are listed in the introduction section of this scenario.

![](https://cdn.cyberranges.com/public/user/60d2feb33ef748000614968e/7fe91b0e_copyhttp_hopfilers.png)

We can now switch over to the WEB_SERVER via WebSSH.

We can see that the http_hop archive was transferred successfully from the Kali Linux system.

![](https://cdn.cyberranges.com/public/user/60d2feb33ef748000614968e/ee652f2c_webserverfile.png)

You will now need to transfer the archive to the default apache2 directory under: `/var/www/html`

After moving the file to the aforementioned directory, we can decompress the archive by running the following command:

```
sudo tar xzvf http_hop.tar.gz
```

![](https://cdn.cyberranges.com/public/user/60d2feb33ef748000614968e/6c121434_http_hopapache.png)

We will also need to assign the correct permissions for the apache2 directory:

```
sudo chown -R www-data:www-data /var/www/html
```

```
sudo chmod -R 0777 /var/www/html
```

```
sudo systemctl restart apache2
```

You can now switch back over to the Kali Linux system and generate the stager with Starkiller.

You can create a new stager on Starkiller by navigating to stagers and clicking on the "CREATE" button.

![](https://cdn.cyberranges.com/public/user/60d2feb33ef748000614968e/ab5113aa_createstager.png)

You will now be prompted to select the stager type, in this case, we will utilize the `windows/launcher_vbs` stager.

For the Listener field, we will specify the listener as the http_hop listener we created earlier.

![](https://cdn.cyberranges.com/public/user/60d2feb33ef748000614968e/6040b46f_launchervbs.png)

We will leave the other options configured with their default configuration. Once done, click on the "SUBMIT" button on the top right to create the stager.

The stager file can be downloaded and saved to a directory of your choosing.

![](https://cdn.cyberranges.com/public/user/60d2feb33ef748000614968e/ce8d6ecc_Downloadlaunchervbs.png)

Now with the stager ready, we will need to execute it on the target system. Typically we would use methods like phishing/using a vulnerability to execute this stager on a victim if we have no access to it. However, for our tutorial, we have the credentials of the Windows workstation. We will therefore host the stager on a web server on kali then download and execute it on the victim.

In **another terminal window**, change the directory into the directory where the stager was saved then launch a python web server as outlined below.

```
cd /home/rangeadmin/Downloads
```

```
python3 -m http.server 8080
```

Now our stager is accessible via the webserver on port 8080.

Access the victim - **workstation1**, in this case, it's a windows 10 system that can be accessed via RDP (see Rules section for credentials). After you access the Windows system, you can access the kali webserver on the Chrome browser to download the launcher and execute it by visiting the URL: `http://192.168.125.11.8080`

![](https://cdn.cyberranges.com/public/user/60d2feb33ef748000614968e/901baa04_downloadlanchervbsbrowser.png)

You can execute the stager by clicking on it.

After executing the stager, it will communicate with the http_hop listener running on the WEB_SERVER and if we turn our attention to Starkiller running on Kali, you should see that the stager was executed successfully and the agent checked in.

![](https://cdn.cyberranges.com/public/user/60d2feb33ef748000614968e/dab8bc92_Agentskcheckin.png)

You can interact with an agent by clicking on it. You will then have the ability to execute a shell command on the agent.

![](https://cdn.cyberranges.com/public/user/60d2feb33ef748000614968e/da1cbaef_skcommands.png)

You can also execute the `powershell/privesc/bypassuac` module to elevate your privileges.

![](https://cdn.cyberranges.com/public/user/60d2feb33ef748000614968e/61e98d1e_bypassuacsk.png)

Running the module will elevate your privileges and as a result, you will obtain a second call-back from the same system as a high_integrity agent.

![](https://cdn.cyberranges.com/public/user/60d2feb33ef748000614968e/60bd6e2f_skhigh.png)

Excellent! in this deployment example, we have explored the process of using Starkiller to set up an http_hop server and configure it to redirect communication to and from compromised systems to the Empire C2 server.

Feel free to explore some of the additional features that Starkiller offers like the ability to browse the filesystem. If you would like to learn more about Starkiller you can access the documentation here: https://www.bc-security.org/post/an-introduction-to-starkiller/

## **WRAPPING UP**

We have successfully taken a look at how to use Empire & Starkiller for C2 operations.