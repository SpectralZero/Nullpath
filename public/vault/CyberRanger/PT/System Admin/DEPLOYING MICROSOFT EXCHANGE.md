## **INTRODUCTION**

Exchange Server is a mail service platform that enables the administrator to manage emails, calendars, contact, and integration of multiple collaboration tools such as chats, voice as well as video communications. These are components that have proven to be useful to many modern businesses.

An exchange server as a service allows an administrator to manage user and group data communication i.e. mail. An exchange server allows an administrator to manage mailboxes for users and groups in a domain. Once upon a time, the exchange server was a component of the Active directory. It has gotten easier to manage exchange accounts with the Active directory allowing the exchange server to pull some of the already established containers for its use.

There are 2 server roles in Exchange Server 2019 as follows:

- **Mailbox Server:** Hosts the mailbox and public folder databases and also provides MAPI access to Outlook clients. This has been integrated with 3 other roles :
    
    - **Client Access Server (CAS)** that Hosts the client protocols, such as POP3, IMAP4, HTTPS, Outlook Anywhere, Availability service, and Autodiscover service.
        
    - **Hub Transport Server:** responsible for all email flow in the organization, internal routing, and policy enforcement.
        
    - **Unified Messaging Server:** Provides Video and Voice capabilities to an Exchange Server in order to enhance further the collaboration experience.
        
- **Edge Transport Server:** A special transport server intended for installation in DMZ networks to provide secure inbound/outbound email flow for the organization.
    

It is always advisable not to install the Exchange server on the same bare-metal installation as the Active directory. This is because a faulty configuration in one may break the other. Exchange servers are always useful in a domain environment depending on the need of the organization. While similar services are offered online with the use of Office 365, some organizations may want more control in managing the data, users, and how third-party applications are integrated into the company mail. To install the Exchange server, additional hardware or virtual resources may be required to run Exchange and manage mailboxes.

The deployment of Exchange will involve 2 steps:

- Preparing the Active directory
    
- Installing Exchange.
    

In our scenario, let's consider the domain **data.corp**. Our goal will be to deploy an exchange server and integrate it with the domain so that a user will use one account on the domain as well as access emails.**DC.data.corp** is the domain controller.

## **LAB ACCESS GUIDELINES**

To support the completion of this scenario, you are provided with Windows 10 workstation and Windows servers 2019.

|**VM**|**IP**|**Username**|**Password**|
|---|---|---|---|
|ME-001.data.corp|192.168.125.115|Administrator|Password_7|
|DC.data.corp|192.168.125.15|Administrator|admin@12345|
|Windows_10_workstation|192.168.125.50|Admin|p_assword7|

For VPN access steps see the Rules section.

## **PREPARING THE DOMAIN**

The Exchange server (ME-001.data.corp) will need to communicate with the Active directory. For that communication to be seamless, additional components will be added to our Exchange Server to sync with the Active directory. Before starting the process, the exchange server must be a member of the domain. For this exercise, the exchange server has joined the domain **data.corp**.

