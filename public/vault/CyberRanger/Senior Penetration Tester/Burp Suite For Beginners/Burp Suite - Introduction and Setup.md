## **INTRODUCTION**

Burp Suite is a web application testing tool developed by PortSwigger. It consists of a set of tools used for penetration testing of web applications. It is quite easy to use and is powerful with the different functionalities its tools provide. At its core, is the Burp Suite proxy.

A proxy is an intermediary application between a client and server, a proxy can also mean a server that acts as a gateway between users and the internet. A proxy can be used for various purposes such as monitoring and blocking certain communications.

In the context of Burp Suite, the proxy acts in between a web client (typically your browser) and the web server. Burp Suite's proxy is also referred to as an **Intercepting Proxy**, meaning that it can intercept HTTP requests and responses, modify them and forward them to the destination. This feature is what makes Burp Suite so good for testing web application vulnerabilities. Even without modification Burp Suite will still log the HTTP communication.

We not only have Burp Suite with intercepting proxy functionality, OWASP ZAP is also another tool that aids in web app testing as well as Fiddler.

## **LAB ACCESS GUIDELINES**

To support the completion of this scenario, you are provided with an Ubuntu VM.

Browser-based access is provided via the web service for GUI.

|# BURP SUITE: INTRODUCTION AND SETUP<br><br>## INTRODUCTION<br><br>Burp Suite is a web application testing tool developed by PortSwigger. It consists of a set of tools used for penetration testing of web applications. It is quite easy to use and is powerful with the different functionalities its tools provide. At its core, is the Burp Suite proxy.<br><br>A proxy is an intermediary application between a client and server, a proxy can also mean a server that acts as a gateway between users and the internet. A proxy can be used for various purposes, such as monitoring and blocking certain communications.<br><br>In the context of Burp Suite, the proxy acts between a web client (typically your browser) and the web server. Burp Suite's proxy is also referred to as an **Intercepting Proxy**, meaning that it can intercept HTTP requests and responses, modify them, and forward them to the destination. This feature is what makes Burp Suite so good for testing web application vulnerabilities. Even without modification, Burp Suite will still log the HTTP communication.<br><br>We not only have Burp Suite with intercepting proxy functionality, but OWASP ZAP is also another tool that aids in web app testing, as well as Fiddler.<br><br>In this scenario, you will configure Burp Suite Community Edition and a browser proxy within a controlled Ubuntu environment. This setup creates a foundation for effective penetration testing, enabling you to identify and analyze security flaws with precision.<br><br>## LAB ACCESS GUIDELINES<br><br>To support the completion of this scenario, you are provided with an Ubuntu VM.<br><br>Browser-based access is provided via the web service for the GUI.<br><br>\|   \|   \|   \|   \|<br>\|---\|---\|---\|---\|<br>\|**VM**\|**IP**\|**Username**\|**Password**\|<br>\|Ubuntu\|192.168.125.24\|ubuntu\|password\|<br><br>For VPN access steps, see the Rules section.<br><br>## OBJECTIVE<br><br>You'll use the Ubuntu VM to set up the Burp Suite tool. By the end, you’ll have a clear understanding of how to effectively use the Burp Suite tool, from proxy configuration to setting up the certificate. This gives you a practical look at how this tool works in a controlled setting.<br><br>## INSTALLATION<br><br>> \|   \|   \|<br>> \|---\|---\|<br>> \|**Key Point: Installation Source**\|<br>> <br>> Burp Suite has already been installed in the VM. You can find the installation instructions on the official website: https://portswigger.net/burp/documentation/desktop/getting-started/download-and-install<br><br>The Burp Suite version being used in this scenario is the Community Edition, which is free to download and install. The Professional version is a paid version that contains more features.<br><br>## PROXY CONFIGURATION<br><br>With the application installed, the next step is to configure the proxy listener. This establishes the network interface that will intercept and log HTTP traffic between the browser and the target application.<br><br>You can access Burp Suite by heading over to **Activities** in the top right and searching for **Burp**, click on the icon shown below.<br><br>![](https://cdn.cyberranges.com/public/user/626641c1574e500007c97cb7/9b3d97f6_Burpsuite1.png)<br><br>We are going to configure it with a browser. For this scenario, we will stick to the Firefox browser.<br><br>Start Burp, click on **Next** as below. We can only work with Temporary projects in the Community Edition, this means that we cannot save any data we have once we exit the application.<br><br>![](https://cdn.cyberranges.com/public/user/626641c1574e500007c97cb7/556e5c30_intro1.png)<br><br>> \|   \|   \|<br>> \|---\|---\|<br>> \|**Watch out for this: Data Persistence**\|<br>> <br>> In the Community Edition, "Temporary Project" is the only option. This means all captured data, logs, and sitemaps are lost immediately upon closing Burp Suite. Do not rely on it for long-term engagements without manual exports.<br><br>We will just work the defaults here, Click on **Start Burp.**<br><br>![](https://cdn.cyberranges.com/public/user/626641c1574e500007c97cb7/1c9f6010_Burpsuite2.png)<br><br>Once Burp is loaded, go to **Proxy -> Options**<br><br>![](https://cdn.cyberranges.com/public/user/626641c1574e500007c97cb7/7459aedb_Burpsuite9.png)<br><br>In the Proxy Listeners section, we are going to add a proxy listener that will receive HTTP communication.<br><br>![](https://cdn.cyberranges.com/public/user/626641c1574e500007c97cb7/365dbe7e_Burpsuite5.png)<br><br>We add the bind address as **127.0.0.1** and port **8080**. You can set the port of your choice and when selecting the bind address, we choose 127.0.0.1 to only capture traffic within the VM, if we specify All interfaces or another network interface, this will allow Burp to proxy traffic from other devices on the network.<br><br>> \|   \|   \|<br>> \|---\|---\|<br>> \|**Reflection Point:** Why do we bind the proxy listener specifically to 127.0.0.1 rather than 0.0.0.0 in this scenario?\|<br><br>_Model Answer: Binding to 127.0.0.1 (localhost) restricts the listener to the local loopback interface, preventing external devices on the network from connecting to your proxy, which reduces the attack surface._<br><br>This can be useful in a situation where you are running Burp on a different device and generating HTTP traffic from another device, such as a mobile device.<br><br>![](https://cdn.cyberranges.com/public/user/626641c1574e500007c97cb7/a66f8382_Burpsuite6.png)<br><br>## SETTING UP THE CERTIFICATES<br><br>With the above setup, we can log and intercept HTTP traffic, but since most web applications run over HTTPS, this will not be enough. If we try to intercept traffic from a site running over HTTPS, the communication will be marked as unsafe by the browser.<br><br>This is because, during HTTPS communication, encryption keys are exchanged between the web server and the browser, these encryption keys are signed by a Certification Authority that the browser trusts beforehand, therefore the communication will go on smoothly. Once we introduce Burp proxy in front of the browser, the browser will receive encryption keys from Burp that it does not recognize and will therefore pause the connection and mark it as unsafe. The connection is marked unsafe until the user ignores it and chooses to continue.<br><br>To avoid this, we simply add Burp CA to the browser to allow it to trust the communication where Burp is involved.<br><br>> \|   \|   \|<br>> \|---\|---\|<br>> \|**Reflection Point:** Why does the browser flag the connection as unsafe when Burp Suite intercepts HTTPS traffic without the CA certificate installed?\|<br><br>_Model Answer: The browser relies on a chain of trust. When Burp intercepts the traffic, it presents its own certificate signed by its internal CA. Since the browser does not recognize the Burp CA as a trusted root authority by default, it rejects the certificate to protect the user from potential Man-in-the-Middle (MitM) attacks._<br><br>### Exporting the CA Certificate<br><br>Click on **Import / export CA certificate**.<br><br>![](https://cdn.cyberranges.com/public/user/626641c1574e500007c97cb7/33fc2d44_Burpsuite7.png)<br><br>Then, select "**Certificate in DER format**"<br><br>![](https://cdn.cyberranges.com/public/user/626641c1574e500007c97cb7/e79644f2_Burpsuite8.png)<br><br>Click on Next. You will get the prompt below. Click on "Select file" to select where you will export your file.<br><br>![](https://cdn.cyberranges.com/public/user/626641c1574e500007c97cb7/a34e6207_Burpsuite10.png)<br><br>Choose a folder of your preference, name the file as shown, and click save. In this scenario, we have saved our certificate in the /home/ubuntu/BurpSuiteCommunity directory.<br><br>![](https://cdn.cyberranges.com/public/user/626641c1574e500007c97cb7/5ce06ddb_Burpsuite14.png)<br><br>Click on Next to save the file.<br><br>![](https://cdn.cyberranges.com/public/user/626641c1574e500007c97cb7/6416a9f0_Burpsuite15.png)<br><br>You will be prompted with a window that indicates you have exported the certificate successfully. Click on close.<br><br>![](https://cdn.cyberranges.com/public/user/626641c1574e500007c97cb7/60a268b9_Burpsuite13.png)<br><br>### Importing the CA Certificate<br><br>Head over to Firefox settings, we will import the certificate we exported. Click on Privacy & Security.<br><br>![](https://cdn.cyberranges.com/public/user/626641c1574e500007c97cb7/4208f56f_intro2.png)<br><br>Head over to the Certificates section as below. Click on View Certificates.<br><br>![](https://cdn.cyberranges.com/public/user/626641c1574e500007c97cb7/3a08f2d6_viewcert1.png)<br><br>In the Certificate Manager under the Authorities tab, we will click on Import and select the location of the DER certificate we exported from Burp Suite.<br><br>> \|   \|   \|<br>> \|---\|---\|<br>> \|**Easy to Confuse: Certificate Authorities vs. Your Certificates**\|<br>> <br>> When importing the Burp CA, you must select the 'Authorities' tab in the Firefox Certificate Manager. Importing it under 'Your Certificates' or 'Servers' will fail to establish the necessary trust for intercepting SSL/TLS traffic.<br><br>![](https://cdn.cyberranges.com/public/user/626641c1574e500007c97cb7/10cc8b32_certificateauthority1.png)<br><br>Import the file as shown below by navigating to the location of the certificate exported i.e. /home/ubuntu/BurpSuiteCommunity.<br><br>![](https://cdn.cyberranges.com/public/user/626641c1574e500007c97cb7/f6f26a0c_Burpsuite15.png)<br><br>You will get the prompt below. Click on "Trust this CA to identify websites" and "Trust this CA to identify email users" and click ok to import the certificate into the Firefox browser.<br><br>![](https://cdn.cyberranges.com/public/user/626641c1574e500007c97cb7/1ceab3d7_Burpsuite17.png)<br><br>## FOXYPROXY<br><br>Now that we have the proxy running and the certificate imported, we can set up the browser to forward the traffic. On Firefox, proxy configuration is done under the settings menu. However, going to the settings menu each time to turn the proxy settings on and off can be a boring approach if you use Burp Suite frequently.<br><br>In this section, we will use an extension called FoxyProxy to make switching proxies a click away.<br><br>Head over to the Firefox add-ons store via this URL: https://addons.mozilla.org/en-US/firefox/ and install the plugin by searching in the find add-ons.<br><br>**NOTE:** The plugin has already been installed on the Firefox browser, as internet access is restricted on the VM by design.<br><br>![](https://cdn.cyberranges.com/public/user/626641c1574e500007c97cb7/ac242462_intro3.png)<br><br>Click on "Add to Firefox" to install the plugin.<br><br>![](https://cdn.cyberranges.com/public/user/626641c1574e500007c97cb7/e553c55c_Burpsuite18.png)<br><br>You will be directed to the welcome page as shown below:<br><br>![](https://cdn.cyberranges.com/public/user/626641c1574e500007c97cb7/ea754d09_Burpsuite19.png)<br><br>The extension is automatically added to the menu bar.<br><br>![](https://cdn.cyberranges.com/public/user/626641c1574e500007c97cb7/a39fe0ce_Burpsuite20.png)<br><br>Click on the extension and click "options" to configure foxyproxy.<br><br>### FoxyProxy Configuration<br><br>Click on Add.<br><br>![](https://cdn.cyberranges.com/public/user/626641c1574e500007c97cb7/8832b8f4_Burpsuite21.png)<br><br>Configure your options to look as shown. Enter the IP as 127.0.0.1 and port as 8080 (Note that they should be identical to the ones on Burp Suite Proxy options), then save your changes.<br><br>> \|   \|   \|<br>> \|---\|---\|<br>> \|**Watch out for this: Configuration Mismatch**\|<br>> <br>> The IP address and Port configured in FoxyProxy must exactly match the Proxy Listener settings in Burp Suite (127.0.0.1:8080). A mismatch here is the most common cause of traffic failing to intercept.<br><br>![](https://cdn.cyberranges.com/public/user/626641c1574e500007c97cb7/b215b217_Burpsuite23.png)<br><br>Click on the foxyproxy extension icon and select Burpsuite.<br><br>![](https://cdn.cyberranges.com/public/user/626641c1574e500007c97cb7/dcbe464a_Burpsuite24.png)<br><br>It will light up green as shown, indicating that any traffic from the Firefox browser will go through Burp. If Burp is not running, you will need to switch off the proxy by clicking on Turn Off in the FoxyProxy menu.<br><br>![](https://cdn.cyberranges.com/public/user/626641c1574e500007c97cb7/eb441c0a_Burpsuite25.png)<br><br>## TESTING<br><br>We will test our configuration options to confirm we can intercept a request from the browser.<br><br>Head over to Burp Suite Proxy tab → Intercept<br><br>![](https://cdn.cyberranges.com/public/user/626641c1574e500007c97cb7/0d878ee4_intro6.png)<br><br>> \|   \|   \|<br>> \|---\|---\|<br>> \|**Key Point: Connection Check**\|<br>> <br>> Since the VM has no internet by design, we shall load localhost:3000 as a test.<br><br>You should get some output as shown below, on Burp Suite. We see the HTTP request that is being sent from the browser to the server. Since nothing is currently running on port 3000, we can still see the request since Burp Suite has intercepted it before it arrives at the destination.<br><br>If we forward the request by clicking the Forward button, we get an error in the browser since no service is present to respond. This request is also logged in the HTTP history.<br><br>![](https://cdn.cyberranges.com/public/user/626641c1574e500007c97cb7/e94b87a5_Burpsuite26.png)<br><br>## CONCLUSION<br><br>This scenario verified the successful installation and baseline configuration of Burp Suite, establishing the foundation for web application security testing. You now have a functional interception proxy capable of capturing HTTP/S traffic between your browser and target applications. This setup is the prerequisite for advanced operations in upcoming scenarios, where you will use the Proxy, Intruder, and Repeater tools to manipulate requests and automate attacks.<br><br>## SCENARIO METADATA<br><br>**Objectives Achieved:**<br><br>- Verified Burp Suite Community Edition installation.<br>    <br>- Configured Proxy Listener on local loopback interface (127.0.0.1:8080).<br>    <br>- Exported and Imported Burp CA Certificate to Firefox Trusted Authorities.<br>    <br>- Configured FoxyProxy extension for efficient traffic routing.<br>    <br>- Validated interception capabilities using local test traffic.<br>    <br><br>**Description:**<br><br>This instructional guide walks through the fundamental setup of Burp Suite Community Edition within an isolated Ubuntu environment. It covers the essential configuration of the Intercepting Proxy, the installation of the CA certificate to enable HTTPS inspection, and the integration of FoxyProxy for seamless browser testing. The scenario concludes with a practical validation step to ensure traffic is correctly intercepted and logged.<br><br>**VM**|**IP**|**Username**|**Password**|
|---|---|---|---|
|Ubuntu|192.168.125.24|ubuntu|password|

