# **INTRODUCTION**

Windows Service Hardening prevents crucial Windows services from engaging in unusual operations in the file system, registry, network, or other locations that could be vulnerable to malware. It lessens the possible damage that could result from a service being compromised by minimizing the attack surface that could be potentially exploited by some types of malicious code.

Microsoft incorporated additional security features to different windows versions to safeguard services, which have long been a top target of viruses and hackers. In comparison to earlier Windows versions, the protection enhancements include:

- Session 0 isolation
    
- Least privilege restrictions
    
- Service-specific security identifiers (SIDs)
    
- Write-restricted SIDs and tokens
    
- Restricted network access
    

## **LAB ACCESS GUIDELINES**

To support the completion of this scenario, you are provided with a Windows VM that can be used for receiving SSH connections.

Browser-based access is provided via the web service for GUI and ssh service for webshell.

|**VM**|**IP**|**Username**|**Password**|
|---|---|---|---|
|Windows 10 workstation|192.168.125.80|admin|p_assword7|
|Windows 7 workstation|192.168.125.83|w7admin|pass777word888|

For VPN access steps, see the Rules section.

## **Session 0 Isolation**

One way to harden a Windows endpoint is to disable unnecessary services, such as Session 0. It is insecure to utilize Session 0 for user applications because it makes it simple for malicious user programs to obstruct highly privileged services. Session 0 poses a security risk because services run at elevated privilege.

In Windows XP, the first user to log in would get session 0 which would open it up to a lot of vulnerabilities. Windows Vista corrected this by making session 0 non-interactive. However, certain services on outdated software continue to require user input throughout session 0. A feature known as Interactive Services detection was developed. When this occurs, you would receive an alert and be given the option to switch to session 0 in order to see that message. This feature continued to function just as intended in Windows 7 and Windows 8.1.

In Windows 10, this service has been disabled, allowing it to purposefully ignore input from the keyboard and mouse during session 0 and the driver will completely disregard anything you query if the session ID is 0.

The ability to switch to Session 0 is disabled by default on all versions of Microsoft Windows, including Windows 10.

Let's test it and confirm whether Session 0 is Interactive in Windows 7. Open an elevated command prompt and type:

![](https://cdn.cyberranges.com/public/user/634ea377c0ce0f00078b407a/62da9f63_cmd1.png)![](https://cdn.cyberranges.com/public/user/634ea377c0ce0f00078b407a/6af9a816_cmd2.png)

With the elevated command prompt run:

```
net start UI0Detect
```

![](https://cdn.cyberranges.com/public/user/634ea377c0ce0f00078b407a/e1af19f5_wins7session1.png)

```
rundll32 winsta.dll,WinStationSwitchToServicesSession
```

![](https://cdn.cyberranges.com/public/user/634ea377c0ce0f00078b407a/38fd8da6_wins7session2.png)

Once you run the Session 0 command, you are directed to the Interactive Services Detection window as shown below:

![](https://cdn.cyberranges.com/public/user/634ea377c0ce0f00078b407a/4b370dbc_wins7session4.png)

However, one cannot navigate to an Interactive command-line mode.

The **PsExec tool** allows you to run programs and processes on remote computers. It has the ability to invoke an interactive command-line interface on remote computers and execute any commands.

To test this, Open the command prompt with elevated privileges and navigate to the PSExec tools in the following directory:

```
cd C:\Users\w7admin\Desktop\PSTools\
```

Run the PSExec command:

```
PSExec.exe -i 0 cmd.exe /accepteula
```

This automatically executes processes remotely and invokes Interactive command-line mode.

![](https://cdn.cyberranges.com/public/user/634ea377c0ce0f00078b407a/f6ab9f7c_psexe1.png)![](https://cdn.cyberranges.com/public/user/634ea377c0ce0f00078b407a/7904b8b9_psexe2.png)

Interactive command-line Interface is automatically invoked on a separate window.

![](https://cdn.cyberranges.com/public/user/634ea377c0ce0f00078b407a/edf75b08_psexe5.png)

On the interactive mode window, we can access any application for instance Task manager to view the processes that are currently running. We noticed we have (cmd.exe*32) application that is mainly used to execute commands to perform advanced administrative functions.

![](https://cdn.cyberranges.com/public/user/634ea377c0ce0f00078b407a/384a892d_psexe6.png)![](https://cdn.cyberranges.com/public/user/634ea377c0ce0f00078b407a/ee33fb70_psexe7.png)

An attacker must be able to upload executable files on the target machine in order to remotely execute commands on a target with PsExec. Moreover, the attacker needs to be authorized to connect with the target's SCM interface. These activities call for local administrator rights, which are normally reserved for accounts with high levels of security. Attackers have the potential to escalate the privileges of a compromised account or steal the user credentials for an account with these privileges.

You will be prompted to Click **Return now** and automatically redirected to the local account command prompt.

![](https://cdn.cyberranges.com/public/user/634ea377c0ce0f00078b407a/3b92e65f_psexe8.png)

You can also completely disable session 0 with the following command:

```
net stop UI0Detect
```

![](https://cdn.cyberranges.com/public/user/634ea377c0ce0f00078b407a/b479b211_wins7session5.png)

## **Least Privilege Restriction**

A number of least-privilege methods are built into different Windows versions to ensure that a service only receives the rights necessary for it to carry out its duties. For instance, Microsoft deleted a number of unnecessary service permissions and rights after reviewing the default permissions and rights given to the built-in Windows services.

Suppose, we have a service called **seclogon**, a Windows secondary logon that allows administrators to log on with a non-administrator account to perform administrative tasks without logging off.

The command syntax to query the required rights in the specified service's **RequiredPrivileges** registry entry is shown below:

```
sc qprivs <service_name>
```

We can have an overview of the required rights for **seclogon** service using the command below:

```
sc qprivs seclogon
```

![](https://cdn.cyberranges.com/public/user/634ea377c0ce0f00078b407a/7609bf9a_seclog1.png)

I can specify that seclogon requires only the Backup files and directories user right by including this right in the service’s **RequiredPrivileges** registry entry.

To set a service's **RequiredPrivileges** and specify the rights that service should have, we can use the SC command and the syntax would look like this:

```
sc privs <service_name> SeBackupPrivilege
```

For instance, we could restrict seclogon rights by running the command below:

```
sc privs seclogon SeBackupPrivilege
```

![](https://cdn.cyberranges.com/public/user/634ea377c0ce0f00078b407a/4f705bcc_lv3.png)

The only privilege that will be enabled in the access token of the process when the Service Control Manager(SCM) starts the seclogon service is the Backup privilege. Earlier versions of Windows had an access token for the hosting process that enabled all the local system account's basic privileges.

![](https://cdn.cyberranges.com/public/user/634ea377c0ce0f00078b407a/b2984739_lv5.png)

## **Service Specific SIDs**

In earlier versions of Windows, one could implicitly permit all other services running under that service account such as the **Local System** account to access all resources whether they require it or not. To safeguard resources specific to a service, administrators can utilize service-specific SIDs to protect service-specific resources.

The service-specific SID is constructed from the service name using the format **S-1-5-80-\{SHA-1(service name in uppercase)\}.**

After configuring a service-specific SID, you can use it to limit access to the file system and registry resources used by your service. When configuring resource permissions, use the syntax **NT SERVICE\service_name** to refer to a service-specific SID.

## **Write Restricted SIDs and Tokens**

Administrators have more control over who has access to what resources by using service-specific SIDs. A service-specific SID, however, cannot stop a service from using the resources that the SID of its service account has access to.

For example, let's say TermService which allows users to connect interactively to a remote computer has a service-specific SID specified. TermService has access to all objects that the local service account is allowed to access, as well as those that the service-specific SID specifically authorizes access to. If TermService were compromised, the attacker might be able to access resources unrelated to the service.

Microsoft solved this problem by introducing write-restricted service-specific SIDs. Therefore, we can configure service-specific SID restricted by setting its SID type as restricted.

To query the current value of a service's SID type property, where **<service_name>** is the service you would like to check:

```
sc qsidtype <service_name>
```

Say we wanted to check the SID of the **TermService** service we can run the following command:

```
sc qsidtype TermService
```

The **SERVICE_SID_TYPE** is set to **UNRESTRICTED**.

You can set a WRITE-restricted service's SID by using the SC command:

```
sc sidtype <service_name> type
```

```
sc sidtype TermService restricted
```

![](https://cdn.cyberranges.com/public/user/634ea377c0ce0f00078b407a/d45f7aac_write1.png)

You can use restricted SIDs only to restrict access to a service—not to broaden access. For example, if you enable a restricted SID for TermService, it cannot write to any of the objects to which the Local Service account can write unless those objects also explicitly grant write access to TermService's service SID.

![](https://cdn.cyberranges.com/public/user/634ea377c0ce0f00078b407a/c315fbd4_write2.png)

By inserting the WRITE restricted flag in the service code, we are able to restrict the ability to write to a service's SID, thereby when a service seeks to access a resource, two additional access control checks take place. These additional access control must succeed for access to be granted.

In the first access control check, windows evaluate whether a service should be denied or granted access to a resource. During this second pass, Windows explicitly checks whether the resource’s permissions give explicit write access to either the service-specific SID or the predefined "Logon SID," "Everyone," or "WRITE RESTRICTED" SIDs.

This has dramatically improved security since service is restricted to access the specific resources they require, hence preventing an attacker from accessing non-related resources.

## **Restricted Network Access**

Network services offer a method for attackers to try and compromise a system because they are accessible to the network, including those integrated into the operating system and those installed by third-party applications.

Network access restrictions for services are evaluated at the Windows Defender Firewall, a host-based firewall, whereby can configure the inbound and outbound rules to restrict access to a service and not to allow access.

### **Steps to restrict access to a service through Windows Defender Firewall**

1. On the Windows Defender Firewall window for the Windows 10 machine, under **Control Panel,** select **Advanced settings** on the left pane**.**

2**.** Under Windows Defender Firewall with Advanced Security window, select **Inbound Rules** on the left side and then select **New Rule** on the Right side of the same window.

![](https://cdn.cyberranges.com/public/user/634ea377c0ce0f00078b407a/e48b3c4c_2023a.png)

3. On the **New Outbound Rule Wizard window-Rule type**, select the type of rule you would like to create. In this case, select **Custom**. In This Rule, one can be able to customize the connections.

![](https://cdn.cyberranges.com/public/user/634ea377c0ce0f00078b407a/ae22a913_2023b.png)

4. On the **New Outbound Rule Wizard window-Program**, specify the full program path and executable name of the program that the rule matches. Select **All Programs** and click **Customize,** then click **Next.**

![](https://cdn.cyberranges.com/public/user/634ea377c0ce0f00078b407a/b90151bc_2023c.png)

5. By selecting Customize, it navigates to select the ports and protocols to that the rule applies. In this case, select **ICMPv4.** After selecting the protocol, Click **Next.**

![](https://cdn.cyberranges.com/public/user/634ea377c0ce0f00078b407a/9e34293a_2023d.png)

6. After selecting the protocol, you can specify the local and remote IP addresses to which this rule applies. In this case, select **Any IP Address** for both local and remote IP addresses**.** Click **Next.**

![](https://cdn.cyberranges.com/public/user/634ea377c0ce0f00078b407a/bc6aecd3_2023e.png)

7. On the **New Outbound Rule wizard-Action,** specify the action to be taken when a connection matches the conditions specified in the rule. Select **Block the connection.** Click, **Next.**

![](https://cdn.cyberranges.com/public/user/634ea377c0ce0f00078b407a/eaf1e42d_2023f.png)

8. On the **New outbound rule wizard-Profile**, specify the profiles for which the rule applies. In this case, it will remain default. Click **Next.**

![](https://cdn.cyberranges.com/public/user/634ea377c0ce0f00078b407a/0494798f_2023g.png)

9. On the **New Outbound Rule wizard-Name** window, specify the Name and Description (Optional) of the rule. Click **Finish.**

![](https://cdn.cyberranges.com/public/user/634ea377c0ce0f00078b407a/15b41071_2023h.png)

10. To confirm whether this service has been restricted. Login to Windows 7 machine and try to ping Windows 10.

![](https://cdn.cyberranges.com/public/user/634ea377c0ce0f00078b407a/964197c5_2023I.png)

If windows 7 cannot reach windows 10, **PING BLOCK** service has been successfully enabled. To disable it, we can delete the Inbound rule from the Windows Defender Advanced security rules list.

However, with administrator-level privileges, you can modify the connections to services in the system registry which are stored in the **HKEY_LOCAL_MACHINE\SYSTEM\CurrentControlSet\Services\SharedAccess\Parameters\FirewallPolicy\RestrictedServices\** registry key.

## **CONCLUSION**

It is important that a Windows administrator has a solid grasp of how Windows Service Hardening functions