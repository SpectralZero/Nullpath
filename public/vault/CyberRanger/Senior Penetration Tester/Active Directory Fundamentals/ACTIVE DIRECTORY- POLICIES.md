## **INTRODUCTION**

Active Directory Group Policy functions as the central nervous system for configuration management and security enforcement in Windows environments. For security professionals, mastering Group Policy Objects (GPOs) is critical for hardening the attack surface, enforcing least privilege, and ensuring compliance at scale. This scenario utilizes Windows Server 2019 and Windows 10 to demonstrate practical application, moving beyond basic administration to implementing granular controls that secure the Active Directory infrastructure against unauthorized access and configuration drift.

## LAB ACCESS GUIDELINES

To support the completion of this scenario, you are provided with a Windows 10 VM and a Windows Server 2019 VM.

Browser-based access is provided via the web service for GUI.

|   |   |
|---|---|
|**VM**|**IP**|
|Windows 10|192.168.125.50|
|Windows Server 2019|192.168.125.15|

For VPN access steps see the Rules section.

## **WHAT IS GROUP POLICY?**

Active Directory Group Policy is a Microsoft Windows feature that provides system administrators with a wide array of advanced settings that can apply to user and computer accounts within a Windows environment. 

Every Windows host has a Local Group Policy Editor to manage local settings. For this scenario, we will focus on Group Policy within a domain context for managing users and computers in Active Directory. 

Group Policy is a powerful tool for managing and configuring user settings, operating systems, and applications. Group Policy can also be used as a potent tool for managing security in a domain environment. 

### Group Policy Objects (GPOs) 

A Group Policy Object (GPO) is a collection of policy settings that can be applied to users or computers. GPOs include policies concerning aspects like screen lock timeout, disabling USB ports, enforcing a custom domain password policy, installing software, managing applications, customizing remote access settings, and more. 

Every GPO has a unique name and is assigned a Globally Unique Identifier (GUID). A GPO can be linked to a specific Organizational Unit (OU), domain, or site. A single GPO can be linked to multiple containers, and any container can have multiple GPOs applied to it. These can be applied to individual users, hosts, or groups by being applied directly to an OU. Every GPO contains one or more Group Policy settings that may apply at the local machine level or within the Active Directory context. 

### Active Directory Group Policy Precedence

When objects are placed within other objects, the child objects can inherit the Group Policy configurations of its parent container. This can also lead to an object being associated with multiple Group Policies.

> |   |   |
> |---|---|
> ||**Key Point: Precedence Order (LSDOU)**|
> 
> The order of application is **L**ocal, **S**ite, **D**omain, then **O**rganizational **U**nit. The last policy applied wins, meaning OU settings generally take precedence over Domain settings.

The specific hierarchy of precedence is as follows: 

1. **Local Group Policy**
    
    These policies are defined directly on the host locally, outside the domain. Any setting here will be overwritten if a similar setting is defined at a higher level. 
    
2. **Site Policy**
    
    These are any policies that are specific to the Enterprise Site where the host resides.
    
    A good example of this is Access Control policies. For example, a specific department or “site” requires a higher level of authentication for access to specific resources to function. To achieve this, the administrator can specify those particular settings at the site level and ensure that they are linked so that domain policy does not overwrite them. This technique can also be used for actions like resource sharing for specific users on specific sites.
    
3. **Domain Policy**
    
    These policies will be uniformly applied across the domain as a whole. 
    
4. **Organizational Unit (OU)**
    
    These settings would affect users and computers who belong to specific OUs. This is where administrators place any unique settings here that are role-specific.
    
    For
    
    example, mapping of a particular shared drive that is only meant to be used by a certain department, or the ability for only approved IT support staff to utilize log gathering tools on a host. 
    
