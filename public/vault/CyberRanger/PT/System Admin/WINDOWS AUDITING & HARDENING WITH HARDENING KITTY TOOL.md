## **INTRODUCTION**

Hardening Kitty is a PowerShell script designed to audit and harden the security configuration of Windows systems. It helps identify vulnerabilities and misconfigurations based on pre-defined security best practices or checklists. Here's a breakdown of its functionalities:

### Functionality:

1. **Auditing:** The primary function of Hardening Kitty is to assess a system's security posture. It scans the system configuration and compares it against an in-built list of security settings or a user-provided list. It then generates a report highlighting any discrepancies or potential vulnerabilities.
    
2. **Hardening :** Based on the audit results, Hardening Kitty can optionally apply predefined security configurations to the system. This might involve tasks like:
    
    - Disabling unused services and features.
        
    - Strengthening password policies.
        
    - Configuring firewalls and access controls.
        
    - Enabling security features.
        

### Benefits:

1. **Automates security checks:** Hardening Kitty automates the process of checking a system's security compliance with best practices, saving time and effort compared to manual configuration reviews.
    
2. **Identifies vulnerabilities:** The script helps discover potential security weaknesses and misconfigurations that attackers could exploit.
    
3. **Enforces security policies:** By hardening the system configuration, Hardening Kitty helps ensure adherence to pre-defined security policies, improving the system's overall security posture.
    

Overall, Hardening Kitty serves as a valuable tool for security professionals and system administrators to streamline security assessments and improve the overall security posture of Windows systems.

## **LAB ACCESS GUIDELINES**

To support the completion of this scenario, you are provided with a Windows VM that can be used to run the auditing script:

|   |   |   |   |
|---|---|---|---|
|**VM**|**IP**|**Username**|**Password**|
|Windows|192.168.125.10|admin|p_assword7|

For VPN access steps see the Rules section.

## **Steps on How to Use the Hardening Kitty PowerShell Script**

1. We need to download the PowerShell script on the machine which we have set up on the Windows VM.
    

> NOTE: The VM doesn't have Internet connectivity by design. This section is for tutorial purposes only. The file has already been downloaded and stored under: _C:\tmp\master\_

2. Proceed to run PowerShell as admin, then set up the following parameters to download the script:

$URL="[https://github.com/scipag/HardeningKitty/archive/refs/heads/master.zip](https://github.com/scipag/HardeningKitty/archive/refs/heads/master.zip)"

$PATH="C:\tmp\[master.zip](http://master.zip)"

Once the variables are set, run the following command**_:_**

```
Invoke-Webrequest -URI $URL -OutFile $Path
```

