## **INTRODUCTION**

This guide provides a practical, hands-on walkthrough of exploiting DOM-based Cross-Site Scripting (XSS) vulnerabilities. As client-side frameworks become more complex, the attack surface for DOM XSS continues to expand, making it a critical vulnerability class to master. By working through varied security levels in a controlled lab environment using DVWA on a Kali VM, you will move beyond theory to practice, learning to identify how client-side code processes untrusted data, bypass common filters, and ultimately exfiltrate sensitive information like session cookies. This lab is designed to sharpen your offensive security skills, enabling you to better identify, assess, and mitigate these flaws in real-world engagements.

The Document Object Model (DOM) is the data representation of the objects that comprise the structure and content of a document on the web. DOM-based XSS is an attack wherein the payload is executed as a result of modifying the DOM environment in the victim's browser. The vulnerability exists when an application's client-side JavaScript processes data from an untrusted source in an unsafe way.

## Lab Access Guidelines

To support the completion of this scenario, you are provided with a Kali VM.

Browser-based access is provided via the web service for GUI.

|   |   |   |   |
|---|---|---|---|
|**VM**|**IP/URL**|**Username**|**Password**|
|Kali|192.168.125.100|kali|password|
|DVWA|http://192.168.125.150/|admin|password|

For VPN access steps see the Rules section.

## **OBJECTIVE**

You'll use a Kali VM to access a vulnerable web application, DVWA, and see how it responds to different inputs. By the end, you will have exploited a DOM XSS flaw to bypass simple security filters and get an HTTP session cookie. This gives you a practical look at how these attacks work in a controlled setting.

## **SECTION 1: Low Security**

### **Why this is important**

Before attempting to exploit a vulnerability, it's crucial to understand how the application behaves with normal, expected input. This initial reconnaissance helps identify where the application processes user data and how that data is reflected, which are key indicators for potential injection points.

### **Understanding the Web Application**

The first step in identifying web application vulnerabilities is understanding the basic functionality. This involves discovering user input points and observing how the application responds.

1. Log in to DVWA at http://192.168.125.150/login.php.
    
2. Set the **DVWA Security Level** to **Low**.
    
3. Navigate to the **XSS (DOM)** page.
    

The page features a dropdown list to select a language. When you choose a language, the page reloads, and your choice appears in the URL as the `default` parameter.

