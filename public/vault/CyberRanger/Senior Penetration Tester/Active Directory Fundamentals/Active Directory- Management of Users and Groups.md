## **INTRODUCTION**

Proper management of users and groups is the cornerstone of network security and operational efficiency. User accounts provide the entry point to the domain, while groups are the primary mechanism for enforcing the Principle of Least Privilege (PoLP). A misconfigured group permission or a poorly managed user account can expose an entire network to unauthorized access. This guide provides the fundamental skills for managing these core Active Directory objects. You will create and organize users and groups using both the Active Directory Users and Computers (ADUC) graphical interface and the command line, and then validate their permissions using a shared resource.

## LAB ACCESS GUIDELINES

To support completion of this scenario, you are provided with a Windows Server and Windows Workstation VM that can be used for configuring Users and Groups on the Active Directory.

Use the browser to access is the GUI.

|   |   |   |   |
|---|---|---|---|
|**VM**|**IP**|**Username**|**Password**|
|Windows Server 2019|192.168.125.15|Administrator|admin@1234567|
|Windows 10|192.168.125.50|admin|p_assword7|

For VPN access steps, see the Rules section.

## **USERS**

The simplest way to manage users is through the **Active Directory Users Tool** (ADUC). This can be accessed from the **Server Manager** as displayed below:

![](https://cdn.cyberranges.com/public/user/62fd3356a85b730007332a00/b8e4d13d_1_ADUC_Menu.png)

## **ORGANIZATION UNIT**

Before creating users and groups, we need containers to organize them. This is the primary role of an Organizational Unit (OU).

> |   |   |
> |---|---|
> ||**Key Point: Group Policy Application**|
> 
> OUs are the smallest unit to which Group Policy Objects (GPOs) can be applied. This makes them essential for delegating administrative permissions and enforcing different security settings for different sets of users and computers.

![](https://cdn.cyberranges.com//public/user/6937f9c9dabdba0ee85a4402/8199d435_adusers1.jpg)

### Create Organization Unit

Before we can begin to create User accounts, OUs and Groups must be set up. To quickly create an OU, navigate to the Active Directory Users And Computers Tools.

Right-click the domain and move mouse pointer to **New**, then select **Organizational Unit**.

![](https://cdn.cyberranges.com/public/user/62fd3356a85b730007332a00/e399d11a_1_2_Create_OU.png)

On the dialog box as shown in the example below, enter the OU name as "**DATA Vendors**" (without the quotes). Also, ensure that the option to "**Protect container from accidental deletion**" is selected. Click the **OK** button to create the OU.

![](https://cdn.cyberranges.com/public/user/62fd3356a85b730007332a00/799598fb_2_OU_Vendors.png)

The OU should now appear on the left side of the ADUC tool window. If it does not appear, click on "**Action**" on the menu bar and select "**Refresh**". If the OU still does not appear, close the ADUC tool window and reopen it again.

The OU can also be created from the command line. To proceed on this front, open the **Command Prompt** with elevated permission: **Run as Administrator**.

![](https://cdn.cyberranges.com/public/user/62fd3356a85b730007332a00/9a4e25c8_3_run_CMD.png)

From the command prompt, type the following commands to create the OUs with the name **"Auditors"** and **"Contractors"**:

> |   |   |
> |---|---|
> ||**Easy to Confuse: Distinguished Names (DN)**|
> 
> When using the command line, it is easy to confuse the hierarchy. Remember that the hierarchy reads from left to right as "child to parent." For example, `ou=Auditors,ou=DATA Vendors` means Auditors is inside DATA Vendors.

```
dsadd ou "ou=Auditors,ou=DATA Vendors,dc=data,dc=corp"
```

![](https://cdn.cyberranges.com/public/user/62fd3356a85b730007332a00/310e1f6d_auitors-ou.png)

```
dsadd ou "ou=Contractors,ou=DATA Vendors,dc=data,dc=corp"
```

![](https://cdn.cyberranges.com/public/user/62fd3356a85b730007332a00/6626edcf_contractors-ou.png)

Back on ADUC you will find the two new OU's created under the **DATA Vendors** OU we had created previously.

![](https://cdn.cyberranges.com/public/user/62fd3356a85b730007332a00/91bf4eca_data-vendors-ou.png)

> |   |   |
> |---|---|
> ||**Reflection Point:** Why is it important to select "Protect container from accidental deletion" when creating an OU?|
> 
> _Model Answer: Active Directory objects can be deleted easily. If an OU containing hundreds of users is deleted by mistake, restoring them can be complex without a recycle bin enabled. This option provides a safety prompt that prevents immediate deletion._

## **CREATE GROUP**

To easily set permissions, grant or deny access to the network across the domain network, **Groups** are required to pass along these settings to multiple users efficiently. Without Groups, permissions would have to be set for each user on the network. While these would be easy for an environment with few users, this would be difficult for a multinational organization with numerous users. User accounts are created and added onto member groups. In these Groups, security options are defined to govern how users will interact in the network with its available resources, e.g. files.

Just like the OU, Groups can be created and managed from ADUC. Let us create a new group with the following descriptions.

Navigate to the Active Directory Users And Computers Tools. Right-click the newly created OU **"Auditors"** under **"DATA Vendors"** and move mouse pointer to **New**, then select **Group** as shown below.

![](https://cdn.cyberranges.com/public/user/62fd3356a85b730007332a00/0e18f0ff_4_create_group.png)

> |   |   |
> |---|---|
> ||**Key Point: Group Types**|
> 
> It is crucial to understand the difference between the two group types. **Security** groups are used to assign permissions to resources (like files or printers). **Distribution** groups are used solely for email lists (like Exchange) and cannot be assigned permissions.

On the dialog box as shown in the example below, enter the Group name as **"Auditors"** (without the quotes). Also, notice the "Group type" section in the bottom right corner of the dialog box. Ensure that the option "Security" is selected. The Security type is responsible for user permissions, while the Distribution type is used by the Exchange service to create a distribution list. Click the OK button to create the Group.

![](https://cdn.cyberranges.com/public/user/62fd3356a85b730007332a00/162c8827_5_add_group_name.png)

The Group should now appear on the left side of the ADUC tool window in the Auditors OU.

![](https://cdn.cyberranges.com/public/user/62fd3356a85b730007332a00/9bd1e1d3_6_Show_group.png)

Groups can also be created from the command prompt. Type the following command to create the group **"Contractors"**:

```
dsadd group "cn=Contractors,ou=Contractors,ou=DATA Vendors,dc=data,dc=corp"
```

![](https://cdn.cyberranges.com/public/user/62fd3356a85b730007332a00/a56e62e3_contractors-group.png)

We should see that the **Contractors** group is created in the **Contractors** OU that is part of the **DATA Vendors** OU.

![](https://cdn.cyberranges.com/public/user/62fd3356a85b730007332a00/04347fb7_contractors-group-show.png)

## **CREATE USER**

When the OU and the Groups are ready, we can proceed to create **User** accounts in the Active Directory. These **User** accounts will allow users to traverse the network, accessing the domain resources e.g. devices, applications, documents among other things. Without a user account, it may be difficult to log into a computer in the network. To quickly create a user in the domain, Active Directory Users And Computers (ADUC) Tool is used.

### Domain User Naming Convention

Generally, it is good practice to use a convention such as first initial and last name (bexample), first name and last name (bobexample), or another convention where it is unlikely two users will have the same username. For this exercise, first initial and last name is what we will use.

To create a user on Active Directory, open the **Server Manager**, go to the **Tools** menu and select **Active Directory Users and Computers**.

Expand the domain and click the **Organizational Unit** to hold the user account. For this example, we will use the "**Auditors**" OU.

Right-click on the right pane and press **New** then select **User** from the options.

![](https://cdn.cyberranges.com/public/user/62fd3356a85b730007332a00/12ba1238_7_Add_user.png)

When the **New Object-User** box displays, enter a First name "**Mark**", Last name "**Jackson**", User logon name "**mjackson**", and click **Next**.

![](https://cdn.cyberranges.com/public/user/62fd3356a85b730007332a00/3e2e0730_8_enter_user_name.png)

Enter a password and ensure only **"password does not expire"** option is checked. For security purposes, passwords should be changed on a regular basis. This can also be set with group policy. Uncheck all other options. Press **Next** and click **Finish**.

> |   |   |
> |---|---|
> ||**Watch out for this: Password Expiration Risks**|
> 
> We are checking "password does not expire" for the purpose of this lab environment to prevent lockout during the exercise. In a production environment, this is a security risk. Best practice dictates that users should be required to rotate their passwords periodically, or use modern Multi-Factor Authentication (MFA) standards.

![](https://cdn.cyberranges.com/public/user/62fd3356a85b730007332a00/42baa71e_9_user_password.png)

The user should now appear in the OU.

![](https://cdn.cyberranges.com/public/user/62fd3356a85b730007332a00/7afd0c6c_10_display_user.png)

To add a user to a group, right-click the user **"mjackson"** and select **"Properties"** as shown below.

![](https://cdn.cyberranges.com/public/user/62fd3356a85b730007332a00/64b7b800_12_user_properties.png)

The **Properties** dialog box presents different tabs. Select the tab labeled **"Member Of"**. In the "**Member Of**" tab, click the **"Add"** button.

![](https://cdn.cyberranges.com/public/user/62fd3356a85b730007332a00/9fd0c8a8_14_group_add.png)

On the **"Select Groups"** dialog box, type the group **"Auditors"** and click the **"OK"** button.

![](https://cdn.cyberranges.com/public/user/62fd3356a85b730007332a00/24199ff2_15_Type_group_name.png)

This will take you back to the Properties dialog box. Click on **"Apply"** and **"OK"** button. The user is now a member of the specified security group.

![](https://cdn.cyberranges.com/public/user/62fd3356a85b730007332a00/6439fc88_16_group_added.png)

> |   |   |
> |---|---|
> ||**Reflection Point:** Why would you choose to assign permissions to a Group rather than adding permissions directly to the User object?|

_Model Answer: Assigning permissions to a user directly makes management difficult as the company grows. If a user changes roles, you have to manually remove every permission. By using groups, you simply remove the user from the group, and they lose all associated access instantly. It scales much better._

Users can also be created from the command prompt. Two methods may be employed

- NET USER
    
- DSADD USER
    

To create a user with the NET USER command, type the following in the command prompt to create the user "**Brian Nelson**". (Note: It will ask you to input a password for the newly created account).

```
net user bnelson * /ADD /FULLNAME:"Brian Nelson" /DOMAIN
```

![](https://cdn.cyberranges.com/public/user/62fd3356a85b730007332a00/a3215992_net-user-add.png)

The user created will be added to the **Users** container. To move the user account to the **"Auditors"** OU, type the following command:

```
dsmove "cn=bnelson,CN=Users,dc=data,dc=corp" -newparent "ou=Auditors,ou=DATA Vendors,dc=data,dc=corp"
```

![](https://cdn.cyberranges.com/public/user/62fd3356a85b730007332a00/be56f94d_dsmove.png)![](https://cdn.cyberranges.com/public/user/62fd3356a85b730007332a00/83e7d84f_dsmove-show.png)

The DSADD command has more options when creating users. Type the commands below to add the user **"Mary Kegan" to the DATA Vendors** OU which will set the password never expires to yes and the user is not disabled**.**

> |   |   |
> |---|---|
> ||**Watch out for this: Command Syntax**|
> 
> When using `dsadd`, pay close attention to spaces. If a name has a space (like "Mary Kegan"), it must be wrapped in quotes. Failing to do so will result in a syntax error.

```
dsadd user "cn=Mary Kegan,ou=Contractors,ou=DATA Vendors,dc=data,dc=corp" -samid mkegan -fn Mary -ln Kegan -display "Mary Kegan" -pwd * -reversiblepwd no -pwdneverexpires yes -disabled no
```

![](https://cdn.cyberranges.com/public/user/62fd3356a85b730007332a00/1d87ce3b_dsadd.png)

We can then add the **mkegan** to the **Contractors** group.

```
net group "Contractors" mkegan /ADD /DOMAIN
```

![](https://cdn.cyberranges.com/public/user/62fd3356a85b730007332a00/dbf4e05f_net-group-add.png)

We can see this in effect when we look at the properties of the **mkegan** user in ADUC.

![](https://cdn.cyberranges.com/public/user/62fd3356a85b730007332a00/b3b7c253_net-group-add-show.png)

> |   |   |
> |---|---|
> ||**Reflection Point:** We can create users via the GUI or the CLI (Command Line). What is a major advantage of using the CLI commands like `dsadd`?|
> 
> _Model Answer: The CLI allows for automation and bulk creation. If you need to create 500 users, doing it one by one in the GUI is slow. With CLI, you can create a script to do it instantly._

### Test Users and Groups

"**Shared Folders**" are one of the resources used in a network environment, to grant and deny access to users. The Active Directory through **Users** and **Groups** is able to set security permission across all network users with regard to accessing shared folders. This next bit will be done on the Windows 10 domain joined workstation. To showcase this, we will use the Users created in the "**Sales**" OU under "**DATA Users**": **jsmith** (password=**P_assword7**) and **jdoe** (password=**P_assword7**).

![](https://cdn.cyberranges.com//public/user/6937f9c9dabdba0ee85a4402/0b9c76b3_adusers2.jpg)

**NOTE:** If you change a user's group membership, the user usually needs to log off and log back on for the new permissions (the new "token") to take effect.

Log in to the Windows 10 machine and click on "**Start**" button, then in the search dialog box type "**run**" and open the Run application.

![](https://cdn.cyberranges.com/public/user/62fd3356a85b730007332a00/092751d3_17_open_run.png)

From the run dialog box, type the path of the shared folder **\\dc\data** as indicated below.

![](https://cdn.cyberranges.com/public/user/62fd3356a85b730007332a00/cb12ef5e_18_type_shared_folder.png)

Enter the User credentials on the login dialog box as shown below.

![](https://cdn.cyberranges.com/public/user/62fd3356a85b730007332a00/99878bfb_19_enter_creds.png)

From the shared folder, different users are allowed to do different things based on the permissions given. For example, the **Sales** group is not able to see other folders under "**DATA**" except "**Sales**" folder.

![](https://cdn.cyberranges.com/public/user/62fd3356a85b730007332a00/7e9e3ac3_20_open_shared.png)

Furthermore, **Users** under the **Sales** group can only view and access assigned folders in the Sales folder.

![](https://cdn.cyberranges.com/public/user/62fd3356a85b730007332a00/23270820_21_open_sales.png)

## **CONCLUSION**

You have successfully performed the essential day-to-day tasks of an Active Directory administrator. You created a structured environment using OUs, managed permissions efficiently with security groups, and created user accounts using both the graphical ADUC tool and powerful command-line utilities. Most importantly, you validated that these configurations correctly enforced access control rules on a network resource, demonstrating the direct link between proper AD management and organizational security.