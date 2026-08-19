## INTRODUCTION

Active Directory trusts are the foundation for resource sharing and authentication between different domains or forests. In cybersecurity, understanding how to properly configure and audit trusts is critical, as they are often exploited by attackers to move laterally across network boundaries, such as in a corporate merger or a multi-tenant environment. This guide provides a step-by-step process to configure two fundamental trust types - a two-way trust between separate forests and an automatic parent-child trust. You will use core administrative tools, including DNS Manager and Active Directory Domains and Trusts, to establish and validate these relationships.

## LAB ACCESS GUIDELINES

To support the completion of this scenario, you are provided with Windows 10 workstation and Windows servers 2019.

|VM|IP|Username|Password|
|---|---|---|---|
|tele.corp|192.168.125.225|Administrator|P_assword7|
|data.corp|192.168.125.15|Administrator|admin@12345|
|DC_eu_data_corp|192.168.125.115|Administrator|P_assword7|
|Windows_10_workstation|192.168.125.50|jsmith|P_assword7|

For VPN access steps see the Rules section.

## CREATING ROOT FOREST TRUST

With the lab environment ready, we will begin by establishing the network foundation required for a cross-forest connection. A forest trust is a manually created, transitive trust between two forest root domains. This allows users and resources in any domain of one forest to be authenticated by and access resources in any domain of the other forest, subject to permissions.

### PREREQUISITES - ESTABLISHING DNS RESOLUTION

Before a trust can be established, each forest's Domain Controllers must be able to resolve the names of the other forest. We will achieve this using Conditional Forwarders.

> |   |   |
> |---|---|
> ||**Watch out for this: DNS Configuration**|
> |A trust will fail to create or validate if DNS is not configured correctly. This is the most common point of failure.|

### Creating Secondary Zone

1. On the DC of **data.corp** open the DNS manager that is accessible through the Server Manager.