![](https://cdn.cyberranges.com/public/user/62d7dd0624b42e000749010b/d014764c_2022-07-27_01-48.png)

> |   |   |
> |---|---|
> ||**Easy to Confuse: DOM XSS vs. Reflected XSS**|
> 
> While both attacks can look similar, the key difference is where the payload executes. In **Reflected XSS**, the payload is sent to the server, which then includes it in the HTML response sent back to the browser. In **DOM XSS**, the payload is never sent to the server; it is processed entirely by client-side JavaScript already present on the page.

### **Exploitation**

View the page source and locate the `

`. All the logic is client-side JavaScript.

![](https://cdn.cyberranges.com/public/user/62d7dd0624b42e000749010b/69109b0b_2022-07-27_01-36.png)

```

1) <script>
2) if (document.location.href.indexOf("default=") >= 0) {
3) var lang = document.location.href.substring(document.location.href.indexOf("default=")+8);
4) document.write("<option value='" + lang + "'>" + decodeURI(lang) + "</option>");
5) document.write("<option value='' disabled='disabled'>----</option>");
6) }
...
7) </script>
```

The script takes the value of the `default` parameter directly from the URL (`document.location.href`) and writes it into the HTML using `document.write()`. Because there is no input sanitization, any HTML or script injected into the parameter will be rendered by the browser.

> |   |   |
> |---|---|
> ||**Key Point: Client-Side Execution**|
> 
> The vulnerability exists because the user input is processed unsafely by client-side code (`document.write`). The server is not involved in processing the payload, which is the defining characteristic of DOM-based XSS.

To prove the vulnerability, replace the value of the `default` parameter in the URL with the following payload. This injects a script that creates a popup alert.

`<script>alert("DOM XSS")</script>`

![](https://cdn.cyberranges.com/public/user/62d7dd0624b42e000749010b/fe5853e2_domsxsslowsecurity.png)

To achieve the objective of stealing the cookie, use this payload:

`<script>alert(document.cookie)</script>`

![](https://cdn.cyberranges.com/public/user/62d7dd0624b42e000749010b/1aac1533_domxsscookiesteal.png)

> |   |   |
> |---|---|
> ||**Reflection Point:** What was the core vulnerability at the 'Low' security level?|
> 
> _Answer: The core vulnerability was the direct use of `document.write()` to insert unvalidated data from the URL (`document.location.href`) into the page's DOM. The application trusted the user-supplied data completely, allowing arbitrary HTML and JavaScript to be executed._

## **SECTION 2: Medium Security**

Now, set the **DVWA Security Level** to **Medium** and return to the **XSS (DOM)** page.

### **Exploitation**

Click **View Source** to examine the backend code. A server-side filter has been added.

```
...
7) # Do not allow script tags
8) if (stripos ($default, "<script") !== false) {
9) header ("location: ?default=English");
10) exit;
11) }
...
```

The server now checks for the string `<script` (case-insensitively) in the `default` parameter. If found, it resets the request. The client-side JavaScript remains unchanged.

> |   |   |
> |---|---|
> ||**Key Point: Blacklist Bypassing**|
> 
> This filter is an example of a blacklist, which is often ineffective because it's hard to predict every possible attack vector. While it blocks `<script>` tags, it does nothing to prevent code execution via other means, such as HTML event handlers.

Since ` & lt; script & gt; ` tags are blocked, we must use an alternative method. HTML event handlers like ` onerror` can execute JavaScript. By injecting an ` < img > ` tag with an invalid source, we can trigger the ` onerror` event.

Payload: `</option></select><img src=x onerror="alert(document.cookie)">`

> |   |   |
> |---|---|
> ||**Watch out for this: HTML Context**|
> 
> The payload must start with ` & lt; /option></select & gt; ` to correctly break out of the existing HTML structure. Without closing these tags, the ` & lt; img & gt; ` tag would be nested inside the dropdown menu, where it would be invalid and would not execute.

![](https://cdn.cyberranges.com/public/user/62d7dd0624b42e000749010b/725a97e4_cookiestealmediumsecurity.png)

> |   |   |
> |---|---|
> ||**Reflection Point:** How did the change in server-side filtering from Low to Medium security force a change in our attack payload?|
> 
> _Answer: The server-side filter at the Medium level specifically blacklisted the ` < script > ` tag. This forced us to move away from a direct script injection and adopt a more creative payload. We used an ` < img > ` tag with an ` onerror` event handler, a common technique for bypassing simple tag-based filters._

## **SECTION 3: High Security**

Finally, set the **DVWA Security Level** to **High**.

The backend code now uses a whitelist, a much stronger defense.

```
...
6) # White list the allowable languages
7) switch ($_GET['default']) {
8) case "French":
9) case "English":
10) case "German":
11) case "Spanish":
12) # ok
13) break;
14) default:
15) header ("location: ?default=English");
16) exit;
17) }
...
```

The server now only accepts a specific list of values for the ` default ` parameter. Any other value causes a redirect. This server-side check seems secure. However, the client-side code is still the same:

`var lang = document.location.href.substring(document.location.href.indexOf("default=")+8);`

This code doesn't parse query parameters; it just looks for the raw string ` default = ` anywhere in the URL. This is a critical flaw we can exploit.

> |   |   |
> |---|---|
> ||**Key Point: Client vs. Server URL Processing**|
> 
> A URL's **query string** (everything after ` ? `) is sent to the server for processing. A URL's **fragment** (everything after ` #`) is **not** sent to the server; it is for client-side use only. We can use this behavior to craft a URL that satisfies the client-side script without triggering the server-side filter.

To bypass the server-side whitelist, we place our payload in the URL fragment. The browser will see the full URL and pass it to the JavaScript, but it will not send the fragment to the server.

Payload URL: `http://192.168.125.150/vulnerabilities/xss_d/#default=<script>alert(document.cookie)</script>`

> |   |   |
> |---|---|
> ||**Watch out for this: Correct URL Structure**|
> 
> Using a ` #` is critical for this bypass. If you were to use a ` ? ` instead, the payload would be sent to the server as a query parameter, the whitelist filter would catch it, and the exploit would fail.

![](https://cdn.cyberranges.com/public/user/62d7dd0624b42e000749010b/9f48b0fa_cookiestealhighsecurity.png)

> |   |   |
> |---|---|
> ||**Reflection Point:** Why was the fragment identifier (#) effective at bypassing the high-security filter when a standard query parameter (?) would have failed?|
> 
> _Answer: The fragment identifier was effective because the fragment portion of a URL is never sent to the server. The server's whitelist filter only inspected the query parameters (` ? `). Since our payload was in the fragment (` #`), the server never saw it, and the filter was never triggered. However, the client-side JavaScript, which reads the entire ` document.location.href`, saw the payload in the fragment and executed it._

# **CONCLUSION**

We have successfully exploited DOM XSS vulnerabilities across three different security levels. This lab demonstrates that client-side JavaScript that inserts unvalidated user input into the page creates a serious security risk. Even seemingly harmless features like a language selector can be exploited if the input isn’t handled safely, leading to data theft or unauthorized actions.

We also encourage you to research why the specific PHP functions used as filters were not fully effective.

Go ahead and answer the questions provided.