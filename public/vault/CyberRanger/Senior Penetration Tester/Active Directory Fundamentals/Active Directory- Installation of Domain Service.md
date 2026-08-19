## LAB ACCESS GUIDELINES

To support completion of this scenario, you are provided with Windows 10 and Windows Server 2019 VMs.

Browser based access is provided via the web service for GUI and physical console.

|   |   |   |   |
|---|---|---|---|
|**VM**|**IP**|**Username**|**Password**|
|Windows Server 2019|192.168.125.15|Administrator|admin@12345|
|Windows 10|192.168.125.50|admin|p_assword7|

For VPN access steps, see the Rules section.

## INTRODUCTION

In this scenario, you will configure a Windows Server 2019 instance as a Domain Controller by installing Active Directory Domain Services (AD DS). Subsequently, you will join a Windows 10 workstation to this newly established domain. Mastering the deployment of AD DS is a critical skill for cybersecurity professionals, providing the foundation for centralized network administration, identity management, and security policy enforcement within enterprise environments.

## TO INSTALL AD DS BY USING SERVER MANAGER

Establishing a Domain Controller requires two distinct phases: installing the necessary server roles and promoting the server to manage the domain. This separation ensures the binaries are present before the directory service is configured.

> |   |   |
> |---|---|
> ||**Key Point: Static IP Configuration**|
> 
> Before installing AD-DS, give the server a meaningful name and assign a static IP address. **NB:** This scenario has a pre-configured static IP address (192.168.125.15) for the AD-DS. You do not need internet to configure Active Directory Domain Service.

### Phase 1: Role Installation

1. In the **Server Manager**, click **Manage** and click **Add Roles and Features** to start the **Add Roles and Features Wizard**.