![](https://cdn.cyberranges.com/public/user/65e06dbdfa4bf2001b6411d1/3c7d808a_7a36de09_Hardening_1.png)

The folder containing the script is located under the `C:\tmp` path, as illustrated below:

![](https://cdn.cyberranges.com/public/user/65e06dbdfa4bf2001b6411d1/1fafdc5d_Hardening_2.png)

2. Next, extract the contents in the [master.zip](http://master.zip) file which contains the hardening kitty script:

![](https://cdn.cyberranges.com/public/user/65e06dbdfa4bf2001b6411d1/791e9876_Hardening_3.png)

3. Open PowerShell as admin and navigate to HardeningKitty.psm1 module. We will access the path via this command:

```
cd C:\tmp\master\HardeningKitty-master
```

Then list the contents of the directory using the command:

```
dir
```

![](https://cdn.cyberranges.com/public/user/65e06dbdfa4bf2001b6411d1/48969837_ebc26606_Hardening_4.png)

4. Proceed to load the module using the command:

```
Import-Module .\HardeningKitty.psm1
```

![](https://cdn.cyberranges.com/public/user/65e06dbdfa4bf2001b6411d1/03359a3a_5d3862ce_Hardening_5.png)

5. Now, we execute the command which by default audits the Windows VM as shown below:

```
Invoke-HardeningKitty
```

![](https://cdn.cyberranges.com/public/user/65e06dbdfa4bf2001b6411d1/37f7f566_ps2.png)

6. The script goes through categories such as Account Policies, User Rights Assignment, and Windows Firewall. Once complete, it provides a score and statistics of the findings that have passed as well as a rating of High, Medium & Low for findings that need to be fixed.

![](https://cdn.cyberranges.com/public/user/65e06dbdfa4bf2001b6411d1/7218dc0b_ps4.png)

7. We will use the command below to save the findings of our audit:

```
Invoke-HardeningKitty -Mode Audit -Log -Report -FileFindingList .\lists\finding_list_0x6d69636b_machine.csv 
```

The CSV file will be saved in this path:

```
C:\tmp\master\HardeningKitty-master
```

![](https://cdn.cyberranges.com/public/user/65e06dbdfa4bf2001b6411d1/1ff3f4d6_Hardening_11.png)

8. On the PowerShell terminal, we can filter out the findings based on the severity:

```
Invoke-HardeningKitty -Filter { $_.Severity -eq "Medium" }
```

You can also use the above command to filter for either high or low severity. However, it won't return any results for the findings classified under Passed.

![](https://cdn.cyberranges.com/public/user/65e06dbdfa4bf2001b6411d1/11443df0_ps6.png)

9. In the final part, we look to remediate the findings found. From our audit of the Windows VM, we had a score of 3.1 which is insufficient. The table below classifies the ratings:

|   |   |
|---|---|
|Score|Rating|
|6|Excellent|
|5|Good|
|4|Sufficient|
|3|Insufficient|
|2|Insufficient|
|1|Insufficient|

First, we need to ensure a restoration point has been set up for the Windows VM before proceeding to remediate the findings.

![](https://cdn.cyberranges.com/public/user/65e06dbdfa4bf2001b6411d1/301510ee_17.png)

Type on the search button for restore then proceed to open create a restore point. System properties window pops up then click on Configure as illustrated above.

![](https://cdn.cyberranges.com/public/user/65e06dbdfa4bf2001b6411d1/854e441b_4.png)

Once you click on configure, System Protection for windows (C:) pops up. Then click on **Turn on System Protection.**

Then on the disk space usage, if you have a large hard disk/SSD size, select about 5 to 10%. I recommend to keep it around 2 to 3%

After that click on Apply then Ok.

Next, we proceed to create a restore point from the system properties window. Click on Create as illustrated below:

![](https://cdn.cyberranges.com/public/user/65e06dbdfa4bf2001b6411d1/2410e227_5.png)

Once you click on create the following window appears as shown below. Provide a name for the restore point then after that click on Create.

![](https://cdn.cyberranges.com/public/user/65e06dbdfa4bf2001b6411d1/9d4dff68_6.png)

This will create the system restore point. Depending on how many apps, programs and files you have in the C: drive, it might take a while

![](https://cdn.cyberranges.com/public/user/65e06dbdfa4bf2001b6411d1/7c5b28fa_7.png)

Next is to carry out system restore. On the System Properties window, click on System Restore as shown below:

![](https://cdn.cyberranges.com/public/user/65e06dbdfa4bf2001b6411d1/cc13a86d_8.png)

Then a system restore window opens then click on next as illustrated below:

![](https://cdn.cyberranges.com/public/user/65e06dbdfa4bf2001b6411d1/c0777010_9.png)

After clicking on the next button, a window appears showing the restore point that was created. Select it and click on next.

![](https://cdn.cyberranges.com/public/user/65e06dbdfa4bf2001b6411d1/0af17b59_10.png)

Finally, click on **Finish** and it will start restoring from that point as shown below:

![](https://cdn.cyberranges.com/public/user/65e06dbdfa4bf2001b6411d1/2d87044f_11.png)

> NOTE: Remote Desktop service is disabled after running the commands below. Therefore to access the virtual machine should be done via console.

10. Now we can proceed to remediate the findings with these commands:

```
Invoke-HardeningKitty -Mode HailMary -Log -Report -FileFindingList .\lists\finding_list_0x6d69636b_machine.csv -SkipRestorePoint
```

It will remediate without creating a restore point since it already exists.

Then for this command, it will remediate and create a restore point.

```
Invoke-HardeningKitty -Mode HailMary -Log -Report -FileFindingList .\lists\finding_list_0x6d69636b_machine.csv
```

After that run the commands in steps 4 & 5. The score of the audit illustrates the outcome of remediating the findings:

![](https://cdn.cyberranges.com/public/user/65e06dbdfa4bf2001b6411d1/8dfcd916_ps8.png)

The score is 5.74 which has a rating of Good.

# **CONCLUSION**

This brings us to the end of the scenario where you can use the script to identify misconfigurations and fix them.