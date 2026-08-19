## **INTRODUCTION**

File and Storage Services include technologies that help you set up and manage one or more file servers, which are servers that provide central locations on your network where you can store files and share them with users. Administrators can use the file and storage services role to set up and manage multiple file servers and their storage capabilities by using Server Manager or Windows PowerShell.

## **LAB ACCESS GUIDELINES**

To support the completion of this scenario, you are provided with a Windows Virtual Machine to receive connections.

Browser-based access is provided via the web service for GUI and ssh service for webshell.

|**VM**|**IP**|**Username**|**Password**|
|---|---|---|---|
|Microsoft Server 2019|192.168.125.80|rangeadmin|password_CR1|

For VPN access steps see the Rules section

## **Practical Applications**

Administrators can use the File and Storage Services role to set up and manage multiple file servers and their storage capabilities by using Server Manager or Windows PowerShell. Some of the specific applications include the following:

- **Storage Spaces** - Use to deploy high availability storage that is resilient and scalable by using cost-effective industry-standard disks.
    
- **Folder Redirection, Offline Files, and Roaming User Profiles** - Use to redirect the path of local folders (such as the Documents folder) or an entire user profile to a network location, while caching the contents locally for increased speed and availability.
    
- **Work Folders** - Use to enable users to store and access work files on personal PCs and devices, in addition to corporate PCs. Users gain a convenient location to store work files and access them from anywhere. Organizations maintain control over corporate data by storing the files on centrally managed file servers and optionally specifying user device policies (such as encryption and lock screen passwords). Work Folders was introduced as a role service in Windows Server 2012 R2.
    
- **Data Deduplication** - Use to reduce the disk space requirements of your files, saving money on storage.
    
- **iSCSI Target Server** - Use to create centralized, software-based, and hardware-independent iSCSI disk subsystems in storage area networks (SANs).
    

Before we get started, we need an unallocated disk of at least 2GB. Open Command Prompt as an administrator, then run the following commands:  
  

```
diskpart
list disk
select disk 0
list volume
select volume 2
shrink desired=5120 minimum=2048
```