![Add Roles and Features](https://cdn.cyberranges.com/public/user/63048d16a85b7300073365d7/ac93f29f_add-roles-and-features.png)

2. On the **Before you begin** page, select **Installation type** and click **Role-based or feature-based installation**, click **Next**.

![Installation Type](https://cdn.cyberranges.com/public/user/63048d16a85b7300073365d7/6fdbd7f8_role-based-feature-installation.png)

3. On the **Select destination server** page, click **Select a server from the server pool**, click the name of the server where you want to install AD DS and then click **Next**.

![Select Destination Server](https://cdn.cyberranges.com/public/user/63048d16a85b7300073365d7/9d481c5b_ds1.png)

4. In the **Select server roles** page, click **Active Directory Domain Services**, then on the **Add Roles and Features Wizard** dialog box, click **Add Features**, and then click **Next**.

![Select Server Roles](https://cdn.cyberranges.com/public/user/63048d16a85b7300073365d7/18c3c200_adds-feature.png)![Add Features Dialog](https://cdn.cyberranges.com/public/user/63048d16a85b7300073365d7/3ecf1a81_ad-role-features.png)

5. On the **Select features** page, select any additional features you want to install. For this scenario we shall go with the defaults, and click **Next**.

![Select Features](https://cdn.cyberranges.com/public/user/63048d16a85b7300073365d7/b734f29e_features-tab.png)

6. On the **Active Directory Domain Services** page, review the information and then click **Next**.

![AD DS Information](https://cdn.cyberranges.com/public/user/63048d16a85b7300073365d7/b3a43d41_adds-confirm.png)

7. On the **Confirm installation selections** page, click **Install**.

![Confirm Installation](https://cdn.cyberranges.com/public/user/63048d16a85b7300073365d7/f01b7bf1_confirm-install.png)

> |   |   |
> |---|---|
> ||**Reflection Point:** Why are the "Installation" and "Promotion" steps separated into two distinct actions rather than one single click?|
> 
> _Model Answer: Separation allows administrators to install the binaries (software files) on a base image or multiple servers simultaneously without immediately configuring them. This is critical for scripted deployments and creating templates where the specific domain configuration (promotion) happens later._

### Phase 2: Domain Configuration and Promotion

8. On the **Results** page, verify that the installation succeeded, and click **Promote this server to a domain controller** to start the Active Directory Domain Services Configuration Wizard.

![Installation Results](https://cdn.cyberranges.com/public/user/63048d16a85b7300073365d7/58da950b_ds3.png)

9. On the **Deployment Configuration** page, click **Add a new forest** and then type the name of the root domain (for example, **data.corp**).

![Deployment Configuration](https://cdn.cyberranges.com/public/user/63048d16a85b7300073365d7/5c6b312a_ds5.png)

> |   |   |
> |---|---|
> ||**Easy to Confuse: Functional Levels**|
> 
> It is common to confuse Forest and Domain Functional Levels. The **Forest** level determines the capabilities across the entire environment and the minimum OS for _any_ DC in the forest. The **Domain** level only affects the specific domain. You cannot have a Domain Functional Level lower than the Forest Functional Level.

10. On the **Domain Controller Options** page, select the domain and forest functional levels, click **Domain Name System (DNS) server**, specify the DSRM password of your choice, and then click **Next**.

![Domain Controller Options](https://cdn.cyberranges.com/public/user/63048d16a85b7300073365d7/c1b94081_ds7.png)

11. On the **DNS Options** page (which appears only if you install a DNS server), click **Update DNS delegation** as needed. If the Update DNS Delegation option is not available, click **Next**.

![DNS Options](https://cdn.cyberranges.com/public/user/63048d16a85b7300073365d7/e5f96f36_dns-options.png)

**NOTE:** It is normal to see a warning about DNS Delegation here if you are creating the first root domain in a new forest, as there is no parent zone to authorize the delegation yet.

12. On the **Additional Options** page, type a new NetBIOS domain name (**DATA**) or verify the default NetBIOS name of the domain, and then click **Next**.

![Additional Options](https://cdn.cyberranges.com/public/user/63048d16a85b7300073365d7/df581c95_ds8.png)

13. On the **Paths** page, accept the default locations for the Active Directory database, log files, and SYSVOL folder, and click **Next**.

![Paths](https://cdn.cyberranges.com/public/user/63048d16a85b7300073365d7/ecb312c0_paths.png)

14. On the **Review Options** page, confirm your selections, click **View script** if you want to export the settings to a Windows PowerShell script, and then click **Next**.

![Review Options](https://cdn.cyberranges.com/public/user/63048d16a85b7300073365d7/fd79ca71_review-options.png)

15. On the **Prerequisites Check** page, confirm that prerequisite validation completed and then click **Install**.

![Prerequisites Check](https://cdn.cyberranges.com/public/user/63048d16a85b7300073365d7/38274cd6_prereq-check.png)

16. On the **Results** page, verify that the server was successfully configured as a domain controller. The server will be restarted automatically to complete the AD DS installation.

![Results](https://cdn.cyberranges.com/public/user/63048d16a85b7300073365d7/70c8bbef_DS15.png)

Give the server a minute or two to reboot for all the configurations to take place. You can then access the server to verify that the installation was completed successfully.

![Installation Verified](https://cdn.cyberranges.com/public/user/63048d16a85b7300073365d7/62f1e078_adds-installation.png)

With the Active Directory Domain Services successfully installed and the server promoted to a Domain Controller, the infrastructure is ready to manage endpoints. The next phase involves connecting a client workstation to this newly created domain to verify operational functionality.

## ADDING A MACHINE TO A DOMAIN

Endpoints must be manually joined to the domain to authorize communication with the Domain Controller. This process configures the client to use the domain's DNS and establishes a machine account within Active Directory.

> |   |   |
> |---|---|
> ||**Watch out for this: DNS Configuration**|
> 
> Ensure the workstation uses the Domain Controller's IP (192.168.125.15) as its Primary DNS server. If the workstation is set to an external DNS (like Google's 8.8.8.8), it will not be able to resolve the local domain name "data.corp" and the join attempt will fail.

Log in to the Windows 10 machine and follow the steps below to add it to the domain.

1. Open **Control Panel** by clicking on the Start button and searching for "control panel".

![Control Panel](https://cdn.cyberranges.com/public/user/63048d16a85b7300073365d7/9b6bc81d_control-panel.png)

2. Navigate to **System and Security**, and then click **System**.

![System and Security](https://cdn.cyberranges.com/public/user/63048d16a85b7300073365d7/b858a727_pc011.png)![System](https://cdn.cyberranges.com/public/user/63048d16a85b7300073365d7/0291b266_system.png)

3. Under Computer name, domain and workgroup settings, click **Change settings**.

![Change Settings](https://cdn.cyberranges.com/public/user/63048d16a85b7300073365d7/7c47e8fe_pc02.png)

4. On the **System Properties** window that pops up, click on **Change** to rename this computer and change its domain or workgroup.

![System Properties](https://cdn.cyberranges.com/public/user/63048d16a85b7300073365d7/6bc82a6e_change.png)

5. On the Computer Name/Domain name tab, change and add the preferred name of the workstation (**PC01**).

![Computer Name](https://cdn.cyberranges.com/public/user/63048d16a85b7300073365d7/ae189657_pc03.png)

6. Click **Domain**, type the name of the domain (**data**) and then click **OK**. It will prompt you for a username and password. We can use the domain **Administrator** account and the password **admin@12345** to complete the process.

![Credentials](https://cdn.cyberranges.com/public/user/63048d16a85b7300073365d7/d6395725_user-pwd.png)

7. Once you click **Ok** after inputting the username and password, the machine should successfully join the domain.

![Joined Domain](https://cdn.cyberranges.com/public/user/63048d16a85b7300073365d7/f8d77bcb_DS16.png)

8. Click **OK**, and then restart the computer.

> |   |   |
> |---|---|
> ||**Reflection Point:** If the workstation still fails to join the domain after configuring the correct IP and DNS settings, what other network layer components might be interfering?|
> 
> _Model Answer: Firewalls (both the Windows Firewall on the server/client and network firewalls) may be blocking the necessary ports for AD DS communication, such as port 53 (DNS), 88 (Kerberos), 389 (LDAP), or 445 (SMB)._

## CONCLUSION

You have successfully deployed a Domain Controller and joined a client workstation to the domain. These actions establish the fundamental structure of a Windows network, enabling centralized authentication and policy management essential for securing enterprise environments.