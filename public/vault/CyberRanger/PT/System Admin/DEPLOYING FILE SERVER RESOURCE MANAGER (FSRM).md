## **INTRODUCTION**

File Server Resource Manager(FSRM) is a role service in Windows Server that helps you manage and understand the files and folders on a file server by scheduling file management tasks and storage reports, classifying files and folders, configuring folder quotas, and defining file screening.

## **LAB ACCESS GUIDELINES**

A Windows server VM is provided for this scenario and can be accessed via a web service for a browser-based GUI.

|**VM**|**IP**|**Username**|**Password**|
|---|---|---|---|
|Microsoft server2019|192.168.125.80|rangeadmin|password_CR1|

For VPN access steps see the Rules section.

### Features of File Server Resource Manager(FSRM)

Administrators can categorize and manage stored data in file servers through the FSRM feature in Windows Server's File and Storage Services server role.

File Server Resource Manager includes the following features:

- Quota management - allows you to set a maximum amount of storage space for a volume or folder, which can be automatically applied to newly created folders on a drive. Moreover, you can create quota templates that can be used with fresh volumes or folders.
    
- File Classification Infrastructure (FCI) - automates data organization by categorizing files based on predefined rules. This helps you to gain a clearer picture of the data's sensitivity and distribution. Additionally, FCI allows you to define policies (like encryption or access restrictions) based on the classification. Classification rules can be used for automatic categorization, while users can also manually classify specific files.
    
- File Management Tasks - make it possible for you to use a conditional policy or action on files depending on their classification. Examples of requirements for a file management task include; the location of the file, its classification features, its creation date, its last modification date, or the most recent access to the file. A file management job can expire files, encrypt files, or execute a custom command, among other things.
    
- File screening management - enables you to regulate the kinds of files that users are allowed to store on a file server. The number of extensions that can be stored on your shared files might be restricted. For instance, you can design a file screen that prohibits the storing of MP3 files in shared personal folders on a file server.
    
- Storage reports - assist you in identifying patterns in disk consumption and the classification of your data. Other than that, you can monitor attempts by a particular user group to store unwanted data.
    

The features included with FSRM can be configured and managed from the File Server Resource Manager app or by using Windows PowerShell.

### Installing FSRM on Windows Server 2019 using Server Manager

The FSRM gives greater control over folder quotas and allows one to implement file screening, file management tasks, and generate storage reports. Let's get started by installing the File Server Resource Manager.

1. Firstly, open the Server Manager and go to Manage, then Add Roles and Features**.**
    

![](https://cdn.cyberranges.com/public/user/6401c4d3d3eed4001edea37c/bc2a9ba1_FSRM1.png)

1. Click through the `Before you begin` dialog screen. This wizard helps you install roles, roles services, or features. Click, **Next.**
    

![](https://cdn.cyberranges.com/public/user/6401c4d3d3eed4001edea37c/90eb053d_FSRM2.png)

1. On the `Select installation type` dialog, select the `Role-based or feature-based installation`option then click, **Next.**
    

![](https://cdn.cyberranges.com/public/user/6401c4d3d3eed4001edea37c/6884feec_FSRM3.png)

1. On the `Select destination server`page you can view all the servers which you manage and choose the one you wish to deploy the role on. In this case, it is **windows-server2**. Highlight it and click **Next**.
    

![](https://cdn.cyberranges.com/public/user/6401c4d3d3eed4001edea37c/719ed9c0_FSRM4.png)

1. On the `Select Server roles` dialog, scroll to the `File and Storage Services` dropdown and check the `File Server Resource Manager`box. You will be prompted to install additional features that are necessary for FSRM.
    

![](https://cdn.cyberranges.com/public/user/6401c4d3d3eed4001edea37c/d839d9b3_FSRM5.png)

1. One cannot install File Server Resource Manager unless some role services or features are also installed. Click **Add Features** on the pop-up.
    

![](https://cdn.cyberranges.com/public/user/6401c4d3d3eed4001edea37c/fac5ec88_FSRM6.png)

1. On the `Select server roles` screen, verify that both _File and Storage Services_ and _File Server Resource Manager_ are checked. Click, **Next**.
    

![](https://cdn.cyberranges.com/public/user/6401c4d3d3eed4001edea37c/63ca4d3b_FSRM7.png)

1. On the `Select features` dialog, scroll down to check whether the _File Services Tools_ option has been checked under _Remote Server Administration_ and _Roles Administration Tools_. Once verified, click **Next.**
    

![](https://cdn.cyberranges.com/public/user/6401c4d3d3eed4001edea37c/df30be41_FSRM8.png)

1. On the _Confirm Installation selections_ dialog, confirm the features added and click **Install**
    

![](https://cdn.cyberranges.com/public/user/6401c4d3d3eed4001edea37c/6bfc89ef_FSRM9.png)

1. On the `Installation progress` dialog screen, you can view the ongoing installation on the File server.
    

![](https://cdn.cyberranges.com/public/user/6401c4d3d3eed4001edea37c/bf7a94ba_FSRM10.png)

1. Once the installation is completed successfully, click **Close**.
    

![](https://cdn.cyberranges.com/public/user/6401c4d3d3eed4001edea37c/7031a874_FSRM11.png)

The File Server Resource Manager administrative tool should be visible from the Server Manager. Click on _Tools_ and scroll to File Server Resource Manager.

![](https://cdn.cyberranges.com/public/user/6401c4d3d3eed4001edea37c/5f8500cb_FSRM13.png)![](https://cdn.cyberranges.com/public/user/6401c4d3d3eed4001edea37c/8ba4e53c_FSRM12.png)

### Installing FSRM on Server 2019 using PowerShell

Installing FSRM on Windows Server 2019 with PowerShell is much faster than using the GUI. With Administrator rights, run the following PowerShell command:

```
Import-Module Servermanager
```

![](https://cdn.cyberranges.com/public/user/6401c4d3d3eed4001edea37c/8680fd82_FSRMp1.png)

```
Install-WindowsFeature –Name FS-Resource-Manager –IncludeManagementTools
```

![](https://cdn.cyberranges.com/public/user/6401c4d3d3eed4001edea37c/99ca7d89_POWERSHELL2.png)

The File Server Resource Manager has been successfully installed together with the Management tools. To confirm this, navigate to the Server Manager Dashboard, click on Tools, and scroll down to locate FSRM.

![](https://cdn.cyberranges.com/public/user/6401c4d3d3eed4001edea37c/5f8500cb_FSRM13.png)

## **CONCLUSION**

File Server Resource Manager is one of the best-recommended file servers which gives greater control over folder quotas, file screening, and generating storage reports.