5. **Organizational Unit (OU) Policies nested within other Organizational Units (OUs)**
    
    ![](https://cdn.cyberranges.com//public/user/69380b26dabdba0ee85a44a5/59b66725_adpolicies.jpg)
    
    These settings are special bespoke permissions for objects within nested Organizational Units (OUs).
    
    For example, providing a subset of approved IT support staff to utilize an elevated PowerShell or command prompt.
    

## **CREATING AND APPLYING A GROUP POLICY**

Configuring Group Policy Objects (GPOs) allows administrators to enforce security baselines across the domain efficiently, reducing manual configuration drift. In this scenario, you will create and apply a GPO for a user group by utilizing the Virtual Machines provided.

### Creating the Group Policy Object (GPO)

To create your first Group Policy Object, complete the following steps **in order** on the Domain Controller (DC) virtual machine (this virtual machine is called **windows_server2019** on the servers tab of your scenario):

1. Go to Server Manager > Tools > Group Policy Management
    
    ![](https://cdn.cyberranges.com/public/user/62fde5cba85b730007332eeb/64b4baae_2022-08-25_21-00.png)
2. Expand "Forest: data.corp", "Domains", "data.corp", and right click on Group Policy Objects and select New.
    
    ![](https://cdn.cyberranges.com/public/user/62fde5cba85b730007332eeb/b06b4a39_2022-08-25_21-06.png)
3. Enter the name of the GPO, in our case "Sales Policy", and click OK.
    
    ![](https://cdn.cyberranges.com/public/user/62fde5cba85b730007332eeb/7d4b86ce_2022-08-25_21-39.png)

> |   |   |
> |---|---|
> ||**Reflection Point:** Why is it considered best practice to create a new GPO (like "Sales Policy") rather than simply editing the existing "Default Domain Policy"?|

_Model Answer: Editing the Default Domain Policy affects every object in the domain and makes troubleshooting difficult. Creating specific, granular GPOs allows for targeted application (like just to Sales) and easier rollback if issues occur._

1. Your new GPO should now appear under Group Policy Objects. Right-click on it and select Edit.
    
    ![](https://cdn.cyberranges.com/public/user/62fde5cba85b730007332eeb/e17b081c_2022-08-25_21-40.png)
2. You will create a simple GPO for our Sales users that will display a message every time they attempt to log in to their workstations.
    
    Go to Computer Configuration > Policies > Windows Settings > Security Settings > Local Policies > Security Options > Interactive logon: Message text for users attempting to log on.
    
    ![](https://cdn.cyberranges.com/public/user/62fde5cba85b730007332eeb/ee43720c_2022-08-25_21-19.png)
3. Double click "Interactive logon: Message text for users attempting to log on" to open the Group Policy Management Editor.
    
    Select the "Define this policy setting in the template" checkbox, and enter any message that you wish to display. Then click "OK"
    
    ![](https://cdn.cyberranges.com/public/user/62fde5cba85b730007332eeb/9392ffb8_2022-08-25_21-22.png)
4. It is polite to have a title for your message. Double click "Interactive logon: Message title for users attempting to log on".
    
    ![](https://cdn.cyberranges.com/public/user/62fde5cba85b730007332eeb/012144a1_2022-08-25_21-25.png)
5. Select the "Define this policy setting" checkbox, enter a polite title for your message and click OK when done. Then click "OK".
    
    ![](https://cdn.cyberranges.com/public/user/62fde5cba85b730007332eeb/ad7b9d01_2022-08-25_21-29.png)
6. Finally, close the Group Policy Management Editor.
    

With the basic policy structure created, the next step is to apply specific security controls. You will now **disable PowerShell** for the Organizational Unit to which this policy will be applied (Sales Users) to restrict command-line vectors.

1. In the Group Policy Management window, expand "Forest: data.corp", "Domains", "data.corp", "Group Policy Objects", and right-click "Sales Policy". Then, click Edit
    
    ![](https://cdn.cyberranges.com/public/user/62fde5cba85b730007332eeb/e17b081c_2022-08-25_21-40.png)
2. Go to User Configuration -> Policies -> Windows Settings -> Security Settings -> Software Restriction Policies. Right-click “Software Restriction Policies” and then click “New Software Restriction Policies”.
    
    ![](https://cdn.cyberranges.com/public/user/62fde5cba85b730007332eeb/02af2cb0_2022-08-26_17-51.png)
3. Right-click “Additional Rules”, and click “New Path Rule”.
    
    ![](https://cdn.cyberranges.com/public/user/62fde5cba85b730007332eeb/469a9dd9_2022-08-26_18-26.png)
4. Add the default PowerShell path "C:\Windows\System32\WindowsPowerShell\v1.0". Then set the security level to “Disallowed”. Click OK.
    
    ![](https://cdn.cyberranges.com/public/user/62fde5cba85b730007332eeb/231d6179_2022-08-26_18-29.png)

> |   |   |
> |---|---|
> ||**Watch out for this: Path Sensitivity**|
> 
> When defining Software Restriction Policies by path, ensure the file path is exact. A typo or slightly different path (e.g., v1.0 vs v2.0) will result in the policy failing to block the intended application.

There are a large number of aspects that can be controlled by using group policy. Each aspect can be changed by similarly editing the group policy to the steps you just undertook.

### Linking the Group Policy Object (GPO)

A GPO is effective only when linked to a container. Having defined the rules, you must now scope their application to the specific users in the Sales department.

> |   |   |
> |---|---|
> ||**Easy to Confuse: Creation vs. Application**|
> 
> Creating a GPO in the "Group Policy Objects" folder does not automatically apply it to any users or computers. It must be explicitly **linked** to a Site, Domain, or Organizational Unit (OU) to take effect.

To do this, complete the following steps **in order** on the Domain Controller virtual machine:

1. In **Group Policy Management** window, expand "Forest: data.corp", "Domains", "data.corp" and "DATA Users". Find the **Sales** Organizational Unit (OU). Right-click it, and select Link an Existing GPO.
    
    ![](https://cdn.cyberranges.com/public/user/62fde5cba85b730007332eeb/a5edab9d_2022-08-25_21-51.png)
2. Select Group Policy Object (GPO) that you created in the previous section, in this case, Sales Policy, and click OK.
    
    ![](https://cdn.cyberranges.com/public/user/62fde5cba85b730007332eeb/8474f904_2022-08-25_21-54.png)
3. You will see the Sales Policy under the Sales Organizational Unit (OU).
    
    ![](https://cdn.cyberranges.com/public/user/62fde5cba85b730007332eeb/bdf162f1_2022-08-25_21-56.png)

Congratulations, you have successfully created a Policy and assigned it to a specific Organizational Unit.

### Checking if the Group Policy has been enforced correctly.

You have successfully created a Policy and assigned it to a specific Organizational Unit. Now, you must confirm that the Group Policy has been successfully applied.

_jsmith_ is a user that belongs to Sales Organizational Unit (OU), and therefore the Group Policy you created and applied to the Sales Organizational Unit (OU) should affect this user.

To confirm this, you will log in to a Windows 10 workstation as _jsmith_ and attempt to launch **PowerShell.** This virtual machine is called **Windows_10_workstation** on the servers tab of your scenario.

1. Open Windows Explorer and navigate to C:\Windows\System32\WindowsPowerShell\v1.0
    
    ![](https://cdn.cyberranges.com/public/user/62fde5cba85b730007332eeb/2599a942_2022-09-22_17-35.png)
2. Double-click **PowerShell.**
    
    ![](https://cdn.cyberranges.com/public/user/62fde5cba85b730007332eeb/86ba57ce_2022-09-22_17-38.png)

> |   |   |
> |---|---|
> ||**Reflection Point:** Observe the error message. What does this confirm about the policy application?|
> 
> _Model Answer: jsmith, a user that belongs to Sales Organizational Unit (OU), is unable to launch PowerShell. This error confirms that the Software Restriction Policy created on the Domain Controller has successfully propagated and enforced restrictions on the client workstation._

Congratulations on completing Active Directory: Policies scenario. You have successfully implemented a targeted Group Policy to restrict application execution, a fundamental technique in hardening Active Directory environments against lateral movement and unauthorized tool usage.

**NOTE:** Always verify GPO application using the `gpresult` command if expected behavior is not observed immediately.

## **CONCLUSION**

This scenario provided a practical application of Active Directory Group Policy management. By completing the exercises, you have demonstrated the ability to create, edit, link, and verify Group Policy Objects within a Windows Server environment. You have moved beyond theoretical knowledge to practical implementation, specifically focusing on security hardening via Software Restriction Policies.