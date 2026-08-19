## **INTRODUCTION**

Effective web application testing requires the ability to intercept, analyze, and manipulate HTTP traffic in real-time. This scenario focuses on the core workflow between Burp Suite Proxy and Repeater. By configuring granular scope rules and manually reissuing requests, you will identify and exploit HTML injection and Broken Access Control vulnerabilities within a controlled environment. This foundational skill set is essential for diagnosing logic flaws and validating server-side security controls.

## LAB ACCESS GUIDELINES

To support the completion of this scenario, you are provided with a Kali VM.

Browser-based access is provided via the web service for the GUI.

|   |   |   |   |
|---|---|---|---|
|**VM**|**IP**|**Username**|**Password**|
|kali|192.168.125.12|kali|password|

For VPN access steps, see the Rules section.

> Burp Suite has already been installed and configured for you. You can access it as shown below:

![](https://cdn.cyberranges.com/public/user/62ebcbc724b42e00074efd2e/e4d77e63_burpsuite.png)

Once Burp Suite starts, you will be presented with the dashboard below:

![](https://cdn.cyberranges.com/public/user/62ebcbc724b42e00074efd2e/f53e5e83_dashboard.png)

Before utilizing the Proxy and Repeater for analysis, it is necessary to configure the environment to minimize noise and focus strictly on the target application.

## **SCOPE**

Testing modern web applications generates significant background traffic.

![](https://cdn.cyberranges.com//public/user/69382168dabdba0ee85a44e2/45448157_burpsuite1.jpg)

Configuring the scope ensures that Burp Suite only logs and acts upon traffic relevant to the target, preventing log saturation and avoiding accidental interaction with out-of-scope external services.

![](https://cdn.cyberranges.com/public/user/62ebcbc724b42e00074efd2e/c54edc34_Targetscope.png)

**Scope** defines the specific hosts and URLs for the current analysis. Traffic outside this configuration is ignored by the interception tools.

Since our lab is located at **localhost:3000,** we can set our scope to only include the URL path **http://localhost** and Click on "Add".

![](https://cdn.cyberranges.com/public/user/62ebcbc724b42e00074efd2e/edef7cfc_localhost.png)

The following prompt appears:

![](https://cdn.cyberranges.com/public/user/62ebcbc724b42e00074efd2e/188415f8_oop.png)

We will ensure that only requests coming from the URL we specified are stalled in the Proxy:

![](https://cdn.cyberranges.com/public/user/62ebcbc724b42e00074efd2e/75dce7cc_interceptclient.png)

> |   |   |
> |---|---|
> ||**Reflection Point:** Why is defining scope crucial during a professional engagement or authorized penetration test?|
> 
> _Model Answer: Defining scope restricts testing activities to the authorized systems. This prevents accidental attacks on third-party services (like analytics or CDNs) or out-of-scope infrastructure, which could have legal or operational consequences._

With the scope explicitly defined to filter out noise, we can now proceed to intercept and inspect the application traffic.

## **PROXY**

### Intercept

The intercept feature creates a breakpoint between the browser and the server.

![](https://cdn.cyberranges.com//public/user/69382168dabdba0ee85a44e2/684e39ee_burpsuite0.jpg)

This allows for the modification of request logic in transit, enabling the testing of server-side handling without relying on client-side controls.

![](https://cdn.cyberranges.com/public/user/62ebcbc724b42e00074efd2e/c8dbd2d6_proxyintercept.png)

To demonstrate this:

Launch the terminal and run the command below to start OWASP juice shop. To run OWASP juice shop do as follows:

```
sudo docker run -d --rm -p 3000:3000 bkimminich/juice-shop
```

The password for the root user is `password`

Access it on the browser via `localhost:3000`.

**NOTE:** Use the Firefox browser.

To intercept a request on Burp Proxy, use Foxy proxy to set up the browser for proxying:

![](https://cdn.cyberranges.com/public/user/62ebcbc724b42e00074efd2e/87b5e6f1_foxyproxy.png)

Then on Burp set intercept to on:

![](https://cdn.cyberranges.com/public/user/62ebcbc724b42e00074efd2e/27d8ec9e_intercepton.png)

Reload the page and requests will start flowing in.

![](https://cdn.cyberranges.com/public/user/62ebcbc724b42e00074efd2e/94978341_intercept2.png)

There are different options you can use to manipulate requests: **Forward, Drop, and Action.**

- **Forward** will pass the request to the server.
    
- **Drop** will discard the intercepted request.
    
- **Action** will present a list of available operations you can perform on a request such as **sending to the repeater, intruder, etc.**
    

> |   |   |
> |---|---|
> ||**Easy to Confuse: Forwarding vs. Turning Intercept Off**|
> 
> Clicking "Forward" sends only the current single request to the server, and the proxy immediately waits for the next one. If you want to stop modifying traffic and just browse normally, toggle the "Intercept is On" button to "Intercept is Off" instead of clicking Forward repeatedly.

On the right panel, we have the **Inspector.** This displays a summary of properties from the request we intercepted. e.g **Request Attributes** displays the Method of our request which is GET.

![](https://cdn.cyberranges.com/public/user/62ebcbc724b42e00074efd2e/b9c1da72_inspector.png)

You can also see the **Request Headers** present in our request.

![](https://cdn.cyberranges.com/public/user/62ebcbc724b42e00074efd2e/bbfd0350_inspector2.png)

Once in a while, you may need to perform decoding and encoding operations on your requests, there is the **Decoder** tab which is used for this purpose. Here we encode a text using base 64.

![](https://cdn.cyberranges.com/public/user/62ebcbc724b42e00074efd2e/4db9eb31_decoder.png)

### **HTTP History**

The HTTP history tab displays a log of HTTP requests that have been intercepted over time, along with their matching responses. It is coupled with the same features as the **Intercept** tab, in addition to being able to view responses from a request.

![](https://cdn.cyberranges.com/public/user/62ebcbc724b42e00074efd2e/f8f2194a_HTTPhistory.png)

### **WebSockets History**

This tab shows the history of messages that have been transmitted over a web socket connection.

![](https://cdn.cyberranges.com/public/user/62ebcbc724b42e00074efd2e/9e93d7f7_socketshistory.png)

### **Options**

The options tab consists of various configurations that can be used to customize of the behavior of the Proxy in Burp Suite.

- **Proxy Listeners:** Configures the interface and port you wish your Proxy to run on. In our case we are running on port 8080 on localhost.
    
- **Intercept Client Requests:** Controls which requests from the client (browser) will be stalled. It allows you to narrow down your scope based on rules (e.g., only stall requests matching a specific URL).
    
- **Intercept Server Responses:** Modifies and controls which responses from the server are stalled before reaching the browser.
    
- **Match and Replace:** Automatically replaces parts of requests and responses based on regex rules. This is useful for automating payload insertion or bypassing client-side filters.
    

![](https://cdn.cyberranges.com/public/user/62ebcbc724b42e00074efd2e/98a9ba22_proxylisteners.png)

_Figure: Proxy Listener Configuration_

![](https://cdn.cyberranges.com/public/user/62ebcbc724b42e00074efd2e/c0ea3ed6_clientrequests.png)

_Figure: Intercept Client Requests_

![](https://cdn.cyberranges.com/public/user/62ebcbc724b42e00074efd2e/61d08962_serverresponse.png)

_Figure: Intercept Server Responses_

![](https://cdn.cyberranges.com/public/user/62ebcbc724b42e00074efd2e/091d1965_matchreplace.png)

_Figure: Match and Replace_

> |   |   |
> |---|---|
> ||**Key Point: Match and Replace Automation**|
> 
> Match and Replace rules function even if "Intercept" is turned off. The proxy modifies the traffic in the background as it passes through, making it a powerful tool for automated payload insertion without manually approving every request.

> |   |   |
> |---|---|
> ||**Reflection Point:** How does the 'Match and Replace' function differ from manually modifying a request in the Intercept tab?|

_Model Answer: Intercept tab requires the user to pause and manually edit each specific request, which is good for precise logic testing. Match and Replace applies the same rule globally to every request automatically, which is better for broad testing (like changing a User-Agent) or mass payload injection._

### **Exercise: HTML Injection via Match and Replace**

Let us look at how we can use match and replace to automate looking for an HTML injection bug. Click on "Add" to add a new match and replace rule.

![](https://cdn.cyberranges.com/public/user/62ebcbc724b42e00074efd2e/9a91919c_add.png)

Use the settings below. This means, finding any string in the request that matches **firstname=** and replacing it with **firstname=<h1>HACKED</h1>** which if our application is vulnerable, should reflect a H1 tag injected.

![](https://cdn.cyberranges.com/public/user/62ebcbc724b42e00074efd2e/69ffb55d_regex.png)

Ensure the rule is selected as shown:

![](https://cdn.cyberranges.com/public/user/62ebcbc724b42e00074efd2e/ea5cbc84_rules.png)

Head over to the terminal and spin up bwapp on docker:

```
sudo docker run -d -p 3001:80 raesene/bwapp
```

Once the docker container has spun up. We need to setup the bwapp application before we can continue. Load `http://localhost:3001/install.php` and install the app.

Access the web application in the browser using the following URL `http://localhost:3001/login.php`.

![](https://cdn.cyberranges.com/public/user/62ebcbc724b42e00074efd2e/5ef531ea_bwapplogin.png)

You will be presented with the dashboard below, select the option as shown, and proceed

![](https://cdn.cyberranges.com/public/user/62ebcbc724b42e00074efd2e/c31f0765_htmli.png)

Fill in details as shown:

![](https://cdn.cyberranges.com/public/user/62ebcbc724b42e00074efd2e/036f8425_htmli2.png)

Ensure the Intercept tab has been enabled.

![](https://cdn.cyberranges.com/public/user/62ebcbc724b42e00074efd2e/dbcf8fd0_intercepton2.png)

Confirm that foxyproxy is setup for proxying through Burp, then click "go" on bwapp.

![](https://cdn.cyberranges.com/public/user/62ebcbc724b42e00074efd2e/98f343d1_foxyproxy2.png)

You will get a request as shown below, note that the string <h1>HACKED</h1> was automatically injected in the **firstname** parameter:

![](https://cdn.cyberranges.com/public/user/62ebcbc724b42e00074efd2e/b9e55455_hacked.png)

Click on Forward. View the response on the browser.

![](https://cdn.cyberranges.com/public/user/62ebcbc724b42e00074efd2e/2f7e3329_hacked2.png)

The string being reflected and rendered as an **h1** HTML represents an HTML injection vulnerability.

While the Proxy is excellent for automated modification and capturing traffic, manual analysis often requires reissuing requests repeatedly with slight variations. For this, we use the Repeater.

## **REPEATER**

Repeater allows for the manual manipulation and reissue of individual HTTP requests. Unlike the browser, this tool is stateless and removes user-interface overhead, allowing for rapid iteration of payloads when testing for logic flaws or input validation issues.

![](https://cdn.cyberranges.com/public/user/62ebcbc724b42e00074efd2e/9917a972_repeater.png)

Let us look at an example of how we can use the **Repeater** tool with the **Proxy** tool to manipulate and test traffic. Let's access the login page of the JuiceShop app `http://localhost:3000/#/login`.

Create an account if you haven't created one yet and log in as shown:

![](https://cdn.cyberranges.com/public/user/62ebcbc724b42e00074efd2e/78b7e2d2_login.png)

Head over to the feedback section by clicking the icon below.

![](https://cdn.cyberranges.com/public/user/62ebcbc724b42e00074efd2e/a1668e35_feedback.png)

Click on **"Customer Feedback"**.

![](https://cdn.cyberranges.com/public/user/62ebcbc724b42e00074efd2e/729088a9_feedback1.png)

Fill in some data as shown and click send:

![](https://cdn.cyberranges.com/public/user/62ebcbc724b42e00074efd2e/3fc06e64_feedback2.png)

The intercepted request will look as follows:

![](https://cdn.cyberranges.com/public/user/62ebcbc724b42e00074efd2e/c8f209c2_intercepted.png)

If you scroll down you can see some of the data we submitted.

![](https://cdn.cyberranges.com/public/user/62ebcbc724b42e00074efd2e/545761ad_intercepted2.png)

Let us send it to the repeater for further manual analysis. Right-click and click on "Send to Repeater". This can also be achieved by clicking on **Action** button.

![](https://cdn.cyberranges.com/public/user/62ebcbc724b42e00074efd2e/3b5ca280_repeater2.png)

Head to the Repeater tab, you can see your request as shown below:

![](https://cdn.cyberranges.com/public/user/62ebcbc724b42e00074efd2e/484b2906_repeater3.png)

What would happen if we changed the UserId value to 1? Modify as follows and send the request.

![](https://cdn.cyberranges.com/public/user/62ebcbc724b42e00074efd2e/bd420f55_userid2.png)

The **Response** tab captures what is returned from the server and displays the results to us.

View the **Response** tab. Our manipulation resulted in a **success status**. This means that we were able to post a comment as a different user thus exploiting a broken access control vulnerability.

![](https://cdn.cyberranges.com/public/user/62ebcbc724b42e00074efd2e/7515ccb4_userid.png)

We get this victory message from the app

![](https://cdn.cyberranges.com/public/user/62ebcbc724b42e00074efd2e/76cc76e7_feedback3.png)

> |   |   |
> |---|---|
> ||**Watch out for this: Session Token Expiration**|
> 
> Because the Repeater tool is stateless, it does not automatically update your session cookies. If your target application logs you out or the session expires, your Repeater requests will start failing (e.g., HTTP 401/403 errors). You must manually update the `Cookie:` header in the Repeater tab with a valid token from a fresh browser login.

> |   |   |
> |---|---|
> ||**Reflection Point:** What makes the Repeater tool more suitable for testing logic vulnerabilities (like Broken Access Control) compared to the Proxy Intercept tab?|
> 
> _Model Answer: Repeater allows you to rapidly change one variable (like a UserID) and resend the request immediately to see the difference in response. Doing this in the Proxy Intercept tab would require triggering the action in the browser every single time, which is slow and inefficient._

## **CONCLUSION**

In this scenario, you have successfully isolated target traffic using Scope configurations and intercepted requests to analyze server behavior. By automating payload insertion with Proxy Match and Replace and iterating manual requests in Repeater, you identified and exploited HTML injection and Broken Access Control vulnerabilities. These techniques form the basis of web application logic testing.

**NOTE:** In the coming scenario, we will look at other tools and how we can use them together.