![](https://cdn.cyberranges.com/public/user/6320c8d616b3e500079fa810/d6a2bafd_data2.png)

2. Expand the **DC.data.corp** -> **Forward Lookup Zones** and right click **data.corp** and select **Properties**.

![](https://cdn.cyberranges.com/public/user/6320c8d616b3e500079fa810/4e96a0e3_data3.png)

3. Navigate to **Zone Transfer** then select the **Allow zone transfer** check box and ensure the **To any server** option is selected and click on **OK**.

![](https://cdn.cyberranges.com/public/user/6320c8d616b3e500079fa810/9405974d_daat4.png)

4. On the DC of **tele.corp** open the DNS Manager and expand the **Forward Lookup Zones**, as we did previously on data.corp DC, right-click **tele.corp** and select **Properties**.

![](https://cdn.cyberranges.com/public/user/6320c8d616b3e500079fa810/733fd929_tele5.png)

5. Navigate to **Zone Transfer** then select the **Allow zone transfers** check box and ensure the **To any server** option is selected and finally click **OK**.

![](https://cdn.cyberranges.com/public/user/6320c8d616b3e500079fa810/43cde8ff_tele6.png)

### Setting up Conditional Forwarders

1. Open the DNS Manager on the DC of **data.corp** and right-click **Conditional Forwarders** and select **New Conditional Forwarders**.

![](https://cdn.cyberranges.com/public/user/6320c8d616b3e500079fa810/82ae6662_tele9.png)

2. In the DNS Domain field enter `tele.corp` and in the IP Address enter `192.168.125.225` and click **OK**.

![](https://cdn.cyberranges.com/public/user/6320c8d616b3e500079fa810/ea040b0c_data9.png)

3. Open the DNS Manager on the DC of **tele.corp** and right-click **Conditional Forwarders** and select **New Conditional Forwarders**.

![](https://cdn.cyberranges.com/public/user/6320c8d616b3e500079fa810/fce39db1_tele7.png)

4. In the DNS Domain field enter `data.corp` and in the IP Address enter `192.168.125.15` and click **OK**.

![](https://cdn.cyberranges.com/public/user/6320c8d616b3e500079fa810/c9d17ca1_tele8.png)

> |   |   |
> |---|---|
> ||**Reflection Point: DNS Strategy**|
> 
> Why do we use Conditional Forwarders for this task?
> 
> _Model Answer: Conditional Forwarders allow the DNS server to route queries for a specific domain name (e.g., tele.corp) to a specific IP address (the other forest's DC). This is more efficient and secure than Root Hints for private networks and does not require the full zone transfer overhead of a Secondary Zone._

### Verifying Connectivity

Ping the two domain controllers for DNS resolution and network connectivity for reachability.

Ensure DC **data.corp** reaches DC **tele.corp**. Run the following commands in a cmd session on the **data.corp** DC to confirm that the configurations have been applied:

```
ping 192.168.125.225 
ping tele.corp
```

![](https://cdn.cyberranges.com/public/user/6320c8d616b3e500079fa810/8c291582_datadns.png)

Ensure DC **tele.corp** reaches DC **data.corp**. Run the following commands in a cmd session on **tele.corp** DC to confirm that the configurations have been applied:

```
ping 192.168.125.15 
ping data.corp
```

![](https://cdn.cyberranges.com/public/user/6320c8d616b3e500079fa810/cbc3204a_teledns.png)

## CREATING A FOREST TRUST RELATIONSHIP

With DNS resolution working, we can now create the trust relationship itself. The process must be completed on both forest root DCs.

### Configuring the Trust Initiator (tele.corp)

1. On the Dashboard page, in the **tele.corp** DC Server Manager, navigate to **Tools**, and go to **Active Directory Domains and Trusts**.

![](https://cdn.cyberranges.com/public/user/6320c8d616b3e500079fa810/4d43a9d0_tele11.png)

2. Right-click the **tele.corp** domain icon and select **Properties**.

![](https://cdn.cyberranges.com/public/user/6320c8d616b3e500079fa810/b90a9da3_tele12.png)

3. Click on the **Trusts** tab on the window that opens, and click on **New Trust** which will initiate the New Trust Wizard. Click **Next** on the welcome screen.

![](https://cdn.cyberranges.com/public/user/6320c8d616b3e500079fa810/872f20bf_tele13.png)

4. On the New Trust Wizard screen, under **Trust Name** enter `data.corp` as we are running the wizard from tele.corp, then click **Next**.

![](https://cdn.cyberranges.com/public/user/6320c8d616b3e500079fa810/dcb621e3_tele14.png)

5. On the New Trust wizard window, under **Trust Type** dialog box, select **Forest Trust** and click **Next**.

![](https://cdn.cyberranges.com/public/user/6320c8d616b3e500079fa810/2b17cbda_tele15.png)

> |   |   |
> |---|---|
> ||**Key Point: Forest Trust vs. External Trust**|
> 
> The External Trust would be an NTLM type (non-transitive) trust while a Forest Trust is used to build a transitive trust (A transitive trust can be used to extend trust relationships with other domains).

6. On the **Direction of Trust** window, you can select Two-way, One-way: incoming or One-way: outgoing trust, demonstrating the flexibility of establishing the trust from either domain. In this case, select **Two-way** trust and click **Next**.

![](https://cdn.cyberranges.com/public/user/6320c8d616b3e500079fa810/01c682fb_tele16.png)

7. When you select a two-way trust, you will be presented with the **Sides of Trust** dialog. Select the option to create **This domain only** and click **Next**.

![](https://cdn.cyberranges.com/public/user/6320c8d616b3e500079fa810/433caa0d_tele17.png)

> |   |   |
> |---|---|
> ||**Key Point: Sides of Trust**|
> 
> NB: Select create for both domains if you have credentials of the other domain server.

8. On the **Outgoing Trust Authentication Level** dialog box, select the **Forest Wide Authentication** option. This is the authentication level for the trust going from the local forest to the other (remote) forest. Click **Next**.

![](https://cdn.cyberranges.com/public/user/6320c8d616b3e500079fa810/fd415513_tele18.png)

9. Set the **Trust password**. Choose a password of your choice but ensure you remember this password as we will need it on the data.corp domain when we set up the trust there. Click **Next**.

![](https://cdn.cyberranges.com/public/user/6320c8d616b3e500079fa810/8180c572_tele19.png)

10. On the **Trust Selections Complete** window, we are presented with a summary of the previously selected configuration that will be applied when the trust relationship is created. If everything checks out click **Next**.

![](https://cdn.cyberranges.com/public/user/6320c8d616b3e500079fa810/e9c191f3_tele30.png)

11. On the next **Trust Creation Complete** window, we get the status of the changes that have been applied. We can proceed by clicking **Next**.

![](https://cdn.cyberranges.com/public/user/6320c8d616b3e500079fa810/7ad3e962_tele31.png)

12. On the **Confirm Outgoing Trust** window, we are going to select **No, do not confirm the outgoing trust**, and click **Next**.

![](https://cdn.cyberranges.com/public/user/6320c8d616b3e500079fa810/8a4a1e1e_tele34.png)

13. On the next **Confirm Incoming Trust** window, select **No, do not validate the incoming trust** which does not require any authentication. Click **Next**.

![](https://cdn.cyberranges.com/public/user/6320c8d616b3e500079fa810/167a94b9_tele35.png)

14. On the final page, **Completing the New Trust Wizard**, the status changes to Trust relationship created successfully. We can click **Finish** to complete the process on the tele.corp domain.

![](https://cdn.cyberranges.com/public/user/6320c8d616b3e500079fa810/d19d10dd_tele37.png)

### Configuring the Trust Partner (data.corp)

For this trust to function, it must also be created in the other root domain. Ensure that the same trust password is used in both domains.

1. In the Dashboard page, in **data.corp** DC Server Manager, navigate to **Tools**, and go to **Active Directory Domains and Trusts**. Right-click the **data.corp** domain icon and select **Properties**. Click on the **Trusts** tab then click on **New Trust** and it will initiate the New Trust Wizard. Click **Next** on the welcome screen.

![](https://cdn.cyberranges.com/public/user/6320c8d616b3e500079fa810/7cb00e8d_data12.png)

2. In the **Trust Name** screen, enter the name of the other domain, In this case, we are running the wizard from data.corp, so enter `tele.corp` in this field, then click **Next**.

![](https://cdn.cyberranges.com/public/user/6320c8d616b3e500079fa810/8ca97dcd_data13.png)

3. In the New Trust Wizard window, under **Trust Type** dialog box, select **Forest Trust** to build a transitive trust.

![](https://cdn.cyberranges.com/public/user/6320c8d616b3e500079fa810/bd4fa66f_daat14.png)

4. In the **Direction of Trust** screen, select a **two-way trust**.

![](https://cdn.cyberranges.com/public/user/6320c8d616b3e500079fa810/221f281d_data15.png)

5. In the **Sides of Trust** dialog box, select the option to create **This domain only**.

![](https://cdn.cyberranges.com/public/user/6320c8d616b3e500079fa810/792167f2_data16.png)

6. In the **Outgoing Trust Authentication Level**, select **Forest Wide Authentication**. Click **Next**.

![](https://cdn.cyberranges.com/public/user/6320c8d616b3e500079fa810/52c6ae20_data17.png)

7. Set the **Trust password**.

> |   |   |
> |---|---|
> ||**Watch out for this: Password Mismatch**|
> |Use the same password used when we configured the trust on the tele.corp domain. If they do not match, the trust creation will appear to succeed, but validation will fail.|

Click **Next**.

![](https://cdn.cyberranges.com/public/user/6320c8d616b3e500079fa810/0566696f_tele20.png)

8. In the **Trust Selection Complete** wizard dialog box we can confirm the configurations we want are correct. Click **Next**.

![](https://cdn.cyberranges.com/public/user/6320c8d616b3e500079fa810/b9454b7d_tele21.png)

9. In the **Trust Creation Complete** dialog we see the trust relationship was successfully created. Click **Next**.

![](https://cdn.cyberranges.com/public/user/6320c8d616b3e500079fa810/1b50d3a4_tele22.png)

10. Under **Confirm Outgoing Trust** window, select **No, do not confirm the outgoing trust**. This is because we will be validating the trust in the next step. Click **Next**.

![](https://cdn.cyberranges.com/public/user/6320c8d616b3e500079fa810/e1993200_data100.png)

11. Under **Confirm incoming Trust** window, select **No, do not validate the incoming trust**. Click **Next**.

![](https://cdn.cyberranges.com/public/user/6320c8d616b3e500079fa810/47403569_data101.png)

12. Completing the New Trust Wizard, the status changes to Trust relationship created successfully. Click **Finish**.

![](https://cdn.cyberranges.com/public/user/6320c8d616b3e500079fa810/7da5176d_data500.png)

### Validating the Trust Relationship

The final step after the configuration of the trust relationship is to validate the Incoming and Outgoing trust for both domains.

1. Logon to the **tele.corp** Domain Controller and validate the incoming trust by clicking, **Properties** then **Validate**. Click **OK**.

![](https://cdn.cyberranges.com/public/user/6320c8d616b3e500079fa810/c2c9eadf_tele101.png)

2. In this step, select **No, do not validate the incoming trust**. Click **OK**. Remember to validate the outgoing trust using the same steps.

> |   |   |
> |---|---|
> ||**Easy to Confuse: Incoming vs. Outgoing Validation**|
> 
> We do not validate the incoming trust unless you have the credentials of a user with administrative privileges in the data.corp domain.

![](https://cdn.cyberranges.com/public/user/6320c8d616b3e500079fa810/95ae84fa_Screenshotfrom2022-10-0320-35-01.png) ![](https://cdn.cyberranges.com/public/user/6320c8d616b3e500079fa810/dfb33aaf_tele100.png)

An Active Directory Domain Services dialog box pops up, select **No**.

![](https://cdn.cyberranges.com/public/user/6320c8d616b3e500079fa810/951dd43d_tele900.png)

3. Logon to **data.corp** domain and validate the incoming trusts by clicking **Properties**, then click **Validate** and click **OK**.

![](https://cdn.cyberranges.com/public/user/6320c8d616b3e500079fa810/cb6d2ebc_data200.png)

4. In this step, select **No, do not validate the incoming trust**, unless you have the credentials of a user with administrative privileges in the tele.corp domain. Click **OK**. Remember to validate the outgoing trust using the same steps.

![](https://cdn.cyberranges.com/public/user/6320c8d616b3e500079fa810/b028427a_data201.png) ![](https://cdn.cyberranges.com/public/user/6320c8d616b3e500079fa810/65bbf840_data205.png)

An Active Directory Domain Services dialog box pops up, select **No**.

![](https://cdn.cyberranges.com/public/user/6320c8d616b3e500079fa810/913305b2_data900.png)

That completes the setting up of the Trust Relationship between the root domains data.corp and tele.corp.

### Functional Test: Accessing Shared Resources

To test the trust relationship, create a shared folder in the tele.corp domain and access the shared folder using the workstation which is in data.corp domain. If the shared folder is accessed successfully, the trust between the two AD forest is configured.

1. Logon to the **tele.corp** Domain Controller and create a folder. Give it any preferred name e.g: `tele`

![](https://cdn.cyberranges.com/public/user/6320c8d616b3e500079fa810/731f7932_tele116.png)

2. Create files in tele folder and give a preferred name e.g: `Tele Files`.

![](https://cdn.cyberranges.com/public/user/6320c8d616b3e500079fa810/defdd304_tele130.png)

3. On the tele.corp DC's Server Manager dashboard, select **File and Storage Services**, and click **Shares**. On the Top left, click **TASKS** and select **New Share**.

![](https://cdn.cyberranges.com/public/user/6320c8d616b3e500079fa810/3a130f8c_ruth2.png)

4. On the Select the profile for this share window, under Select Profile -> File share profile select, **SMB Share-Quick**. Click, **Next**.

![](https://cdn.cyberranges.com/public/user/6320c8d616b3e500079fa810/27a53483_ruth3.png)

5. On the Select the server and path for this share window, under Share Location, select **Type a custom path**, and Click **Browse**.

![](https://cdn.cyberranges.com/public/user/6320c8d616b3e500079fa810/dbfc40ec_ruth4.png)

6. On the Select Folder window, select the folder that was previously created, i.e `tele`, then Click **Select Folder**.

![](https://cdn.cyberranges.com/public/user/6320c8d616b3e500079fa810/2c751b98_ruth5.png)

7. On the Specify share name window, under Share Name, the Local path to share and Remote path to share is displayed. Click, **Next**.

![](https://cdn.cyberranges.com/public/user/6320c8d616b3e500079fa810/3e63ea91_ruth6.png)

8. On the Configure share settings window, check the **Enable access-based enumeration** which enables the displaying of files and folders that a user has permission to access. Click, **Next**.

![](https://cdn.cyberranges.com/public/user/6320c8d616b3e500079fa810/ff9ec035_ruth7.png)

9. On the Specify permission to control access window, unless one would like to customize permissions, we shall proceed with the default permissions. Click, **Next**.

![](https://cdn.cyberranges.com/public/user/6320c8d616b3e500079fa810/27c259fc_ruth8.png)

10. On the Confirm selections window, confirm that all the settings are correct, and then click **Create**.

![](https://cdn.cyberranges.com/public/user/6320c8d616b3e500079fa810/58e606ee_ruth9.png)

11. The shared has been successfully created. Click, **Close**.

![](https://cdn.cyberranges.com/public/user/6320c8d616b3e500079fa810/70fa4adc_ruth10.png)

12. Log on to the data.corp Domain Controller and confirm that John Smith is one of the users using the Active Directory Users and Computers utility that is accessible through the Tools menu on the Server Manager dashboard. Expand the tree under data.corp and there will be an Organizational Unit (OU) called DATA Users that has another OU called Sales under which the user can be found.

![](https://cdn.cyberranges.com/public/user/6320c8d616b3e500079fa810/f4151d67_data566.png)

13. With that confirmed, we can log in to the Windows 10 workstation that is part of the data.corp domain. On the log-in page, click **Other User** and enter the username as `jsmith` and password as `P_assword7`.

![](https://cdn.cyberranges.com/public/user/6320c8d616b3e500079fa810/60fe45b7_Active-Directory-Forestlogin.png) ![](https://cdn.cyberranges.com/public/user/6320c8d616b3e500079fa810/49ed17a6_Active-Directory-Forestlogin2.png)

14. Once logged in we can use the Run prompt to access the content of the tele folder that is on the tele.corp DC. To access this, click on the Start button and type run in the search bar, and click on the Run program. In the Run, prompt type the following command:

```
\\dc02\tele
```

and Click **Ok** to Run.

![](https://cdn.cyberranges.com/public/user/6320c8d616b3e500079fa810/99c4395e_tele128.png)

John Smith, a user in data.corp domain, has successfully accessed the files in tele.corp domain shared folder. Therefore, Forest trust relationship between the two AD has been configured.

![](https://cdn.cyberranges.com/public/user/6320c8d616b3e500079fa810/defdd304_tele130.png)

## CREATING PARENT-CHILD TRUST

The manual cross-forest trust is now operational. The next phase involves expanding the internal structure of the `data.corp` forest by adding a child domain, which differs from the previous exercise by utilizing an automatic, implicit trust model.

A Parent-Child Trust is the relationship established between a domain and a sub-domain. This type of trust is always transitive and two-way. This means that both domains get to authenticate requests from domains in the forest and share resources. Before any steps can be taken to establish a Parent-Child Trust, the DNS address must be configured on the interface attached to child domain server. The DNS IP address will be the IP address of the Parent domain (192.168.125.15).

### Installing Active Directory Domain Services

In order to establish a Parent-Child Trust, the sub-domain DC will be joined to the domain of the Parent. As shown below, the Child domain controller is not yet configured (still showing the default workgroup).

![](https://cdn.cyberranges.com/public/user/6320c8d616b3e500079fa810/495c6a40_1_setup_ADDS.png)

1. First, click **Manage** on the top-right side of the **Server Manager** window and select **Add Roles and Features**. This is done to install Active Directory Domain Services. This is necessary to configure a child domain.

![](https://cdn.cyberranges.com/public/user/6320c8d616b3e500079fa810/c118a6ec_2_Sel_ARAF.png)

2. In the Add Roles and Features Wizard, click the Next button to Server Roles. In the **Server Roles** section, click on the option box for **Active Directory Domain Services** and click on Next to proceed.

![](https://cdn.cyberranges.com/public/user/6320c8d616b3e500079fa810/c475b38d_3_sel_server_role.png)

3. Next, ensure the **Include management tools** check box is checked, and click **Add Features** on the pop-up dialog box to add additional features required for the Active Directory Domain Services (ADDS).

![](https://cdn.cyberranges.com/public/user/6320c8d616b3e500079fa810/54c437ce_4_click_Add_features.png)

4. Proceed to click Next on all subsequent sections leading to the Confirmation section as shown below. Click the **Install** button to install the ADDS Role.

![](https://cdn.cyberranges.com/public/user/6320c8d616b3e500079fa810/4ecba64c_5_install_feature.png)

5. At this point, the process can be followed by the progress bar or just clicking the **Close** button. Once the installation is complete, a notification will pop up on the Server Manager window.

![](https://cdn.cyberranges.com/public/user/6320c8d616b3e500079fa810/0f75f313_6_close_ARAF.png)

### Joining the Child Server to the Parent Domain

1. The next step is to join the sub-domain DC to the domain. On the Server Manager window, click on the **WORKGROUP** link to navigate to the system properties dialog box.

![](https://cdn.cyberranges.com/public/user/6320c8d616b3e500079fa810/3497bd14_7_join_domain.png)

2. On the System Properties dialog box, click on the **Computer Name** tab and click on the **Change** button. This step will bring up the Computer Name/Domain Changes dialog box.

![](https://cdn.cyberranges.com/public/user/6320c8d616b3e500079fa810/ce2041c8_8_sel_change.png)

3. In Computer Name/Domain Changes dialog box, locate the Member of section and click on the **Domain** radio button to activate the domain text box. Enter the Parent domain name `data.corp` as shown below and click the **OK** button.

![](https://cdn.cyberranges.com/public/user/6320c8d616b3e500079fa810/b9644a44_9_type_domain_name.png)

4. In order to join the Parent domain, the administrator credentials must be given. Enter the credentials as provided in the Lab Access Guideline section above and click **OK**.

![](https://cdn.cyberranges.com/public/user/6320c8d616b3e500079fa810/fcfd9725_10_enter_domain_creds.png)

5. In order for the configuration to be completed, the server must be restarted. The system will prompt for a reboot after joining the domain. Click OK to action this. Give the server a minute or two to fully boot up and log back into it. Navigate to the Server Manager window to confirm that it is part of the domain as shown below.

![](https://cdn.cyberranges.com/public/user/6320c8d616b3e500079fa810/a9ce846c_11_confirm_domain_join.png)

### Promoting the Server to a Domain Controller

1. The last step in this exercise, is to create the Parent-Child trust. Navigate to the Notifcation area on the Server Manager window. There is a notification that has been sitting there since the Active Directory Domains Services was installed. This is the ADDS post-deployment configuration. Click on the **Alert** icon and click on the **Promote this server to a domain controller** link. This is the same step required to setup a domain but with a few differences. This step will launch the Active Directory Domains Services Deployment wizard.

![](https://cdn.cyberranges.com/public/user/6320c8d616b3e500079fa810/6569ed20_12_setup_ADDT.png)

2. In the first step of the wizard, select the radio option labeled **Add a new domain to an existing forest**. This is the option required for a Parent-Child trust. When this option is selected, additional items will appear that will be required to configure the trust.

> |   |   |
> |---|---|
> ||**Easy to Confuse: Forest vs. Domain Options**|
> 
> Be careful not to select "Add a new forest" or "Add a new domain controller to an existing domain." We are creating a _new_ Child Domain within the existing _data.corp_ forest structure.

- Ensure that the Select domain type is set to **Child Domain**. With the drop down arrow, rectify this option if that is not the case.
- Click on the Parent domain name text box and type the full name of the Parent domain `data.corp` as shown below.
- Click on the New domain name text box and type the child domain `eu` as shown below.

In order for the Parent-Child trust to be created, type in the data.corp domain administrator credentials. To do this, click on the **Change** button under the Supply the credentials to perform this operation section as shown below.

![](https://cdn.cyberranges.com/public/user/6320c8d616b3e500079fa810/ff7b070a_13_add_child_domain.png)

3. On the pop-up box, type in the required credentials as shown below. Click **OK** to submit and close the pop-up box. Click the **Next** button to proceed forward with the configuration.

![](https://cdn.cyberranges.com/public/user/6320c8d616b3e500079fa810/5b8083ac_14_enter_parent_domain_cred.png)

4. The next section of the wizard is the Domain Controller Options. In this section, proceed to the Type the Directory Services Restore Mode (DSRM) password area of the dialog box. Enter the desired DSRM password as shown below. Pick a password of your choice. Click the **Next** button to proceed with the configuration.

**NOTE:** This password is critical for disaster recovery if the Domain Controller fails. It is not the same as the Domain Admin password.

![](https://cdn.cyberranges.com/public/user/6320c8d616b3e500079fa810/4851ecae_15_DSRM_setup.png)

5. The next step is the Additional Options section. The wizard will auto-generate The NetBios domain name. Should this not happen for any unknown reason, type in the Child domain name `EU` as shown below. Click the **Next** button to proceed with the configuration.

![](https://cdn.cyberranges.com/public/user/6320c8d616b3e500079fa810/a43b5751_16_setup_netbios.png)

6. Click the Next button for the subsequent sections proceeding to the Prerequisites Check section. The wizard will proceed to check all the previous steps to ensure all entries were done correctly. When the check passes as shown below, click the **Install** button at the bottom of the wizard window.

![](https://cdn.cyberranges.com/public/user/6320c8d616b3e500079fa810/a3e6620a_17_install_child_domain.png)

7. When the installation process completes successfully, the server will require another reboot for the final step. Click the **Close** button on the pop-up window to restart the server. Once again, give it a minute or two to fully boot up and then lob back in to the server.

### Verifying the Parent-Child Trust

Now the Parent-Child trust has been created. To confirm this, navigate to the Server Manger. Click the Tools menu as shown below and click Active Directory and Domains Trust (ADDT). This step can be achieved on both Parent and Child domains.

![](https://cdn.cyberranges.com/public/user/6320c8d616b3e500079fa810/02642991_18_confirm_trust.png)

1. In the ADDT window, proceed to the left-hand side of the window. Click on the Parent domain **data.corp** to reveal the Child domain. Righ-click the Child domain **eu.data.corp** and select **Properties**.

![](https://cdn.cyberranges.com/public/user/6320c8d616b3e500079fa810/5e5ed7a9_19_child_properties.png)

2. Notice the trust has already been created indicating the Parent domain as data.corp. Perform the same with the Parent domain to confirm.

![](https://cdn.cyberranges.com/public/user/6320c8d616b3e500079fa810/174cd055_20_confirm_trust.png)

3. We can log in to the data.corp DC and verify that the Child Trust has been established by navigating to the Server Manager. Click the Tools menu as we did previously on eu.data.corp and click Active Directory and Domains Trust. Click on the Parent domain data.corp to reveal the Child domain. Right-click data.corp and select Properties and open the Trust tab to see the configuration as shown below.

![](https://cdn.cyberranges.com/public/user/6320c8d616b3e500079fa810/151e1794_21_confirm_parent_trust.png)

4. Still on data.corp DC under ADDT, right-click the eu.data.corp domain and select Manage as shown below.

![](https://cdn.cyberranges.com/public/user/6320c8d616b3e500079fa810/d9fa811a_22_manage_child_domain.png)

5. From the Parent domain, in our case data.corp, the child domain of eu.data.corp can be managed. Users , Groups, and OUs can be added or removed as from the Active Directory Users and Computers window shown below.

![](https://cdn.cyberranges.com/public/user/6320c8d616b3e500079fa810/685f182c_23_child_ADUC.png)

> |   |   |
> |---|---|
> ||**Reflection Point: Why was the Parent-Child trust automatic?**|
> 
> _Model Answer: When a new domain is created within an existing forest, Active Directory automatically creates a two-way, transitive trust relationship between the new child domain and its parent. This ensures seamless authentication and resource access across the forest boundary without requiring the manual configuration steps needed for a Cross-Forest Trust._

## CONCLUSION

In this guide, you successfully configured two distinct types of Active Directory trusts. First, you manually established a two-way forest trust between data.corp and tele.corp, a common task during company mergers, which required careful DNS configuration. Second, you created a parent-child trust by promoting a new child domain, eu.data.corp, which is an automatic and fundamental part of expanding an AD forest. Mastering these processes is a core skill for managing and securing complex, multi-domain enterprise environments.