## **INTRODUCTION**

Internet Information Services (IIS) is a Microsoft web server created for use with the Windows NT family that hosts websites and web applications. This simply means, the web server hosting your Web App, Self Service Portal, and API instances must have IIS installed. The Web Server (IIS) role in Windows Server provides a secure, easy-to-manage, modular, and extensible platform for reliably hosting websites, services, and applications. This scenario will guide you on how it is installed and how various activities such as the creation of websites, Virtual directories, and others are tackled. We shall begin by installing IIS.

## **LAB ACCESS GUIDELINES**

To support the completion of this scenario, you are provided with a Windows Server 2019 VM.

Browser-based access is provided via the web service for GUI and RDP service for web shell.

|**VM**|**IP**|**Username**|**Password**|
|---|---|---|---|
|Windows Server2019|192.168.125.15|Administrator|Admin@12345|

For VPN access steps see the Rules section.  
  

## **INSTALLING IIS**

We shall kick off the **IIS** installation using the following steps:

### Step 1: Start Server Manager

As with all Windows Server roles, we have to go to the **Server Manager** to get started with the installation. Press the “**Windows**” key and search for **Server Manager**. Once open, click on “**Add Roles and Features**“.

![](https://cdn.cyberranges.com/public/user/636df55c5a3421012498586d/eb2593a3_1.png)![](https://cdn.cyberranges.com/public/user/636df55c5a3421012498586d/85f74b6e_2.png)

### Step 2: Click Next on Wizard

On this display page of the “**Add Roles and Features Wizard**“, click “**Next**“.

![](https://cdn.cyberranges.com/public/user/636df55c5a3421012498586d/5322e27d_3.png)

### Step 3: Select Installation Type

On this page, we have, “**Select Installation type page**“, select “**Role-based or feature-based-installation**” and click “**Next**“ as shown below:

![](https://cdn.cyberranges.com/public/user/636df55c5a3421012498586d/91039be9_4.png)

### Step 4: Choose the Destination Server

Select the server you will install IIS on and click “**Next**“.

![](https://cdn.cyberranges.com/public/user/636df55c5a3421012498586d/04ad9870_5.png)

### Step 5: Select Roles to install

On this display page “**Select server roles**” part and check the “**WebServer (IIS)**” box then a pop-up window will come up.

![](https://cdn.cyberranges.com/public/user/636df55c5a3421012498586d/589f78bd_6.png)

### Step 6: Add IIS Features

Once the pop-up window comes, just click on “**Add Features**” and then hit “**Next**“. After that click “**Next**” on the next three consecutive windows as indicated below.

![](https://cdn.cyberranges.com/public/user/636df55c5a3421012498586d/9645b05e_7.png)![](https://cdn.cyberranges.com/public/user/636df55c5a3421012498586d/5611c5f1_9.png)![](https://cdn.cyberranges.com/public/user/636df55c5a3421012498586d/0fef547a_10.png)

### Step 7: Countercheck Selections to be sure of your selected options

Once everything is done correctly, we will finally come to the **Confirm installation selections** page. Click on **Install** and accord it some time to finish after which you just click **Close**.

![](https://cdn.cyberranges.com/public/user/636df55c5a3421012498586d/5812e840_11.png)![](https://cdn.cyberranges.com/public/user/636df55c5a3421012498586d/ef9d865c_12.png)

### Step 8: Prove the Web Server is running

Open the browser on the server and visit the following URL (which is the IP address of the server we have installed the IIS Service on):

```
http://192.168.125.15
```

![](https://cdn.cyberranges.com/public/user/636df55c5a3421012498586d/a44fa804_13.png)

### Alternative IIS Server Role Installation Method**.**

If you want to use PowerShell to install the IIS Windows server then you can do this by entering the following command:

```
C:\> Install-WindowsFeature -Name Web-Server -IncludeManagementTools 
```

![](https://cdn.cyberranges.com/public/user/636df55c5a3421012498586d/9a3b015f_14.png)

> **Please note that While using Powershell to install, you will need to run Powershell with Administrator rights.**

###   
  
Step 9: Hosting a basic HTML file

Let's create a basic html webpage. Open the notepad application as shown below in the screenshot:

![](https://cdn.cyberranges.com/public/user/636df55c5a3421012498586d/188b1a13_nt1.png)

Type the content you wish the webpage to display in the open new notepad file. For this scenario, we will put a simple message:

```
Hi there... Hello Friend, This is IIS Server. Welcome to Cyber Ranges!!! Have Fun
```

Once that is done on the topmost left under the file, click **Save As** as shown below:

![](https://cdn.cyberranges.com/public/user/636df55c5a3421012498586d/fe7f01f2_nt2.png)

The notepad should be saved with the .html extension under the `wwwroot` folder found under `C:\inetpub\wwwroot` Remember the file can be named any name of your choice. For this scenario, we named our file `home.html`.

![](https://cdn.cyberranges.com/public/user/636df55c5a3421012498586d/f53fac97_nt3.png)![](https://cdn.cyberranges.com/public/user/636df55c5a3421012498586d/edc8e47a_nt4.png)

Alternatively, you can save your HTML file anywhere on your PC and then copy the file to the `C:\inetpub\wwwroot` folder.  
  
Having done that let's now add our webpage to the IIS server.

Open **Server Manager** and on the top right you will be able to see **Tools**. Click on it and then click on **Internet Information Services IIS manager** as shown below:

> Note that this can only be done once IIS roles have been successfully deployed.

![](https://cdn.cyberranges.com/public/user/636df55c5a3421012498586d/856530fe_w1.png)

The IIS manager window will open as shown below. First click on the drop-down to list under our machine, in our case DC, right-click **Sites**, and then click **Add Website** as shown below:

![](https://cdn.cyberranges.com/public/user/636df55c5a3421012498586d/c3861bbe_nt5.png)

When you click **Add Website**, the window shown below will pop up. Fill in where the site name should be any name of your choice preferably the name you gave your HTML file above, whereas the **Physical Path** should be the folder where your html file is saved that is `C:\inetpub\wwwroot`.

![](https://cdn.cyberranges.com/public/user/636df55c5a3421012498586d/f5739663_nt6.png)

When you click **Ok**, the window shown below will pop up, click **Yes**, and continue.

![](https://cdn.cyberranges.com/public/user/636df55c5a3421012498586d/e9562362_nt7.png)

After successfully adding our new website to the IIS server, we can see that we have more than one website. In this case, only the default website is running on port 80, thus the **black stop** sign on our new website **home**

![](https://cdn.cyberranges.com/public/user/636df55c5a3421012498586d/d7fffb38_1.png)

We must have the newly added website operational. To accomplish this, we must stop the default website from running on port 80 and restart **home** to run on port 80:

As seen below, right-click on the Default website, select **Manage Website**, and then select **Stop** to stop the Default web page from running on port 80

![](https://cdn.cyberranges.com/public/user/636df55c5a3421012498586d/4be7cb6e_2.png)

Now right-click on **home** select **Manage Website**, and then select **Start** to start the home web page running on port 80.

![](https://cdn.cyberranges.com/public/user/636df55c5a3421012498586d/6d95c624_6.png)

After starting the new website, click on **Default Document** as shown below:

![](https://cdn.cyberranges.com/public/user/636df55c5a3421012498586d/ee31fbb5_nt9.png)

In **Default Document**, place the cursor anywhere within and right-click to add our webpage, which in our case is `home.html` then click **Ok**.

![](https://cdn.cyberranges.com/public/user/636df55c5a3421012498586d/54a4fd55_nt10.png)![](https://cdn.cyberranges.com/public/user/636df55c5a3421012498586d/a337e118_nt11.png)

Once that is done, click on the **Website (Home)** to display the window shown below, Navigate to **Manage Website**, and click **Restart**, upon doing that then click **Browse *:80 (http)** as shown below to access our website on the browser.

![](https://cdn.cyberranges.com/public/user/636df55c5a3421012498586d/0e1b3d4e_nt12.png)

And our website will be displayed on the browser as shown below. Alternatively, you can open your browser and type in the IP address of the Server and the same will be displayed

![](https://cdn.cyberranges.com/public/user/636df55c5a3421012498586d/4232869d_nt13.png)

### That brings us to the end of this scenario, you have successfully deployed the IIS role on Windows Server.