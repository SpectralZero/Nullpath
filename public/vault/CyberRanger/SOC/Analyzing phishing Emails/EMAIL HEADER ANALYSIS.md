## **INTRODUCTION**

Email header analysis is the process of analyzing the header information of an email message in order to gather information about the sender, the route the message took to reach its destination, and other details. The header of an email message contains metadata about the message, such as the sender's email address, the recipient's email address, the date and time the message was sent, and the subject of the message. By analyzing this information, an analyst can gain valuable insights about the origin and destination of an email message, as well as the route it took to reach its destination.

Email header analysis is commonly used by analysts to investigate and detect phishing attacks, spam messages, and other types of malicious email. By analyzing the header information of a suspicious email, analysts can determine whether the email is legitimate or not, and take appropriate action to protect their users and their information. Additionally, email header analysis can be used to trace the source of an email, identify the parties involved in an email exchange, and gather other information that may be relevant to an investigation or security assessment.

## **LAB ACCESS GUIDELINES**

To support the completion of this scenario, you are provided with a Windows VM.

Browser-based access is provided via the web service for GUI.

|**VM**|**IP**|**Username**|**Password**|
|---|---|---|---|
|analyst_machine|192.168.125.18|admin|p_assword7|
|DESKTOP-1T43HO0|192.168.125.18|rangeadmin|password_CR1|

For VPN access steps, see the Rules section.

The Windows VM has been configured with an Ubuntu subsystem using WSL and can be accessed as shown:

![](https://cdn.cyberranges.com/public/user/636b8903c0ce0f000793711a/1234d9bb_common11.png)

## **ACQUIRING EMAIL** **HEADER FOR ANALYSIS**

To begin email header analysis, let us discuss the steps that can be used to view headers in various email clients.

### **GMAIL**

1. Click on the three-dot icon in the top-right corner of the email message.
    
2. From the menu that appears, select "Show original".
    
3. A new window will open displaying the full email headers and the raw source of the email message.
    
4. Scroll to the top of the email headers section to view the full list of headers for the email message.
    

Alternatively, you can also view the email headers by clicking on the "More" link in the email message and selecting "Show original" from the menu that appears. This will open the email headers in a new window. You can click on "Download Original " to download the email as a .**eml** file

The email headers will appear as a series of name-value pairs, with each header on a separate line as shown:

![](https://cdn.cyberranges.com/public/user/6386fc8639db6c001d9f46a3/a38e22be_Phishing5.png)

### **OUTLOOK WEB APP**

1. Open the email message in OWA.
    
2. Click on the three-dot icon in the top-right corner of the email message.
    
3. In the drop-down click on View
    
4. Delect "View message details".
    
5. A new window will open displaying the full email headers for the message.
    

It should appear as shown:

![](https://cdn.cyberranges.com/public/user/6386fc8639db6c001d9f46a3/9fcdcfa3_Phishing9.png)

### **THUNDERBIRD**

1. Open the email message in Thunderbird.
    
2. Click on the "More" tab at the top of the mail, and select "View Source" from the menu.
    
3. A new window will open displaying the full email headers for the message.
    
4. Scroll to the top of the window to view the full list of email headers for the message.
    

It should appear as shown:

![](https://cdn.cyberranges.com/public/user/6392be60915689001d1d2f0d/5aa74c70_Phishing20.png)

### **MAC OS MAIL CLIENT**

1. In the Mail app on your Mac, choose View > Message > All Headers.
    
2. To view fewer header fields again, choose View > Message > Default Headers.
    

We shall look at the important headers below:

## **ANATOMY OF EMAIL HEADERS**

## **Return-path**

This header contains the delivery status information. It indicates where and how bounced emails are processed. It's an SMTP address separate from the sending address. It gives the bounced emails a place to land other than the inbox, making it easier to avoid sending notifications to bounced addresses.

This field can be used by the recipient server to identify spoof emails. The recipient server retrieves all permitted IPs related to the sender domain and matches them with the sender IP. If it fails to provide any match, we can consider the email to be spam.

![](https://cdn.cyberranges.com/public/user/6386fc8639db6c001d9f46a3/7c6147eb_Phishing12.png)

### **Received**

The received header shows the path a message takes from the sender to the final recipient. It shows information related to all hops, through which the email was transferred. They form a list of all the servers/computers through which the message traveled in order to reach you. The received lines are best read from bottom to top. That is, the first "Received:" line is your own system or mail server. The last "Received:" line shows the initial address of the email sender.

![](https://cdn.cyberranges.com/public/user/6386fc8639db6c001d9f46a3/1d764066_Phishing11.png)

### **Reply-to**

Also known as Return-Path, this header is added when the originator of the message wants any replies to the message to go to that particular email address rather than the one in the From address.

![](https://cdn.cyberranges.com/public/user/6386fc8639db6c001d9f46a3/0ab66463_Phishing13.png)

### **X-Headers**

X-headers are email headers that are added to the email in addition to the standard headers. They have traditionally started with an X to denote that the value is experimental or an extension of a standard header.

![](https://cdn.cyberranges.com/public/user/6386fc8639db6c001d9f46a3/baef460e_Phishing14.png)

### **Sender Policy Framework**

Also displayed as Received-SPF. It is an email security protocol that is used to verify the sender. The system forwards the message only after the sender's identity is authenticated.

In the header information shown below, there is a text code "**neutral**"

![](https://cdn.cyberranges.com/public/user/6386fc8639db6c001d9f46a3/3d10919d_Phishing15.png)

The following codes are used in SPF:

- **Pass**: The email source is valid
    
- **Softfail**: Fake source possible
    
- **Fail**: Source is invalid
    
- **Neutral**: Source validity difficult to ascertain
    
- **None**: SPF record not found
    
- **Unknown**: SPF check can't be performed
    
- **Error**: An error occurring during the SPF check
    

### **DKIM Signature**

DKIM signature header field is inserted in an email message to share details of the sender, message, and the public key which is required to perform message authentication. Many email platforms like Gmail and Outlook.com support this field to confirm email authenticity.

### **X-Spam Status**

This section denotes the spam score of the email. The higher the score, the more it signifies an email is spam.

## **HEADER ANALYSIS TOOLS**

Text editors like Notedpad, Sublime Text or Vi can be used to quickly view the header information, however, there are some tools on Linux and Windows you can use to carry out further analysis and identify IoCs such as URLs, hashes, etc in the .eml file. Let us discuss them below

## **OFFLINE TOOLS**

### **Sublime text**

This is a simple text editor that can be used to analyze **.eml** files on both Windows and Linux because of the syntax highlighting it provides. This gives the analyst better visibility into the email headers

Open Sublime text from the Desktop as shown:

![](https://cdn.cyberranges.com/public/user/6392be60915689001d1d2f0d/73c6fa43_Analysis5.png)

Once it starts, select the bottom right panel to configure the syntax highlighting

![](https://cdn.cyberranges.com/public/user/6392be60915689001d1d2f0d/9dac68d7_Analysis6.png)

Select the Email Header option

![](https://cdn.cyberranges.com/public/user/6392be60915689001d1d2f0d/8b9a06e1_Analysis7.png)

Open one of the eml header files from sublime menu. **File > Open File...**

The header files are located in the Downloads folder

![](https://cdn.cyberranges.com/public/user/6392be60915689001d1d2f0d/be00669e_Analysis3.png)

It will appear as shown:

![](https://cdn.cyberranges.com/public/user/6392be60915689001d1d2f0d/cc64b367_Analysis8.png)

You can then proceed to carry out a manual analysis

### **emlAnalyzer**

This is a Linux-based CLI tool that can be used to retrieve header information, URLs, HTML, attachments etc from a **.eml** file. This tool has been installed for you in the Ubuntu subsystem

By running the command `emlAnalyzer`**,** you can see some of the options available to you, as shown:

![](https://cdn.cyberranges.com/public/user/6392be60915689001d1d2f0d/985219f2_Analysis1.png)

Running emlAnalyzer on one of the **.eml** header files provided

![](https://cdn.cyberranges.com/public/user/6392be60915689001d1d2f0d/e5307d42_Analysis2.png)

You can see an attachment in the .eml file. You can perform a sha256sum of the attachment after extracting and searching various email reputational sites to find out more information.

## **ONLINE TOOLS**

### **Virus Total**

VirusTotal is a free online service that allows users to scan files and URLs for known viruses and other malicious software. The site also offers email reputation analysis services, allowing users to check the reputation of a specific email address and receive a report on its trustworthiness. Its URL is **https://www.virustotal.com/gui/home/upload**

You can upload email addresses, attachments, URLs, and hashes as shown:

![](https://cdn.cyberranges.com/public/user/6386fc8639db6c001d9f46a3/f9db6c43_Phishing19.png)

Then get your results as shown

![](https://cdn.cyberranges.com/public/user/6386fc8639db6c001d9f46a3/87263d5b_Phishing20.png)

### **Inquest**

This online tool can help us perform IOC lookups. We can upload hashes as shown below to get detailed reports. You can access the site at **https://labs.inquest.net**

![](https://cdn.cyberranges.com/public/user/6392be60915689001d1d2f0d/31a1815d_Analysis12.png)

### **AbuseIPDB**

AbuseIPDB is a free online service that maintains a database of known malicious IP addresses. The site also offers email reputation analysis services, allowing users to check the reputation of a specific email address and receive a report on its trustworthiness. Its URL is **https://www.abuseipdb.com/**

If you identify any IPs in the email header, you can run them by AbuseIPDB to get the reputation of the IP. You can also get more information such as country of origin, ISP, domain name etc

![](https://cdn.cyberranges.com/public/user/6386fc8639db6c001d9f46a3/c173f9c6_Phishing18.png)

## **SAMPLE HEADER ANALYSIS OF A SUSPICIOUS EMAIL**

A straightforward approach to determine whether an email is suspicious or not is to follow the steps we will outline below. Let us use the **headers2.eml** file located in:`C:\Users\admin\Downloads\headers2.eml`

Let's begin by opening it up with Sublime Text

1. The first step to check is whether the From, To and CC fields contain valid email addresses. An invalid email address should raise a flag. In this case, the email addresses are valid
    
    ![](https://cdn.cyberranges.com/public/user/6392be60915689001d1d2f0d/fcc86f47_Analysis9.png)
2. Next, check whether the From and To fields are the same. If they are, then this raises another flag indicating the likelihood of spoofing
    
    ![](https://cdn.cyberranges.com/public/user/6392be60915689001d1d2f0d/fcc86f47_Analysis9.png)
3. Check the From and Return-path fields. Different values should raise a flag, indicating another likelihood of spoofing. In this case, we have 2 different email addresses, let us take note of that
    
    ![](https://cdn.cyberranges.com/public/user/6392be60915689001d1d2f0d/ee300a11_Analysis10.png)
4. Check the spam score of the email. The higher the spam score, the higher the likelihood we are dealing with a malicious email although, low spam score does not equate to a legitimate email. Well-crafted phishing emails could pass this test.
    
    ![](https://cdn.cyberranges.com/public/user/6392be60915689001d1d2f0d/0a3c7b6a_Analysis11.png)
5. Check the attachments included in the email. If an email contains attachments, you should be careful in how you handle them as they may contain malware. We will look into how we can perform attachment analysis in the coming scenario
    
6. You should also check any hyperlinks included in the email. Check for redirection to suspicious sites. Our sample malicious email does not include hyperlinks.
    

From the steps outlined above, we observe 2 things, the **From:** and **Return-Path:** differ and, the email contains an attachment. From the header information, we can tell that the email is suspicious, which calls for further analysis of the attachment included. We will have a look at email attachment analysis in the coming scenario

## **CONCLUSION**

In the coming scenario, we dive deeper into analysis and look into attachment analysis