![](https://cdn.cyberranges.com/public/user/637642ae5a3421012498f152/b9a892db_shrinkDisk5GB.png)

### Navigate to the Server Manager and Follow the Steps Below:

**1.** From the Server Manager Dashboard, scroll down to File and Storage Services.

![](https://cdn.cyberranges.com/public/user/637642ae5a3421012498f152/50a46773_Filestr1.png)

2. On the File and Storage dashboard window, scroll down to Disks. Navigate to the available File servers i.e windows-server2 and right-click. Select **New Volume.**

![](https://cdn.cyberranges.com/public/user/637642ae5a3421012498f152/b4aa8079_Filestr2.png)

3. On the **Before you Begin** wizard, we are introduced to the process we shall be following through, where one can create a volume, assign it a drive letter or folder, and format it with a file system. Click **Next** to continue.

![](https://cdn.cyberranges.com/public/user/637642ae5a3421012498f152/48fee375_Filestr3.png)

4. On the New Volume wizard, select the file server and Disk that you would like to work with, which in our case will be **Disk 0**. Click, **Next.**

![](https://cdn.cyberranges.com/public/user/637642ae5a3421012498f152/cae296ee_Filestr4.png)

5. Specify the size of the volume that would like the disk to have. In this case, the volume size automatically sets up, however, you can adjust it to a size of your choice but not above the Available Capacity. Click, **Next.**

![](https://cdn.cyberranges.com/public/user/637642ae5a3421012498f152/7b74b505_Filestr5.png)

6. Assign the Drive Letter or folder volume that appears as a folder within a drive. One can give a letter of their choice, .i.e letter **E** or letter **D**. Click, **Next.**

![](https://cdn.cyberranges.com/public/user/637642ae5a3421012498f152/1aef5447_Filestr6.png)

7. On the **Select file system settings** dialog window, the settings remain as default. Click, **Next.**

![](https://cdn.cyberranges.com/public/user/637642ae5a3421012498f152/be5c3d83_Filestr7.png)

8. On the **Confirm selections** dialog window, confirm whether the selected settings are correct. Click **Create** to proceed.

![](https://cdn.cyberranges.com/public/user/637642ae5a3421012498f152/0ea1c828_Filestr8.png)

9. The new volume wizard is completed by installing a few other tasks. Once the tasks are complete, Click **Close.**

![](https://cdn.cyberranges.com/public/user/637642ae5a3421012498f152/78d246c3_Filestr9.png)

10. To Label the New Volume, navigate to the New Volume created **Volume E:** right-click and select **Properties.**

![](https://cdn.cyberranges.com/public/user/637642ae5a3421012498f152/5a44fdf7_Filestr11.png)

11. One can give the New Volume a Label of their choice, for instance, rename it **DATA**. Click, **Apply**

![](https://cdn.cyberranges.com/public/user/637642ae5a3421012498f152/f0eb8675_Filestr12.png)

12. Confirm whether the created volume named DATA appears to be one of the new volumes added.

![](https://cdn.cyberranges.com/public/user/637642ae5a3421012498f152/76ec71d5_Filestr13.png)

## **PRACTICAL FILE AND STORAGE SERVICES APPLICATION**

**Work Folders** is one of the useful application examples that allows users to store and access work files on home computers and devices in addition to business computers. The ability to keep work files in a handy location and access them from anywhere benefits users.

Some specific applications for Work Folders include:

- Provide users access to their work files from both work and personal computers and devices through a single point of access.
    
- When the PC or device is next connected to the Internet or an intranet, you can access work files while offline and sync them with the central file server.
    
- Deploy with existing deployments of Folder Redirection, Offline Files, and home folders
    
- Use existing file server management technologies, such as file classification and folder quotas, to manage user data
    
- Create security policies that tell users to use a lock screen password and encrypt work folders on their devices and PCs.
    
- Use Work Folders with Failover Clustering to deliver a high-availability solution.
    

## **STEPS TO DEPLOY WORK FOLDERS IN SERVER MANAGER.**

**1.** On the Server Manager Dashboard, scroll down to Shares. Navigate to Tasks and Select **New Share.**

![](https://cdn.cyberranges.com/public/user/637642ae5a3421012498f152/1b02faa7_Fstr15.png)

2. On **Select the profile for this share** dialog, Select **SMB Share-Quick**.It presents the fastest way to create an SMB file share. Click, **Next.**

![](https://cdn.cyberranges.com/public/user/637642ae5a3421012498f152/caf9238a_Fstr16.png)

3. On **Select the server and path for this share** dialog, under share location, Select Volume E and Click, **Next.**

![](https://cdn.cyberranges.com/public/user/637642ae5a3421012498f152/87ea2d63_Fstr19.png)

4. On **Specify share name** dialog, specify the Share name of your choice for the work folders i.e my preferred Share Name is **PoliciesAndProcedures**.Click **Next.**

![](https://cdn.cyberranges.com/public/user/637642ae5a3421012498f152/c52661d7_Fstr20.png)

5. The next dialog window is **Configure share settings**. By default, the **Allow caching of share** is enabled, which allows content to be available to offline users. Select **Enable access-based enumeration** which displays only files and folders that a user has permission to access. Click,**Next.**

![](https://cdn.cyberranges.com/public/user/637642ae5a3421012498f152/4d37bdd2_Fstr21.png)

6. **Specify permissions to control the access** dialog window, this enables one to customize permissions in relation to which files and folders should be accessed by a certain group of people or users. In this case, we shall have the settings as default.Cick, **Next.**

![](https://cdn.cyberranges.com/public/user/637642ae5a3421012498f152/4d6dc669_Fstr22.png)

7. Confirm the correct settings and then Click **Create.**

![](https://cdn.cyberranges.com/public/user/637642ae5a3421012498f152/e4dad2ef_Fstr23.png)

8. On the final **View results** dialog window, The share creates successfully. Click, **Close**.

![](https://cdn.cyberranges.com/public/user/637642ae5a3421012498f152/b0b12be9_Fstr24.png)

9. Navigating to the folder using **File Explorer**, shows **PoliciesAndProcedures** folder was created successfully.

![](https://cdn.cyberranges.com/public/user/637642ae5a3421012498f152/0cd97ee7_Fstr25.png)

## **CONCLUSION**

Administrators can use Work Folders as Roles and Features for File and Storage services to provide users with access to their work files while keeping centralized storage and control over the organization’s data