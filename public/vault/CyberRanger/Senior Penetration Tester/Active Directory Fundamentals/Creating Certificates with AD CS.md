## **INTRODUCTION**

After configuring Active Directory Certificate Services (AD CS), the next operational step is to validate the environment by manually issuing credentials. While AD CS often automates issuance for users, securing infrastructure—such as web servers—requires a manual certificate lifecycle to establish a trusted chain of custody. In this lab, you will generate a Certificate Signing Request (CSR) using Internet Information Services (IIS), validate and approve the request within the CA console, and securely export the resulting certificate and Private Key using the Microsoft Management Console (MMC). Mastering this workflow is essential for deploying authenticated encryption and maintaining internal trust across secure networks.

![](https://cdn.cyberranges.com//public/user/69380151dabdba0ee85a4439/0b1266fa_adcreatingCerts.jpg)

> |   |   |
> |---|---|
> ||**Key Point:** Digital certificates are used to provide confidentiality through encryption.|

## LAB ACCESS GUIDELINES

To support the completion of this scenario, you are provided with a Windows Server VM.

Browser-based access is provided via the web service for GUI.

|   |   |   |   |
|---|---|---|---|
|**VM**|**IP**|**Username**|**Password**|
|Microsoft Server 2019|192.168.125.50|rangeadmin|password_CR1|

For VPN access steps see the Rules section.

## **Steps to follow:**

1. Confirm Active Directory Certificate Services is already configured. On the Server Manager Dashboard, navigate to Tools then select Certification Authority.
    

![](https://cdn.cyberranges.com/public/user/643bf40bd3eed4001ee096f3/ae1f0564_CertADCS1.png)

1. Check whether certificate services are properly installed then click Close.
    

![](https://cdn.cyberranges.com/public/user/643bf40bd3eed4001ee096f3/a92753ef_CertADCS2.png)

1. Navigate to tools under the Server Manager dashboard, Select Internet Information Services(IIS) Manager
    

![](https://cdn.cyberranges.com/public/user/643bf40bd3eed4001ee096f3/8ab95a04_CertADCS3.png)

1. Expand the server name and double-click on certificates.
    

![](https://cdn.cyberranges.com/public/user/643bf40bd3eed4001ee096f3/0f83850d_CertADCS4.png)

1. Once you have selected Server Certificates, click _Create Self-Signed Certificate..._ and give a friendly name to the certificate i.e. WebProtection then click Ok.
    

![](https://cdn.cyberranges.com/public/user/643bf40bd3eed4001ee096f3/bb581921_CertADCS5.png)![](https://cdn.cyberranges.com/public/user/643bf40bd3eed4001ee096f3/b5813514_CertADCS6.png)

1. Select _Create Certificate Request..._ in the Server Certificate window and fill in the distinguished name properties. Specify the required information for the certificate then click Next.
    

> |   |   |
> |---|---|
> ||**Easy to Confuse: Self-Signed vs. Certificate Request**<br><br>In Step 5 you created a "Self-Signed" certificate. This is useful for testing, but browsers will not trust it by default. In Step 6, you are creating a "Request" (CSR) to send to your trusted CA. This will result in a certificate that is automatically trusted by all computers in the domain.|

![](https://cdn.cyberranges.com/public/user/643bf40bd3eed4001ee096f3/639de15b_CertADCS7.png)

1. Select a Cryptographic Service Provider and bit length. You can accept the default settings. Click Next.
    

> |   |   |
> |---|---|
> ||**Watch out for this: Cryptographic Bit Length**<br><br>While you can accept the default for this lab, ensure the Bit length is at least 2048. Lower values like 1024 are considered weak and easily crackable by modern standards.|

![](https://cdn.cyberranges.com/public/user/643bf40bd3eed4001ee096f3/086634c8_CertADCS8.png)

1. Under the File Name window, Specify a file name for the certificate request by clicking on the browse icon as illustrated below.
    

![](https://cdn.cyberranges.com/public/user/643bf40bd3eed4001ee096f3/449d9041_CertADCS9.png)

1. Choose your preferred directory and save the Certificate request.
    

> |   |   |
> |---|---|
> ||**Reflection Point:** Why are we generating the request here on the IIS server instead of just creating the key directly on the Certificate Authority?|
> 
> _Model Answer: Generating the request on the IIS server ensures that the Private Key creates and stays on the web server. The CA only receives the Public Key in the request. If the CA generated the private key, it would have to transmit it to the web server, increasing the risk of interception._

![](https://cdn.cyberranges.com/public/user/643bf40bd3eed4001ee096f3/151743d3_CertADCS10.png)![](https://cdn.cyberranges.com/public/user/643bf40bd3eed4001ee096f3/6a20cceb_CertADCS11.png)

1. Confirm the right path has been selected. Click, Finish.
    

![](https://cdn.cyberranges.com/public/user/643bf40bd3eed4001ee096f3/fc2961a0_CertADCS12.png)

1. Confirm whether the certificate request has been saved in the selected folder, then close the window.
    

![](https://cdn.cyberranges.com/public/user/643bf40bd3eed4001ee096f3/b63a2404_CertADCS13.png)

1. Navigate to Tools on Server Manager and Select Certification Authority.
    

![](https://cdn.cyberranges.com/public/user/643bf40bd3eed4001ee096f3/ae1f0564_CertADCS1.png)

1. On the specified server, select _All Tasks_ then _Submit new request.._.
    

![](https://cdn.cyberranges.com/public/user/643bf40bd3eed4001ee096f3/761d3030_CertADCS15.png)

1. Select the saved request certificate i.e WebP and click Open.
    

![](https://cdn.cyberranges.com/public/user/643bf40bd3eed4001ee096f3/838e5d2a_CertADCS16.png)

1. On the Certification Authority options, click _Pending Request_ and right-click on the new pending request. Select _All Tasks_ then click on _Issue_**.**
    

> |   |   |
> |---|---|
> ||**Reflection Point:** Why do certificate requests go to "Pending" instead of being issued immediately?|
> 
> _Model Answer: In a secure environment, an administrator must manually verify the identity of the requestor before issuance. If the CA automatically issued certificates to anyone who asked, an attacker could request a certificate for "google.com" or a critical internal server, and the CA would blindly validate it, breaking the chain of trust._

![](https://cdn.cyberranges.com/public/user/643bf40bd3eed4001ee096f3/080892cf_CertADCS18.png)

1. Confirm on the _Issued Certificates_ whether we have a new certificate.
    

![](https://cdn.cyberranges.com/public/user/643bf40bd3eed4001ee096f3/24e0aef0_CertADCS19.png)

1. Run Microsoft Management Console (mmc) that provides system administrators and advanced users an interface for configuring and monitoring the system
    

![](https://cdn.cyberranges.com/public/user/643bf40bd3eed4001ee096f3/b8ba2dbd_CertADCS20.png)

1. Once the console root window is open, Click on file and Select _Add/Remove Snap-in.._.
    

![](https://cdn.cyberranges.com/public/user/643bf40bd3eed4001ee096f3/c30e3dd2_CertADCS21.png)

1. Select _Certificates_ on the Available Snap-Ins and then Click Add. On the Certificates snap-ins, Select _Computer account_ and Click _Next_.
    

> |   |   |
> |---|---|
> ||**Easy to Confuse: User Account vs. Computer Account**<br><br>Be careful to select "Computer account" here. "User account" manages certificates for the currently logged-in user (like email encryption), whereas "Computer account" manages certificates for the server itself (like the IIS Web Server certificate we are building).|

![](https://cdn.cyberranges.com/public/user/643bf40bd3eed4001ee096f3/c09a7c47_CertADCS22.png)

1. Select the computer you want this snap-in to manage i.e. Local Computer then Click _Finish_ and then Ok**.**
    

![](https://cdn.cyberranges.com/public/user/643bf40bd3eed4001ee096f3/1dbec752_CertADCS23.png)

1. On the Console Root window, expand _Certificates(Local Computer)_.
    
    Under _Personal_, select _Certificates_. Proceed to right-click on the certificate that was previously created. Select _All Tasks_ then _Export_.
    

![](https://cdn.cyberranges.com/public/user/643bf40bd3eed4001ee096f3/cf931962_CertADCS25.png)

1. On the _Certificate Export Wizard_ click Next.
    

**NOTE:** The _Certificate Export Wizard_ helps you copy certificates, certificate trust lists, and certificate revocation lists from a certificate store to your disk.

![](https://cdn.cyberranges.com/public/user/643bf40bd3eed4001ee096f3/1896cfad_CertADCS26.png)

1. On the _Export Private Key_ page, you can choose the private key with the certificate. Select, _Yes, export the private key_. Click _Next_**.**
    

> |   |   |
> |---|---|
> ||**Watch out for this: Exporting the Private Key**<br><br>You MUST select "Yes, export the private key" if you intend to move this certificate to another web server. Without the private key, the certificate is just a public ID card and cannot be used to decrypt traffic.|

![](https://cdn.cyberranges.com/public/user/643bf40bd3eed4001ee096f3/487c4576_CertADCS27.png)

1. On the next window, Certificates can be exported in a variety of file formats. Select the preferred format and click _Next_**.**
    

![](https://cdn.cyberranges.com/public/user/643bf40bd3eed4001ee096f3/7f181052_CertADCS28.png)

1. We chose to export the certificate with a private key therefore we will be required to create a password and then Click _Next_**.**
    

> |   |   |
> |---|---|
> ||**Reflection Point:** Why is a password required when exporting as a PFX file?|
> 
> _Model Answer: A PFX file contains the sensitive Private Key. If this file is stolen or copied without a password, an attacker can impersonate your server. The password encrypts the file content to prevent unauthorized use._

![](https://cdn.cyberranges.com/public/user/643bf40bd3eed4001ee096f3/2b5d76a5_CertADCS29.png)

1. On the next window, specify the name of the file you want to export, click _Browse_ to choose the path of the file and save the certificate in the certificate folder. Once you have selected click **Next.** Refer to the 3 screenshots below:
    

![](https://cdn.cyberranges.com/public/user/643bf40bd3eed4001ee096f3/b4aacaa3_CertADCS30.png)![](https://cdn.cyberranges.com/public/user/643bf40bd3eed4001ee096f3/7af8c107_CertADCS31.png)![](https://cdn.cyberranges.com/public/user/643bf40bd3eed4001ee096f3/36444c1f_CertADCS33.png)

1. On the final Certificate Export Wizard, confirm the selected settings are correct and Click, _Finish_. Confirm the export was successful, then click _Ok_.
    

![](https://cdn.cyberranges.com/public/user/643bf40bd3eed4001ee096f3/22e730b7_CertADCS34.png)![](https://cdn.cyberranges.com/public/user/643bf40bd3eed4001ee096f3/144d38aa_CertADCS35.png)

1. Save the Microsoft Management Console and Close.
    

![](https://cdn.cyberranges.com/public/user/643bf40bd3eed4001ee096f3/52f072c1_CertADCS36.png)

1. Confirm the Certificate has been successfully created and saved under the certificate folder.
    

![](https://cdn.cyberranges.com/public/user/643bf40bd3eed4001ee096f3/692fa580_CertADCS37.png)![](https://cdn.cyberranges.com/public/user/643bf40bd3eed4001ee096f3/1f515178_CertADCS38.png)