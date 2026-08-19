## **INTRODUCTION**

Microsoft Active Directory Certificate Services (AD CS) is a platform that provides services for issuing and managing public key infrastructure (PKI) certificates. These digital certificates are used in securing HTTPS connections, and authenticating devices and users on a network.

Active Directory Certificate Services (AD CS) is a Microsoft product that performs public key infrastructure (PKI) functionality, supports personalities and provides other security functionality in a Windows environment. It creates, approves, and rejects public key endorsements for the inward tasks of an association.

As a prerequisite, the computer on which you are installing AD CD must be joined to a domain where Active Directory Domain Services (AD DS) is installed.

## **LAB ACCESS GUIDELINES**

To support the completion of this scenario, you are provided with a Windows server VM.

Browser-based access is provided via the web service for GUI.

|**VM**|**IP**|**Username**|**Password**|
|---|---|---|---|
|Microsoft Server 2019|192.168.125.84|rangeadmin|password_CR1|

For VPN access steps see the Rules section.

### Installing Active Directory Certificate Services

1. Open the **Server Manager** and navigate to **Manage**, then click on **Add roles and features**. This will open the **Add Roles and Features Wizard**.
    

![](https://cdn.cyberranges.com/public/user/642bf3ead3eed4001ee03e7e/1df24247_ADCS1.png)

1. On the **Before You** b**egin** page, check the **Skip this page by default** box at the bottom, then click, Next**.**
    

![](https://cdn.cyberranges.com/public/user/642bf3ead3eed4001ee03e7e/2ddabc95_ADCS2.png)

1. On the **Select installation type** page, select the **Role-based or feature-based installation** option and click Next.
    

![](https://cdn.cyberranges.com/public/user/642bf3ead3eed4001ee03e7e/43b8c202_ADCS3.png)

1. Click on the **Select a server from the server pool** option. In **Server Pool,** ensure that the local computer is selected and click Next**.**
    

![](https://cdn.cyberranges.com/public/user/642bf3ead3eed4001ee03e7e/fb6846af_ADCS4.png)

1. In the **Select server roles** page, Select **Active Directory Certificate Services** from **Roles**.
    

![](https://cdn.cyberranges.com/public/user/642bf3ead3eed4001ee03e7e/1a7ab57b_ADCS5.png)

1. You will be prompted to add the required features. Click **Add Features** and then click Next**.**
    

![](https://cdn.cyberranges.com/public/user/642bf3ead3eed4001ee03e7e/edc69374_ADCS6.png)

1. Click Next on the page below.
    

![](https://cdn.cyberranges.com/public/user/642bf3ead3eed4001ee03e7e/cbc24b6e_ADCS8.png)

1. Read the information on the **Active Directory Certificate Services** page and click Next**.**
    

![](https://cdn.cyberranges.com/public/user/642bf3ead3eed4001ee03e7e/0e3caf10_ADCS9.png)

1. In **Role Services,** select **Certification Authority** and **Certificate Authority Web Enrollment** then click Next.
    

> The use of different role services are as follows. You may select one or many of these features based on your requirements.
> 
> - **Certification Authority :** used to issue certificates to users, computers, and services, and to manage certificate validity.
>     
> - **Certificate Enrollment Policy Web Service :** allows users and computers to retrieve information about their certificate enrollment policy.
>     
> - **Certificate Enrollment Web Service :** allows external clients who are not part of the domain network to connect to a CA via Web browser to request certificates.
>     
> - **Network Device Enrollment Service :** allows routers and other network devices that do not have domain accounts to obtain certificates.
>     
> - **Online Responder :** receives and processes requests on the status of the certificates and sends back signed responses containing requested certificate status information.
>     

![](https://cdn.cyberranges.com/public/user/642bf3ead3eed4001ee03e7e/451e0caf_ADCS10.png)

1. You will be prompted to add the required features for **Certificate Authority Web Enrollment**. Click **Add Features** and then click Next**.**
    

![](https://cdn.cyberranges.com/public/user/642bf3ead3eed4001ee03e7e/f7a96502_ADCS11.png)![](https://cdn.cyberranges.com/public/user/642bf3ead3eed4001ee03e7e/674c1736_ADCS12.png)

1. Read through the **Web Server Role(IIS)** page, then click Next.
    

![](https://cdn.cyberranges.com/public/user/642bf3ead3eed4001ee03e7e/a746eb1e_ADCS13.png)

1. On the **Select role services** page, select the role services to install for Web Server (IIS), then click Next.
    

![](https://cdn.cyberranges.com/public/user/642bf3ead3eed4001ee03e7e/8f71deb3_ADCS14.png)

1. In the **Confirm installation selections** page, check the **Restart the destination server automatically if required** box. A dialog box - Add Roles and Features Wizard - pops up. Click **YES** then **Install**, to install the roles, role services, and features on the server.
    

![](https://cdn.cyberranges.com/public/user/642bf3ead3eed4001ee03e7e/e69ace09_ADCS15.png)

1. The installation process will start and can be monitored on the progress bar. When the installation is completed, click on the link **Configure Active Directory Certificate Services on the destination server**.
    

![](https://cdn.cyberranges.com/public/user/642bf3ead3eed4001ee03e7e/9f142c96_ADCS16.png)![](https://cdn.cyberranges.com/public/user/642bf3ead3eed4001ee03e7e/c28d0628_ADCS17.png)

1. When the **AD CS Configuration** wizard opens, read the credential information, and key in the credentials of an account which is a member of the Enterprise Admins group if needed, then click Next**.**
    

![](https://cdn.cyberranges.com/public/user/642bf3ead3eed4001ee03e7e/6786b98d_ADCS18.png)

1. In Role Services, check the following boxes, then click Next.
    

![](https://cdn.cyberranges.com/public/user/642bf3ead3eed4001ee03e7e/a12f07d7_ADCS19.png)

1. Specify the setup type of the CA. then click Next.
    

![](https://cdn.cyberranges.com/public/user/642bf3ead3eed4001ee03e7e/fe545b31_ADCS20.png)

1. Specify the type of CA then click Next.
    

![](https://cdn.cyberranges.com/public/user/642bf3ead3eed4001ee03e7e/ef860344_ADCS21.png)

1. Specify the type of private key. In our case, we will select the **Create a new private key** option, then click Next.
    

![](https://cdn.cyberranges.com/public/user/642bf3ead3eed4001ee03e7e/dd36f5f3_ADCS22.png)

1. On the **Cryptography for CA** page, keep the default settings for the cryptographic provider, key length, and hash algorithm.
    

![](https://cdn.cyberranges.com/public/user/642bf3ead3eed4001ee03e7e/f337cf4c_ADCS23.png)

1. Specify the name of the CA and click Next.
    

![](https://cdn.cyberranges.com/public/user/642bf3ead3eed4001ee03e7e/45e5e86f_ADCS24.png)

1. Select a validity period for the certificate generated for the CA. Click Next to proceed.
    

![](https://cdn.cyberranges.com/public/user/642bf3ead3eed4001ee03e7e/0650236d_ADCS25.png)

1. Specify locations for the **Certificate database** and the **Certificate database logs.**
    

![](https://cdn.cyberranges.com/public/user/642bf3ead3eed4001ee03e7e/e764e61e_ADCS26.png)

1. Finally, review the roles, role services and features then click **Configure** to apply them.
    

![](https://cdn.cyberranges.com/public/user/642bf3ead3eed4001ee03e7e/2c4005e9_ADCS27.png)

1. Click **Close** to finish the wizard.
    

![](https://cdn.cyberranges.com/public/user/642bf3ead3eed4001ee03e7e/135bbf2a_ADCS28.png)

The Active Directory Certificate Services (AD CS) has been successfully installed on your Windows server.

In the next scenario, we will go through the process of creating and exporting the Active Directory certificates which can be imported to any server that requires secure communication with the Active Directory.

## **CONCLUSION**

For the IT administrators, it's important to note that they can run their own certificate authority, and Active Directory Certificate Services, therefore making it easy for them to handle everything from **desktop authentication** to **file encryption**.