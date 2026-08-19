## **INTRODUCTION**

The Certificate Enrollment Web Service, an Active Directory Certificate Services (AD CS) role service, allows users and computers to enroll for certificates using the HTTPS protocol. Certificate Services also offer a web interface for requesting certificates directly from a web browser.

## **LAB ACCESS GUIDELINES**

To support the completion of this scenario, you are provided with a Windows Server VM and Windows 10 VM.

Browser-based access is provided via the web service for GUI.

|   |   |   |   |
|---|---|---|---|
|**VM**|**IP**|**Username**|**Password**|
|Microsoft Server 2019|192.168.125.84|rangeadmin|password_CR1|
|Windows 10|192.168.125.50|admin|p_assword7|

For VPN access steps see the Rules section.

### Steps to Follow:

### Configure a Custom Port on the Iis Web Server.

1. In the IIS Manager console, select **Default Web Site** and select **Bindings...** in the Actions pane.
    

![](https://cdn.cyberranges.com/public/user/643c16d1d3eed4001ee096f7/4d76f944_Certen1.png)

1. Click Add, and select https protocol type with port 443. Click the SSL certificate dropdown and select WebProtection. Click, Ok.
    

![](https://cdn.cyberranges.com/public/user/643c16d1d3eed4001ee096f7/3bc521e5_Certen2.png)![](https://cdn.cyberranges.com/public/user/643c16d1d3eed4001ee096f7/f3ea69b2_Certen4.png)

**Enable the SSL Settings.**

1. In the IIS Manager console, select **Default Web Site** and choose SSL settings. Check the **Require SSL** and Accept the **Client Certificates** option. Click, **Apply.**
    

![](https://cdn.cyberranges.com/public/user/643c16d1d3eed4001ee096f7/f7b327cb_Certen5.png)![](https://cdn.cyberranges.com/public/user/643c16d1d3eed4001ee096f7/71bc15d7_Certen6.png)

**Enroll Certificate on the Client's Computer.**

1. Open Internet Explorer as Administrator on the Client's machine and search **https://192.168.125.84/certsrv.** To complete your certificate, fill in the requested information as illustrated.
    

![](https://cdn.cyberranges.com/public/user/643c16d1d3eed4001ee096f7/66901ba1_Certen11.png)

1. Confirm that the certificate request has been received by the Windows-Server CA.
    

![](https://cdn.cyberranges.com/public/user/643c16d1d3eed4001ee096f7/1d28511f_Certen12.png)

1. Return to Home, and click **View the status of a pending certificate request**.
    

![](https://cdn.cyberranges.com/public/user/643c16d1d3eed4001ee096f7/6297c7b9_Certen14.png)![](https://cdn.cyberranges.com/public/user/643c16d1d3eed4001ee096f7/be8717a7_Certen15.png)

1. On the Windows Server Dashboard, Select the Certification Authority and Select **Pending Requests** option under Windows-Server-CA. Right-click the pending certificate request, select **All Tasks** then **Issue**.
    

![](https://cdn.cyberranges.com/public/user/643c16d1d3eed4001ee096f7/8fafef52_Certen16.png)

1. Navigate to **Issued Certificates** and confirm that the requested certificate has successfully been issued.
    

![](https://cdn.cyberranges.com/public/user/643c16d1d3eed4001ee096f7/6560331d_Certen17.png)

1. Return to the Client machine and view the status of the certificate that was requested.
    

![](https://cdn.cyberranges.com/public/user/643c16d1d3eed4001ee096f7/6d821772_Certen18.png)![](https://cdn.cyberranges.com/public/user/643c16d1d3eed4001ee096f7/97f0b717_Certen19.png)

1. Once you select the certificate you would like to view, a Web Access Confirmation pops-up. Click Yes to allow the operation.
    

![](https://cdn.cyberranges.com/public/user/643c16d1d3eed4001ee096f7/b09721ed_Certen20.png)

1. The Certificate has been Issued. Click **Install this certificate**.
    

![](https://cdn.cyberranges.com/public/user/643c16d1d3eed4001ee096f7/fe682a8a_Certen21.png)

## **CONCLUSION**

This is the end of this scenario.