![](https://cdn.cyberranges.com/public/user/634cef05c0ce0f00078b0ec8/9e757a5f_01_Member_of_Domain.png)

For the next step in preparing the domain, the graphic user interface and Powershell will be used.

The following components will be required moving forward:

- .NET Framework (4.7.2 or 4.7.1).
    
- Visual C++ Redistributable Packages for Visual Studio.
    
- Unified Communications Managed API.
    

For this exercise, all these components are available in the Downloads folder in the **ME-001** server. Also, included in the Downloads folder is the **MS Exchange Server 2019** installation disk.

![](https://cdn.cyberranges.com/public/user/634cef05c0ce0f00078b0ec8/78357e75_1_Exchange_Components.png)

Also, additional server features will be required on the Exchange server. Finally, will need to run Exchange pre-configurations before launching the Exchange server installation.

### Installing .NET Framework, Visual C++ Redistributable Packages for Visual Studio, Unified Communications Managed API

1. On the **ME-001 server,** navigate to Downloads Folder and locate the following files :

- **1_ndp48-x86-x64-allos-enu**
    
- **2_vcredist_x64**
    
- **4_UcmaRuntimeSetup**
    

2. For each of the files mentioned above, right-click and select "**Run as Administrator**" to install the required prerequisites. On the Smart Screen dialog box that pops up, click "**Run**".

![](https://cdn.cyberranges.com/public/user/634cef05c0ce0f00078b0ec8/8c13aa30_2_Installing_Components.png)

> **Note:** You will get a **SmartScreen** alert to proceed with the installation. Click the **"Run"** option to continue with the installation as shown below.

![](https://cdn.cyberranges.com/public/user/634cef05c0ce0f00078b0ec8/e888209a_MicrosoftTeams-image1.png)

3. After installing the components, reboot the server.

![](https://cdn.cyberranges.com/public/user/634cef05c0ce0f00078b0ec8/81ce22da_3_Reboot_Server.png)

4. Now the first step is complete.

### Install Required Active Directory Features

1. For this next step, we will need to use Powershell.

2. From the start button, search for the Powershell interface.

3. Right-click the Powershell app and select "**Run as a different user**".

![](https://cdn.cyberranges.com/public/user/634cef05c0ce0f00078b0ec8/14d6a26c_4_run_powershell.png)

4. Enter the domain Administrator credentials. The required features must be installed using the domain Administrator in order to allow the features to immediately synchronize with the domain containers.

![](https://cdn.cyberranges.com/public/user/634cef05c0ce0f00078b0ec8/ab92ad3b_5_Domain_Credentials.png)

5. Run the following command in the Powershell interface:

```
Install-WindowsFeature NET-Framework-45-Features, RSAT-ADDS, RPC-over-HTTP-proxy, RSAT-Clustering, RSAT-Clustering-CmdInterface, RSAT-Clustering-Mgmt, RSAT-Clustering-PowerShell, Web-Mgmt-Console, WAS-Process-Model, Web-Asp-Net45, Web-Basic-Auth, Web-Client-Auth, Web-Digest-Auth, Web-Dir-Browsing, Web-Dyn-Compression, Web-Http-Errors, Web-Http-Logging, Web-Http-Redirect, Web-Http-Tracing, Web-ISAPI-Ext, Web-ISAPI-Filter, Web-Lgcy-Mgmt-Console, Web-Metabase, Web-Mgmt-Console, Web-Mgmt-Service, Web-Net-Ext45, Web-Request-Monitor, Web-Server, Web-Stat-Compression, Web-Static-Content, Web-Windows-Auth, Web-WMI, Windows-Identity-Foundation
```

> **Note:** Ensure that the installation is successful by checking the fields **Success (True)** and the **Exit Code (Success)** as shown below:

![](https://cdn.cyberranges.com/public/user/634cef05c0ce0f00078b0ec8/320cd7e5_MicrosoftTeams-image2.png)

6. After installing the windows features, navigate back to the **"Downloads"** folder to install the last component: Install **IIS Rewrite Module** (**3_rewrite_amd64_en-US**)

![](https://cdn.cyberranges.com/public/user/634cef05c0ce0f00078b0ec8/9bbb30a0_31_IIS_Rewrite_Module)

### Exchange Server Pre-configurations Settings

1. For this next step, we are still using Powershell. Before getting to Powershell, mount the **Exchange 2019 CU** installation disk image.

2. Navigate to the **Downloads** page and locate the image file "**ExchangeServer2019-x64-CU12**".

3. Right-click the file and select "**mount**" to be able to access the content of the image file.

![](https://cdn.cyberranges.com/public/user/634cef05c0ce0f00078b0ec8/e34deb65_6_Mount_Exchange_Disk.png)

4. Navigate to " **This PC**" to see the root directory of the mounted image: **EXCHANGESERVER2019-X64-CU12.**

![](https://cdn.cyberranges.com/public/user/634cef05c0ce0f00078b0ec8/0728b83b_7_Exchange_Disk_Drive_Letter.png)

5. From the start button, search for the Powershell interface.

6. Right-click the Powershell app and select "**Run as a different user**".

7. Enter the domain Administrator credentials. On the Powershell interface, change to the mounted file directory as shown below:

```
PS C:\Users\Administrator> e:
PS e:\>
```

5. Run the following command in the Powershell interface:

```
PS e:\>./Setup.exe /PrepareSchema /IAcceptExchangeServerLicenseTerms_DiagnosticDataOFF
PS e:\>
PS e:\>./Setup.exe /PrepareAD /OrganizationName:”DATA” /IAcceptExchangeServerLicenseTerms_DiagnosticDataOFF
PS e:\>
PS e:\>./Setup.exe /IAcceptExchangeServerLicenseTerms_DiagnosticDataOFF /PrepareAllDomains
PS e:\>
```

6. At this point, switch over to the Domain Controller and check the Active Directory Users & Computers utility. A new Organization Unit has been created called "Microsoft Exchange Security Groups".

![](https://cdn.cyberranges.com/public/user/634cef05c0ce0f00078b0ec8/3baed0ca_8_New_Doman_Container.png)

This means the synchronization was successful and we may proceed to install Exchange.

7. Back on the Exchange server, reboot the machine before starting the Exchange installation process.

## **INSTALLING EXCHANGE**

The next step is to install Exchange and test its functionality.

1. Open the mounted image from the explorer and scroll down to its root directory to locate the "Setup" file.

2. Press the Shift key and Right-click the **"Setup"** file to select "Run as a different user".

![](https://cdn.cyberranges.com/public/user/634cef05c0ce0f00078b0ec8/f5d60f34_9_Installing_Exchange.png)

3. Enter the domain Administrator credentials. It is important that we use the domain credentials because all settings during this process will be assigned the permissions of the user installing the Exchange service. If the user does not possess domain admin rights, the exchange server will not synchronize with the Active Directory.

> **Note:** The exchange server is not connected to the internet. Therefore, on the initial dialog box select **"Don't check for updates right now"** as shown below:

![](https://cdn.cyberranges.com/public/user/634cef05c0ce0f00078b0ec8/0f2d2849_Screenshotfrom2022-11-2008-21-37.png)

4. In the setup dialog box, accept the terms and click next.

![](https://cdn.cyberranges.com/public/user/634cef05c0ce0f00078b0ec8/2f655b47_10_Accept_Terms.png)

> **Note:** For this exercise, select **"Use recommended settings"** as shown below:

![](https://cdn.cyberranges.com/public/user/634cef05c0ce0f00078b0ec8/7b7e1fba_MicrosoftTeams-image4.png)

5. Select "**Mailboxes**" and select the option to install additional features as required.

![](https://cdn.cyberranges.com/public/user/634cef05c0ce0f00078b0ec8/cf9e608d_12_Select_Mailboxes_Role.png)

> **Note:** For this exercise, we will disable the **"Malware Protection Settings"** feature by clicking the **"Yes"** option as shown below:

![](https://cdn.cyberranges.com/public/user/634cef05c0ce0f00078b0ec8/8bfa7a19_MicrosoftTeams-image5.png)

6. Exchange installer will check the system before installing to ensure all components have been installed on the server. Once verified, click "**install**".

![](https://cdn.cyberranges.com/public/user/634cef05c0ce0f00078b0ec8/8f481190_13_Readiness_Check.png)

> **Note:** The Exchange server is not connected to the internet, therefore the warning above can be ignored. This is part of the anti-malware feature of the Exchange server that requires updates from the internet.

7. There are 13 steps in the installation process, allow the process to run to the end before performing any other task.

![](https://cdn.cyberranges.com/public/user/634cef05c0ce0f00078b0ec8/63218f96_14_Setup_Progress.png)

8. Click the **"Finish"** button when the setup is complete. Reboot the exchange server.

![](https://cdn.cyberranges.com/public/user/634cef05c0ce0f00078b0ec8/aa0edb8b_15_Setup_Complete.png)

9. To log into the Exchange Server, navigate to the start button to find the new entry: "**Microsoft Exchange Server 2019**".

10. Click the drop-down button and select "**Exchange Administrative Center**".

![](https://cdn.cyberranges.com/public/user/634cef05c0ce0f00078b0ec8/4462517a_16_Exchange_Launch.png)

11. The Exchange Administrative Center is accessed through the browser and directs to **"https://localhost/ecp**".

> **Note:** No ssl certificates have been installed for the web admin. Therefore, click on "**More information"** to select **"Go on to the webpage"** as shown below:

![](https://cdn.cyberranges.com/public/user/634cef05c0ce0f00078b0ec8/8dbcd34b_MicrosoftTeams-image6.png)

12. Type in the domain credentials to log in and manage the Exchange server.

![](https://cdn.cyberranges.com/public/user/634cef05c0ce0f00078b0ec8/32d5de83_17_Exchange_Admin_Login.png)

13. If you can log in, Exchange has been successfully installed. A few post-installation settings are required before you can properly manage accounts.

## **POST-INSTALL CONFIGURATION**

Now, we would like to configure the settings that would allow the user with an outlook client to access the mail server from outside the domain.

**Microsoft Outlook Anywhere** is a software feature that allows end users with Microsoft Office Outlook to access corporate email and calendars over the Internet from outside the corporate domain without having to log into a virtual private network (VPN).

Formerly known as RPC over HTTP, Outlook Anywhere allows Exchange administrators to use Group Policy and other Customization Tools to manage how end users outside the corporate domain can connect to corporate Exchange servers. Administrators can use the same secure sockets layer (SSL) certificates and firewall rules they use for Outlook Web App.

### Configure Outlook Anywhere

Follow the next steps to activate Outlook Anywhere:

1. Open and log into the Exchange Admin Center with the Domain Administrator credentials.

2. From the left pane, navigate to the "**servers**" section.

3. On the middle pane under the "**servers**", click on the Exchange server i.e. ME-001.

4. Click on the edit pen icon above the "**NAME**" column.

![](https://cdn.cyberranges.com/public/user/634cef05c0ce0f00078b0ec8/29e9fc5e_18_Outlook_Anywhere_Setup)

5. On the pop-up window, navigate to "**Outlook Anywhere**" on the left side of the window.

![](https://cdn.cyberranges.com/public/user/634cef05c0ce0f00078b0ec8/1483208c_19_Outlook_Anywhere_Setup)

6. On the text boxes appearing on the right side of the window, insert the Fully Qualified Domain Name of the Exchange server i.e. **me-001.data.corp**.

7. Click the "**Save**" button to make the changes.

These settings will be used as the SMTP/POP3/MAPI server when configuring outlook.

### Configure the Service Connection Point (SCP)

A properly configured Exchange server will enable users to automatically discover the mail server and therefore easily access individual mailboxes. This capability is made possible by the Autodiscover setting of the Exchange feature called "Service Connection Point" (SCP). For this exercise, SCP settings will be configured through Powershell.

To install SCP, follow the steps below:

1. Click the Start button and navigate to "**Exchange Management Shell (EMS)"**.

![](https://cdn.cyberranges.com/public/user/634cef05c0ce0f00078b0ec8/286aa8f8_20_SCP_Setup)

2. Right-Click the program and select "**Run as a different user**" and enter the domain Administrator credentials. Powershell will load and you should see the display shown below.

```

         Welcome to the Exchange Management Shell!

Full list of cmdlets: Get-Command
Only Exchange cmdlets: Get-ExCommand
Cmdlets that match a specific string: Help *<string>*
Get general help: Help
Get help for a cmdlet: Help <cmdlet name> or <cmdlet name> -?
Exchange team blog: Get-ExBlog
Show full output for a command: <command> | Format-List

Show quick reference guide: QuickRef
VERBOSE: Connecting to ME-001.data.corp.
VERBOSE: Connected to ME-001.data.corp.
[PS] C:\Windows\system32>
```

3. Type the following command to configure users to auto-discover the Exchange server.

```
Set-ClientAccessService –Identity me-001.data.corp –AutoDiscoverServiceInternalUri https://mail.data.com/Autodiscover/Autodiscover.xml
```

Now, internal users on outlook will easily connect to Exchange during setup.

### Configure Virtual Directories

In order for users to access Exchange services over the internet such as the popular Outlook Web Application(OWA), a web service has to be initiated to make this URL available. These web service applications are built on IIS but are configured by the Exchange server. This allows the IIS web server to make available the URL such as **https://mail.data.com/OWA**. To set up virtual directories, follow the steps below:

1. Open and log into the Exchange Admin Center with the Domain Administrator credentials.

2. Navigate to the "**Servers**" section.

3. On the top pane of the "**Servers**" section, click on "**Virtual Directories"**.

4. Locate and Double-Click "**OWA(Default Web Site)**".

![](https://cdn.cyberranges.com/public/user/634cef05c0ce0f00078b0ec8/7cd6c3ab_21_Virtual_Directories_Setup)

5. Copy the "**Internal URL:**" address and paste it on the **"External URL:"**.

![](https://cdn.cyberranges.com/public/user/634cef05c0ce0f00078b0ec8/de769815_22_Virtual_Directories_Setup)

6. Click on the **"Save"** button to confirm changes.

7. Perform the same task on **ECP, EWS, MAPI, Microsoft-Server-ActiveSync,** and **OAB**.

We will open IIS to finish up the setup:

1. Navigate to "**Server Manager**", click on "**Tools**" and select "**Internet Information Services (IIS) Manager"**.

![](https://cdn.cyberranges.com/public/user/634cef05c0ce0f00078b0ec8/5cdfc39d_23_IIS_Setup)

2. On the left pane of the IIS window, expand the Exchange server and click on "**Application Pools**".

![](https://cdn.cyberranges.com/public/user/634cef05c0ce0f00078b0ec8/a9a48a46_24_IIS_Setup)

3. On the middle section of the window, scroll through the "**Name**" column and locate "**MSExchangeAutodiscoverAppPool"**.

4. Click on "**MSExchangeAutodiscoverAppPool**" to be able to see the "**Actions**" section on the right side of the window.

5. In the "**Actions**" section, click on the "**Recycle**" button under "**Application Pool Task**".

Now the virtual directories will be available to both internal and external users. The exchange server is now ready for administration to all users. To create individual mailboxes for users:

1. Open the Exchange Admin Center and click on the "**Recipients**" section on the right side of the window.

![](https://cdn.cyberranges.com/public/user/634cef05c0ce0f00078b0ec8/2c70d873_25_email_setup)

2. Click on the "**+**" add new icon and select "**User Mailbox**".

3. Click on the **"Browse"** button to locate the domain user you want to create an email for.

![](https://cdn.cyberranges.com/public/user/634cef05c0ce0f00078b0ec8/630b8049_26_email_setup)

4. Click the user to be added and click the **"Ok"** button to add the user.

![](https://cdn.cyberranges.com/public/user/634cef05c0ce0f00078b0ec8/22da9db4_27_email_setup)

5. Click on the "**Save"** button to create the email account.

![](https://cdn.cyberranges.com/public/user/634cef05c0ce0f00078b0ec8/2d292f45_28_email_setup)

To test this account, log into the Windows desktop, open the browser and type the OWA URL we had configured. If you can log into the account then the settings are working as configured.

> **Note:** For the user Jane Doe, change the password from the Active Directory (Server Manager>Tools>Active Directory Users And Computers) in order to access the acount on /owa.

![](https://cdn.cyberranges.com/public/user/634cef05c0ce0f00078b0ec8/07164d37_29_Email_login)

Navigate through the Outlook Web App to see the user folder i.e. **inbox**. Also, you should navigate to the calendar and the distribution list for the domain contacts.

![](https://cdn.cyberranges.com/public/user/634cef05c0ce0f00078b0ec8/e25db563_30_Email_login)

To test the distribution list, click **"People"** icon to view the contact list:

The contact list holds two types of list:

- **Your Contacts:** External emails that have been saved by the user (currently empty)
    
- **Directory:** Active directory distribution list of all users in the domain with emails
    

![](https://cdn.cyberranges.com/public/user/634cef05c0ce0f00078b0ec8/7bc717df_Screenshotfrom2022-11-2010-02-59.png)

## **TEST EMAIL**

To test if the exchange server is truly working, we will attempt to send a test email.

Navigate back to the **"Mail"** section as shown below:

![](https://cdn.cyberranges.com/public/user/634cef05c0ce0f00078b0ec8/c1739805_Screenshotfrom2022-11-2010-03-14.png)

Navigate to the inbox and click on the "New" button to email the Administrator as shown below:

![](https://cdn.cyberranges.com/public/user/634cef05c0ce0f00078b0ec8/05bb439e_Screenshotfrom2022-11-2010-03-24.png)

Click in the **"To"** box to enter the recipient email address. The search tool can assist to add the recipient's address as shown below:

![](https://cdn.cyberranges.com/public/user/634cef05c0ce0f00078b0ec8/4f87134c_Screenshotfrom2022-11-2010-03-43.png)

Once added, put in the "Subject" of the email and type in the message as shown below:

![](https://cdn.cyberranges.com/public/user/634cef05c0ce0f00078b0ec8/91853850_Screenshotfrom2022-11-2010-04-11.png)

Click the "Send" button below the message box to send the email.

Proceed to sign out and log-in as the Administrator as shown below:

![](https://cdn.cyberranges.com/public/user/634cef05c0ce0f00078b0ec8/30cff3fc_Screenshotfrom2022-11-2010-04-58.png)

Once logged-in as the Administrator, notice a new email from Jane Doe as shown below:

![](https://cdn.cyberranges.com/public/user/634cef05c0ce0f00078b0ec8/85030da5_Screenshotfrom2022-11-2010-06-30.png)

This confirms that the exchange server is working as expected.

> **Note:** The Exchange server will require trusted SSL certificates in order to connect the users securely. Steps to achieve this will not be discussed in this scenario.

## **CONCLUSION**

We have come to the end of this scenario.