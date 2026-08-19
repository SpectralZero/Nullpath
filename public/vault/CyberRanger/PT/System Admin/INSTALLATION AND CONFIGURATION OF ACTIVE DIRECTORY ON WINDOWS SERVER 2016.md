This guide assumes you have a working Windows Server (Windows Server 2016 is used here). For this scenario, a working non-configured Windows Server 2016 has already been provided.

## **INSTALLATION**

Navigate to the start button, search and open **Server Manager** as shown below:

![](https://cdn.cyberranges.com/public/user/5f5b1526afd5c80006674619/27ebe6b5_001cp1.png)

You should see the following:

![](https://cdn.cyberranges.com/public/user/5f5b1526afd5c80006674619/be3d6e1e_002.png)

From the Server Manager Dashboard, click on **Add roles and features** as follows:

![](https://cdn.cyberranges.com/public/user/5f5b1526afd5c80006674619/f7b3bf58_003.png)

On the wizard that opens, click on **Next**.

Select **Role-based or feature-based installation** and click **Next** as follows:

![](https://cdn.cyberranges.com/public/user/5f5b1526afd5c80006674619/d0244f82_004-1.png)

Select the server by highlighting the row and select **Next** as follows:

![](https://cdn.cyberranges.com/public/user/5f5b1526afd5c80006674619/e22cc5f6_005.png)

Select **Active Directory Domain Services** and then select **Next**:

![](https://cdn.cyberranges.com/public/user/5f5b1526afd5c80006674619/33b8fae3_006.png)

Click on **Add Features** and **Next** as follows:

![](https://cdn.cyberranges.com/public/user/5f5b1526afd5c80006674619/c9523e67_007.png)

You shouldn’t have to select anything at the Select features, so just select **Next** as follows:

![](https://cdn.cyberranges.com/public/user/5f5b1526afd5c80006674619/5bb17a8a_008.png)

Click **Next** on the AD DS section as follows:

![](https://cdn.cyberranges.com/public/user/5f5b1526afd5c80006674619/0cbbed25_009.png)

On the confirmation window, review everything and then click **Install**.

![](https://cdn.cyberranges.com/public/user/5f5b1526afd5c80006674619/9a62553e_010.png)

The installation will begin.

When the installation is complete, you need to now promote the server to a domain controller.

Click **Promote this server to a domain controller** (small hyperlink in the results window)

![](https://cdn.cyberranges.com/public/user/5f5b1526afd5c80006674619/c5352457_011.png)

Or, if you clicked **Close**, click on the yellow exclamation mark in the upper-right section of the Server Manager Dashboard and click on **Promote this server to a domain controller**.

![](https://cdn.cyberranges.com/public/user/5f5b1526afd5c80006674619/0f6ac52f_012.png)

Select **Add a new forest**, type in a domain name that you want to use (pro-tip: use something like <something>. Internal), then click **Next**.

For this tutorial, I am using **TESTDOMAIN.internal**

![](https://cdn.cyberranges.com/public/user/5f5b1526afd5c80006674619/00e6d1ae_013.png)

Type in a password you want to use for DSRM, then click **Next** as follows:

![](https://cdn.cyberranges.com/public/user/5f5b1526afd5c80006674619/9626ca05_014.png)

Click **Next** on the DNS Options page as follows:

![](https://cdn.cyberranges.com/public/user/5f5b1526afd5c80006674619/a6f8426e_015.png)

Click **Next** on the Additional Options page as shown below:

![](https://cdn.cyberranges.com/public/user/5f5b1526afd5c80006674619/4df88a0c_016.png)

Click **Next** on the Paths sections as follows:

![](https://cdn.cyberranges.com/public/user/5f5b1526afd5c80006674619/b2dbd9f2_017.png)

Click **Next** on **Review Options** page to view set up options:

![](https://cdn.cyberranges.com/public/user/5f5b1526afd5c80006674619/1ccf11a4_018.png)

The server will run a prerequisites check, if any of the checks fail, this will return an error and possible fix to the issue. The AD configuration will not proceed if a prerequisite check fails. Once the issue is fixed, click **rerun prerequisite check** and proceed with the installation if everything checks.

In our case administrator account password has an issue, you will get the following warning when you click next:

![](https://cdn.cyberranges.com/public/user/5f5b1526afd5c80006674619/8ed61d69_019.png)

Open the **Control Panel** > **User Accounts** > **User Accounts** > **Manage another account** and ensure the local administrator account has a strong password.

![](https://cdn.cyberranges.com/public/user/5f5b1526afd5c80006674619/18270ea1_020.png)

Click on the **Administrator** account, and then click on Create a password if it does not have one, like my case:

![](https://cdn.cyberranges.com/public/user/5f5b1526afd5c80006674619/74dd8756_021.png)

Now head back to the server manager, and click on **Rerun prerequisite check**:

![](https://cdn.cyberranges.com/public/user/5f5b1526afd5c80006674619/4b88e95a_023.png)

You should not see any warning about the administrator account password now.

On the prerequisites check, click on **Installation** as shown below:

![](https://cdn.cyberranges.com/public/user/5f5b1526afd5c80006674619/558d165f_024.png)

The installation (promotion process) will begin. The server will reboot during this process.

When the installation is complete, log back in (this time you will be logging into the server with domain credentials).

Now let’s verify Active Directory is set up, and our server is classified as a DC (domain controller). From within **Server Manager**, click **Tools,** then **Active Directory Users and Computers.**

![](https://cdn.cyberranges.com/public/user/5f5b1526afd5c80006674619/29db38b0_025.png)

Expand the domain root (in my case, it’s **TESTDOMAIN.internal**), then double-click on Domain Controllers.

![](https://cdn.cyberranges.com/public/user/5f5b1526afd5c80006674619/26fd5a5c_26.png)

Congratulations. You have successfully set up Active Directory!