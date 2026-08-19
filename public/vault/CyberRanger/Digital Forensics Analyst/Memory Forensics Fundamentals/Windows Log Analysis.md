# **INTRODUCTION**

Before you can manage logs, you need to first gain some familiarity with different types of logs and log formats, which you can come across in a generic organizational environment. All our systems will generally produce a large number of logs, but not all of them are analyzed on a regular basis.

Therefore, it is essential to familiarize ourselves with logs from some of the most common operating systems such as Windows and a number of important applications.

Windows systems generate logs related to service status change, network connections, application pop-up and other system related events.

Windows logs are stored under the **C:\Windows\System32\config** directory and are not stored in plain-text. Therefore, you need a tool which can decode and display the logs in human-readable format. The **Event Viewer** is such a tool.

## **LAB ACCESS GUIDELINES**

To support completion of this scenario, you are provided with a Windows VM that can be used for receiving SSH connections.

Browser based access is provided via the web service for GUI and ssh service for webshell.

|**VM**|**IP**|**Username**|**Password**|
|---|---|---|---|
|Windows 2012|192.168.125.125|analyst|pass_w0rd|

For VPN access steps see the Rules section.

You are provided with two imported event logs that are stored on the **user analyst downloads directory**.

- setup-logs.evtx
    
- ActiveDirectory.evtx
    

You are required to import these log file into your event viewer and analyze them so as to answer the challenge questions.

- Use the analysis from ActiveDirectory.evtx to answer Challenge questions 1 and 2
    
- Use the analysis from setup-logs.evtx to answer Challenge questions 3-6
    

## **Types of Windows Event Logs**

The following are the different types of logs which are generated on Windows:

- **System**: Logs about time sync, workgroup, dhcp and etc
    
- **Application**: Loading and unloading of drivers and service related logs
    
- **Security**: Audit logs
    

The above 3 types of logs are available in all versions of Windows but from Windows 2000, the following logs can also be viewed in the Event Viewer:

- **Server roles logs**: Active directory, DNS, your Server, File server and etc
    
- **Administrative events**: Shutdown/restart messages, Kerberos connection error etc
    
- **Setup**: Logs related to adding and removing roles
    
- **Forwarded Events**: Logs which are forwarded to this host
    

## **ANALYZE WINDOWS EVENT LOGS USING EVENT VIEWER**

Let's look at some of the Windows events with the Event Viewer. You can open the Event Viewer from the Windows menu **Start --> Control Panel --> Administrative Tools --> Event Viewer**.

You can see a new window opened which looks similar to the following (the following images are from Windows Server 2012):