For VPN access steps, see the Rules section.

## **INSTALLATION**

> **Burp Suite has already been installed in the VM. You can find the installation instructions in the official website: https://portswigger.net/burp/documentation/desktop/getting-started/download-and-install**

The Burp Suite version being used in this scenario is the Community Edition, which is free to download and install. The Professional version is a paid version that contains more features.

## **PROXY CONFIGURATION**

You can access Burp Suite by heading over to **Activities** in the top right and searching for **Burp,** click on the icon shown below**.**

![](https://cdn.cyberranges.com/public/user/626641c1574e500007c97cb7/9b3d97f6_Burpsuite1.png)

We are going to configure it with a browser. For this scenario, we will stick to the Firefox browser.

Start Burp, click on **Next** as below. We can only work with Temporary projects in the Community Edition, this means that we cannot save any data we have once we exit the application.

![](https://cdn.cyberranges.com/public/user/626641c1574e500007c97cb7/556e5c30_intro1.png)

We will just work the defaults here, Click on **Start Burp.**

![](https://cdn.cyberranges.com/public/user/626641c1574e500007c97cb7/1c9f6010_Burpsuite2.png)

Once Burp is loaded, go to **Proxy** -> **Options**

![](https://cdn.cyberranges.com/public/user/626641c1574e500007c97cb7/7459aedb_Burpsuite9.png)

In the Proxy Listeners section, we are going to add a proxy listener which will receive HTTP communication.

![](https://cdn.cyberranges.com/public/user/626641c1574e500007c97cb7/365dbe7e_Burpsuite5.png)

We add the bind address as **127.0.0.1** and port **8080.** You can set the port of your choice and when selecting the bind address we choose 127.0.0.1 to only capture traffic within the VM, if we specify All interfaces or another network interface this will allow Burp to proxy traffic from other devices on the network.

This can be useful in a situation where you are running Burp on a different device and generating HTTP traffic from another device such as a mobile device.

![](https://cdn.cyberranges.com/public/user/626641c1574e500007c97cb7/a66f8382_Burpsuite6.png)

## **SETTING UP THE CERTIFICATES**

With the above setup, we can log and intercept HTTP traffic but since most web applications run over HTTPS this will not be enough. If we try to intercept traffic from a site running over HTTPS, the communication will be marked as unsafe by the browser.

This is because, during HTTPS communication, encryption keys are exchanged between the web server and the browser, these encryption keys are signed by a Certification Authority that the browser trusts beforehand therefore the communication will go on smoothly. Once we introduce Burp proxy in front of the browser, the browser will receive encryption keys from Burp that it does not recognize and will therefore pause the connection and mark it as unsafe. The connection is marked unsafe until the user ignores it and chooses to continue.

To avoid this we simply add Burp CA to the browser to allow it to trust the communication where Burp is involved.

Click on **Import / export CA certificate**.

![](https://cdn.cyberranges.com/public/user/626641c1574e500007c97cb7/33fc2d44_Burpsuite7.png)

Then, select "**Certificate in DER format**"

![](https://cdn.cyberranges.com/public/user/626641c1574e500007c97cb7/e79644f2_Burpsuite8.png)

Click on Next. You will get the prompt below. Click on "Select file" to select where you will export your file.

![](https://cdn.cyberranges.com/public/user/626641c1574e500007c97cb7/a34e6207_Burpsuite10.png)

Choose a folder of your preference, name the file as shown, and click save. In this scenario, we have saved our certificate in the /home/ubuntu/BurpSuiteCommunity directory.

![](https://cdn.cyberranges.com/public/user/626641c1574e500007c97cb7/5ce06ddb_Burpsuite14.png)

Click on Next to save the file.

![](https://cdn.cyberranges.com/public/user/626641c1574e500007c97cb7/6416a9f0_Burpsuite15.png)

You will be prompted with a window that indicates you have exported the certificate successfully. Click on close.

![](https://cdn.cyberranges.com/public/user/626641c1574e500007c97cb7/60a268b9_Burpsuite13.png)

Head over to Firefox settings, we will import the certificate we exported. Click on Privacy & Security.

![](https://cdn.cyberranges.com/public/user/626641c1574e500007c97cb7/4208f56f_intro2.png)

Head over to the Certificates section as below. Click on View Certificates.

![](https://cdn.cyberranges.com/public/user/626641c1574e500007c97cb7/3a08f2d6_viewcert1.png)

In the Certificate Manager under Authorities tab, we will click on Import and select the location of the DER certificate we exported from Burp Suite.

![](https://cdn.cyberranges.com/public/user/626641c1574e500007c97cb7/10cc8b32_certificateauthority1.png)

Import the file as shown below by navigating to the location of the certificate exported i.e. /home/ubuntu/BurpSuiteCommunity.

![](https://cdn.cyberranges.com/public/user/626641c1574e500007c97cb7/f6f26a0c_Burpsuite15.png)

You will get the prompt below. Click on "Trust this CA to identify websites" and "Trust this CA to identify email users" and click ok to import the certificate into the Firefox browser.

![](https://cdn.cyberranges.com/public/user/626641c1574e500007c97cb7/1ceab3d7_Burpsuite17.png)

## **FoxyProxy**

Now that we have the proxy running and certificate imported, we can now setup the browser to forward the traffic. On firefox proxy configuration is done under the settings menu. However, going to the settings menu each time to turn the proxy settings on and off can be a boring approach if you use Burp Suite frequently.

In this section we will use an extension called FoxyProxy to make switching proxies a click away.

Head over to the Firefox add-ons store via this URL: https://addons.mozilla.org/en-US/firefox/ and install the plugin by searching in the find add-ons.

> **The plugin has already been installed on Firefox browser as internet access is restricted on the VM by design.**

![](https://cdn.cyberranges.com/public/user/626641c1574e500007c97cb7/ac242462_intro3.png)

Click on "Add to Firefox" to install the plugin.

![](https://cdn.cyberranges.com/public/user/626641c1574e500007c97cb7/e553c55c_Burpsuite18.png)

You will be directed to the welcome page as shown below:

![](https://cdn.cyberranges.com/public/user/626641c1574e500007c97cb7/ea754d09_Burpsuite19.png)

The extension is automatically added to the menu bar.

![](https://cdn.cyberranges.com/public/user/626641c1574e500007c97cb7/a39fe0ce_Burpsuite20.png)

Click on the extension and click "options" to configure foxyproxy.

### FoxyProxy Configuration

Click on **Add.**

![](https://cdn.cyberranges.com/public/user/626641c1574e500007c97cb7/8832b8f4_Burpsuite21.png)

Configure your options to look as shown. Enter the IP as **127.0.0.1** and port as **8080** (Note that they should be identical to the ones on Burp Suite Proxy options) then save your changes.

![](https://cdn.cyberranges.com/public/user/626641c1574e500007c97cb7/b215b217_Burpsuite23.png)

Click on the foxyproxy extension icon and select Burpsuite.

![](https://cdn.cyberranges.com/public/user/626641c1574e500007c97cb7/dcbe464a_Burpsuite24.png)

It will light up green as shown indicating that any traffic from the Firefox browser will go through Burp. If Burp is not running, you will need to switch off the proxy by clicking on **Turn Off** in the FoxyProxy menu.

![](https://cdn.cyberranges.com/public/user/626641c1574e500007c97cb7/eb441c0a_Burpsuite25.png)

## **TESTING**

We will test our configuration options to confirm we can intercept the a request from the browser.

Head over to Burp Suite Proxy tab → Intercept

![](https://cdn.cyberranges.com/public/user/626641c1574e500007c97cb7/0d878ee4_intro6.png)

> Since the VM has no internet by design we shall load localhost:3000 as a test

You should get some output as shown below on Burp Suite. We see the HTTP request that is being sent from the browser to the server. Since nothing is currently running on port 3000 we can still see the request since Burp Suite has intercepted it before it arrives at the destination.

If we forward the request, by clicking the **Forward** button, we get an error on the browser since no service is present to respond. This request is also logged in the HTTP history.

![](https://cdn.cyberranges.com/public/user/626641c1574e500007c97cb7/e94b87a5_Burpsuite26.png)

## **CONCLUSION**

We have covered how to install and configure Burpsuite. In the following scenarios, we will get to see how we can interact with it to perform some tasks and understand some tools and features it comes with.