![](https://cdn.cyberranges.com/public/user/5da023fa960f032d10721809/98b13902_windows-20120-server-EV.png)

### **Questions and Challenges**

From the Windows Machine;

- Which types of logs you can see the from Event Viewer?
    
- Which types of logs do the levels' **information**, **error** and **warning** belong to?
    
- Do you see any events in Security logs? If not, why there are no logs?
    
- If you have any event in the Security logs, what **keywords** are related to those logs?
    
- Which sources have generated the highest number of logs in the Application logs?
    

Let's explore the Event Viewer.

Go to the **Event Viewer > Windows Logs > Application**.

You can see there are plenty of logs. This window displays the following information about each event:

![](https://cdn.cyberranges.com/public/user/5da023fa960f032d10721809/7c1a3b36_application.png)

You can click on any of the tabs (type, date, time....) to sort the events based on what you selected.

Now double-click on an event which has the source as **LoadPerf**. If you do not have such logs, you can refer to the following image:

![](https://cdn.cyberranges.com/public/user/5da023fa960f032d10721809/3eafeb1e_loadperf.png)

The window contains detailed information about a log also showing the **description** of the event. Using the "arrow" buttons on the right, it is possible to view the previous or next events in detailed format. Close the window by clicking on the **Close** button.

Clicking on the **Application** tab in the Event Viewer, you can see logs from **all the sources and categories**. Are there any settings to change it? Also, how do you know the number of logs displayed on this window?

You can customize the properties of the application logs by right-clicking on the Application tab and then selecting the **Properties** option:

![](https://cdn.cyberranges.com/public/user/5da023fa960f032d10721809/c62fdeed_app-properties.png)

The screen below opens up.

You can see there are two menus in this window: General and Subscriptions. The general menu contains the following settings:

- Full name (in menu)
    
- Log path: where the logs are stored
    
- Log size
    
- Log creation date
    
- Log modification date
    
- Log access date
    

You can tune the above settings based on your requirement. For instance, you can increase the maximum log size or clear all the existing logs.

**NOTE**:

Sometimes it may be necessary to move the Application logs to a different drive (e.g. due to space limitations on the **C Drive**). You can do that by editing a specific registry key:

- Open regedit
    
- Go to the **HKEY_LOCAL_MACHINE\SYSTEM\CurrentControlSet\Services\Eventlog**
    
- Select **Application,** and you're there you can see the settings (File for the logging path).
    

Make the above change only if required, and note that the changes will be applied once the system has rebooted.

### **Questions and Challenges**

- List any events related to **Error** type System log
    
- Is there any event in system log generated by the **TCPIP** source? If yes, what is the description of that event?
    
- Is there any event in system log related to **W32Time** source? If yes, what is the description of that event?
    
- Is there any event in application log related to the **crypt32** source? If yes, what is the description of that event?
    

## **APPLICATION INSTALLATION/UNINSTALLATION LOGS**

Windows can track and log the events related to the installation and removal of .msi packages.

Any program which was installed using an **.exe** installer or other types of binary files is not captured by Windows logs. There is a source type called **MsiInstaller**, responsible for the generation of logs associated to **.msi** packages.

The following is a sample log generated during the installation of Notepad++ (using .msi).

![](https://cdn.cyberranges.com/public/user/5da023fa960f032d10721809/ce9ed5f0_msi-install.png)

You can install the **Notepad++** file located under the **analyst** user Downloads directory so that you can get the event logs generated.

The following log, for example, was generated during a .NET update.

**Product: Microsoft .NET Framework 4 Client Profile - Update 'KB2656351' installed successfully.**

When you uninstall a program, if more than one user has an active login session, then you will be displayed a message saying "warning…other users are currently logged into the system… do you wish to uninstall and ...". The latter message will be captured and logged by MsiInstaller.

Non administrator privilege users are not allowed to add/remove packages. An event is generated when the uninstall is attempted by an unprivileged user.

If you have any **.msi** files, you can try installing them and checking the related events being generated. Check the analyst user Downloads directory for any **.msi** files for your installation.

## **START-UP AND SHUTDOWN LOGS**

Windows boot-up and shutdown messages are stored in Event Viewer under "System" logs. The source for these logs are "EventLog" and the following are the two event-ids related to start/shutdown events:

- **6005** --> Start-up
    
- **6006** --> Shutdown
    

Try to find the above event-ids in your Windows system. If you view the details of both events, the message displayed will not be something like system boot/shutdown. Instead, you will see the following messages: ``` The Event log service was started.

The Event log service was stopped. ```

### **Questions and Challenges**

- Which event-id contains the system uptime details?
    
- Do you have any events with event-id 6008? If yes, what is the log message about?
    
- What event-id is related to DHCP. Can you find out the exact message for that event-id?
    
- Do you have any events related to ntp sync? If yes, when was done the last sync occur, and what is the ntp source?
    
- Do you have any events with event-id 4321? If yes, what is the message about?
    
- Do you have any events with event-id 1074? What is it about?
    
- Do you have any event related to "Name resolution for the name 123.domain.com timed out after none of the configured DNS servers responded."? If so, what is the event-id?
    

## **HOW TO SAVE WINDOWS EVENT LOGS**

Your system may contain 1000s of events, and you may want to be able to save such entries for offline analysis later. Windows allows you to save logs in different formats for later analysis. Let's go to the next section to practice this feature.

### **SAVING LOGS IN WINDOWS SERVER 2012**

Go to the Event Viewer and select, let's say, the first 10 events from the System log. You can do that by single-clicking on the first event and then, while keeping the Shift key pressed, clicking again on the 10th event).

In order to save the selected System log, you need to right-click on them and select **Save Selected Events…** .

Also, on the Action pane on the right, you can click **Save Selected Events..**.

You have the option to save the logs in one of a number of different formats: .evt, .csv and .txt. Choose any format you wish. Next, you will then be prompted to select the display information. You can select English - United States, then OK.

You can also save entire system logs by right-clicking on the **System _tab under Windows logs tab and click_** Save All Events As..._. Or just click system and on the right pane under Actions, click Save All Events As..._*.

Choose the format and the location to store.

![](https://cdn.cyberranges.com/public/user/5da023fa960f032d10721809/031322f3_save-system-logs.png)

You can also search for a specific pattern in the logs using **Find...** option on the **Action** section on the right of the event viewer.

## **CUSTOM VIEWS**

As a Log Analyst or a System's Administrator, you are required to analyze important system events at least daily. Important events include IP related errors, NetBIOS errors, failed updated and so on. It is not convenient, and rather time-consuming, to search for those logs every time in the event Viewer. To make this process easier, you can create a custom view and specify the list of event-ids you want to be displayed in it. Once it is created, the view (i.e. the search results) will be displayed under **Event Viewer > Custom Views**.

In case you want to customize the view of the logs;

- Right-click on the type of the log (System, Application or Security) > click **View** and then **Add/Remove Columns...**.
    
- You can as well create a custom view of your logs by right-clicking on the type of log > **Create Custom View...**.
    

For example, let's create a custom view to filter all "**Windows updates**" -related events for the last 7 days period.

- Go to Event Viewer > Select and right-click on the type of log to customize (System, Application, Security) > **Custom Views** > **Create Custom View...** or simply from Action window on the right, click **Create Custom View...**.
    
    ![](https://cdn.cyberranges.com/public/user/5da023fa960f032d10721809/1ebaf166_custom-view.png)

See screenshot above.

1. A new setup wizard opens up. You need to select/enter as shown below:
    
2. Logged time: Last 7 days
    
3. Event Level: Select all 5 levels
    
4. "By Log" and from the Event logs: drop down menu "**Applications and Services Logs > Microsoft > Windows**" then scroll down and enable the **WindowsUpdateClient** check-box.
    
5. Then click on "OK"
    

Finally, enter a name and description for this Custom View and click OK.

![](https://cdn.cyberranges.com/public/user/5da023fa960f032d10721809/e1c3b65f_custom-view-name.png)

This search will be saved, and you can see it under Custom Views:

![](https://cdn.cyberranges.com/public/user/5da023fa960f032d10721809/062604e6_custom-view-1.png)

This view will contain only events related to Windows updates.

## **ACTIVE DIRECTORY LOGS**

Active Directory is the core service for Windows Networks. It produces a large number of logs, and it is only available on servers where the Active Directory Role has been enabled. It will be displayed in the **Event Viewer > Applications and Services Logs > Directory Service**.

In this lab, you have logs exported from an Active Directory. Such logs are in the **.evtx** format, and you can import and view them on the event viewer of your server. The filename is **ActiveDirectory.evtx** under the Downloads directory.

Before you can import and view these Active Directory events, you first need to enable **Active Directory services** on your server. To enable the Active directory services;

- Open the **Server Manager**
    
- Select **Add Roles and Features** from **Manage** options.
    
- Click **_Next_** to begin the installation.
    
- Choose **Role-based or feature-based** installation
    
- Under Server Roles, select **Active Directory Domain Services**.
    
- Once you click Add features, a window to install additional services pops up. Choose to add features from popup window.
    
- Install the AD services.
    

**After the installation of AD services, there is no further configuration required in regards with AD.**

After that, go to Event Viewer and Right click on **Event Viewer Local**. Then, select **Open Saved Log…** and select the saved **ActiveDirectory.evtx** from the downloads folder. You will then see a new window opened. Here enter the Name as ActiveDirectory and for Description: Active Directory Events and click on OK.

![](https://cdn.cyberranges.com/public/user/5da023fa960f032d10721809/2b071736_AD-logs.png)

Once it is imported, it will be displayed under "Saved Logs" in the Event Viewer as shown below:

![](https://cdn.cyberranges.com/public/user/5da023fa960f032d10721809/f7ba7790_imported-ad.png)

This is the way you can import logs from remote systems as **.evtx** format. Once imported, analyze the events well, as you will be required to answer some of the scenario challenge questions based on the analysis of this event. Check the **Rules tab**.

### **Questions and Challenges**

Are there any logs which contain recommendations to improve Active directory security? If so, what is the recommendation?

## **WINDOWS SERVER ROLES LOGS**

It is important to monitor the **Roles** changes on a Windows server. For example, if someone removed the DHCP role, how would you know when and who removed it? All the logs related to Roles add/remove are added to the **Setup** logs in Event Viewer.

You have an exported Setup log file (**setup-logs.evtx**) from a Windows 2008 server on the Analyst Downloads directory. Import this file to Event Viewer.

Once you imported "**setup-logs.evtx**" it will be then imported to "**Event Viewer --> Saved Logs --> setup-logs**". You will be required to use the analysis of this sample event log to answer some of the scenario challenge questions. Check the **Rules tab**.

## **CONCLUSION**

This brings us to the end of this scenario.