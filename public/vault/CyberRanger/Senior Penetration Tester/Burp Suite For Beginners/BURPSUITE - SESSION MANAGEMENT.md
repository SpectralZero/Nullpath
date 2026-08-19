## INTRODUCTION

Session management is the backbone of stateful web interactions, yet it remains a frequent source of high-severity vulnerabilities like Session Hijacking and Cross-Site Request Forgery (CSRF). In this scenario, you will utilize Burp Suite—specifically the Sequencer and Proxy tools—to analyze session entropy and manipulate HTTP requests. By mastering these techniques, you will be able to identify weak session configurations and demonstrate the impact of unauthorized state changes in a controlled environment.

## LAB ACCESS GUIDELINES

To support the completion of this scenario, you are provided with an Ubuntu VM.

|   |   |   |   |
|---|---|---|---|
|**VM**|**IP**|**Username**|**Password**|
|Ubuntu|192.168.125.24|ubuntu|password|

Run `sudo docker run -d -p 9000:80 raesene/bwapp`

In the browser, head over to `http://localhost:9000/install.php?install=yes`

This will install bwapp.

Access the main dashboard on the browser via `localhost:9000`

For VPN access steps, see the Rules section.

## SESSION MANAGEMENT

HTTP is inherently stateless, meaning the server does not automatically retain information between two requests. To overcome this, web applications must implement session management to link authentication and access controls across multiple interactions.

A web session is a sequence of network HTTP request and response transactions associated with a user. Sessions provide the ability to establish variables that apply to each interaction a user has with the web application during the duration of a session. This ensures the ability to identify a user post-authentication and enforce security access controls continuously.

### How sessions work

To introduce the concept of a session, applications implement management capabilities that bridge the gap between static credentials and dynamic user traffic. The session ID (or token) binds the user's authentication credentials to their HTTP traffic.

> |   |   |
> |---|---|
> ||**Key Point: Responsibility**|
> 
> Implementing strong principles in authentication, session management, and access control is the responsibility of the developer. Relying on default framework configurations without verifying parameters (like cookies flags) can leave applications vulnerable.

## SESSION ID

The Session ID is the primary artifact used to identify a user; if compromised, it is often equivalent to compromising the user's credentials. It is a unique number assigned by a web server to a specific user for the duration of their visit, typically stored in a cookie, form field, or URL.

### 1. Fingerprinting

Session ID names used by the most common web app frameworks (e.g., PHPSESSID, JSESSIONID) can be easily fingerprinted to disclose the underlying technologies and programming languages used by the web application.

### 2. Length

The session ID’s length must be significant enough to prevent brute force attacks. The industry standard recommendation is at least 128 bits (16 bytes).

### 3. Entropy

Length alone is insufficient; the ID must be random enough to prevent guessing attacks where an attacker predicts a valid ID through statistical analysis. The value must provide at least 64 bits of entropy to ensure uniqueness and unpredictability.

> |   |   |
> |---|---|
> ||**Easy to Confuse: Length vs. Entropy**|
> 
> It is common to confuse Session ID Length with Entropy. A token can be 128 characters long (high length) but consist only of repeating "A"s (zero entropy), making it easy to guess. Secure sessions require both sufficient length to expand the search space and high entropy to ensure unpredictability.

### 4. Value/Content

The session ID content must be meaningless to prevent information disclosure attacks. Attackers should not be able to decode the ID to extract user details or internal application logic. Any meaningful data associated with the session should be stored server-side.

> |   |   |
> |---|---|
> ||**Reflection Point:** Why must meaningful data associated with a session ID be stored server-side rather than encoded in the token itself?|

_Model Answer: Storing data client-side (e.g., in the token) risks information disclosure if the token is decoded by an attacker. Server-side storage ensures the client only holds a reference (the ID), protecting internal logic and user details from exposure._

## SESSION RELATED ATTACKS

Having established the components of a valid session, we examine how adversaries exploit weaknesses in these configurations. When session management is misconfigured, it leads to attacks where adversaries can steal credentials or hijack sessions to impersonate victims.

### 1. SESSION FIXATION

This attack permits an adversary to hijack a valid user session by inducing a user to authenticate using a known session ID. It explores a limitation where the application does not assign a new ID upon authentication.

Common exploitation techniques include:

- Passing the Session token in the URL argument.
    
- Setting the Session token via a manipulated form or cookie.
    

#### Remediation

Web applications should ignore any session ID provided by the user’s browser at the login step and must always generate a fresh session ID for each successful authentication event.

### 2. CSRF

Cross-site Request Forgery (CSRF) allows an attacker to force authenticated users to perform unintended actions. By tricking a user into executing a state-changing request (like transferring funds or changing an email), the attacker exploits the trust the application has in the user's active session.

**Example Scenario:**  
Suppose Alice has a bank account on `examplebank.com` and uses it to transact with Bob. If the site is vulnerable to CSRF, an attacker can construct a malicious URL to transfer 50k from Alice’s account.

To exploit this:

- The attacker builds an exploit URL.
    
- The attacker tricks Alice into loading the URL (e.g., via phishing).
    
- Alice must have an active session with the bank.
    

If the transfer request uses a GET method, a legitimate request looks like this:

```
GET https://examplebank.com/onlinebanking/transfer?amount=1000&accountNumber=13371337 HTTP/1.1
```

The attacker crafts a request using their own account number:

```
https://examplebank.com/onlinebanking/transfer?amount=50000&accountNumber=23372337 HTTP/1.1
```

This URL can be embedded in an invisible image tag within an email:

```
<img src = “https://examplebank.com/onlinebanking/transfer?amount=50000&accountNumber=23372337” width=”0” height=”0”>
```

When Alice opens the email, the browser automatically loads the URL. Because she has an active session, the bank processes the authenticated request.

#### Remediation

To defeat CSRF, applications should use a CSRF token—a randomly generated value assigned to the user session. This token must be included in every state-changing request to verify that the request originated legitimately from the application, not an external source.

> |   |   |
> |---|---|
> ||**Reflection Point:** How does the use of a CSRF token specifically defeat the attack vector where an image tag loads a malicious URL?|

_Model Answer: The malicious URL in the image tag cannot guess the random CSRF token associated with the user's current session. Since the server validates this token for every state-changing request, the attacker's request fails validation._

## ANALYZING SESSION RANDOMNESS

Visual inspection of session cookies is often insufficient to determine their security quality. Burp Suite's **Sequencer** tool performs advanced statistical analysis to determine if a token is truly random or predictable.

Intercept a login request using Burp Proxy and send the request to Sequencer:

![](https://cdn.cyberranges.com/public/user/62a041eff9faf40008aa4a4d/7184526b_bwapp1.png)

The intercepted request will look as follows:

![](https://cdn.cyberranges.com/public/user/62a041eff9faf40008aa4a4d/7a451a04_bwapp2.png)

Right-click and select "Send to sequencer". Click on the request tab; the `PHPSESSID` cookie will be identified.

![](https://cdn.cyberranges.com/public/user/62a041eff9faf40008aa4a4d/7ccc1814_bwapp3.png)

Click "Start Live Capture". Requests will be generated, and analysis will be performed on the cookie values.

![](https://cdn.cyberranges.com/public/user/62a041eff9faf40008aa4a4d/cafead2f_bwapp4.png)

Click "Analyze now" to generate a summary of the randomness quality.

![](https://cdn.cyberranges.com/public/user/62a041eff9faf40008aa4a4d/c8724b3d_bwapp5.png)

The summary below indicates that the quality of randomness for the `PHPSESSID` cookie is excellent, making it statistically difficult to predict.

![](https://cdn.cyberranges.com/public/user/62a041eff9faf40008aa4a4d/bd2e2d79_bwapp6.png)

**NOTE:** Always ensure you have captured a significant sample size (usually at least 100 requests) before running the analysis to get a reliable result.

## LAB

Now that we have analyzed session strength, we will shift focus to exploiting a session vulnerability. This lab section demonstrates a practical CSRF attack.

Access bwapp at `localhost:9000`, create a new user, and log into the application. Select the "Cross-Site Request Forgery (Transfer Amount)" option.

![](https://cdn.cyberranges.com/public/user/62a041eff9faf40008aa4a4d/74beffa3_bwapp7.png)

You will be presented with the transfer dashboard:

![](https://cdn.cyberranges.com/public/user/62a041eff9faf40008aa4a4d/192bd7a3_bwapp8.png)

Input an amount to transfer and proxy your request via Burp Suite.

![](https://cdn.cyberranges.com/public/user/62a041eff9faf40008aa4a4d/8f5919dd_bwapp9.png)

The request supplies sensitive information via the URL, and no CSRF token is present. We will use a POC generator to create a malicious HTML file.

> |   |   |
> |---|---|
> ||**Watch out for this: No Internet Access**|
> 
> The VM provided has no internet connection. Do not attempt to navigate to external tools or download the POC generator. Use the pre-created POC file located in the home directory.

Fill in the details in the POC generator as shown below:

![](https://cdn.cyberranges.com/public/user/62a041eff9faf40008aa4a4d/1bef0aab_bwapp10.png)

Open the resulting HTML file in your browser:

![](https://cdn.cyberranges.com/public/user/62a041eff9faf40008aa4a4d/95afd971_bwapp11.png)

Upon clicking the button, a transfer is initiated, and the browser is directed to the user's page, confirming the unauthorized action.

![](https://cdn.cyberranges.com/public/user/62a041eff9faf40008aa4a4d/281eca53_bwapp12.png)

In a real-world scenario, if a user is social engineered to open this HTML file, the money transfer would execute immediately in the background using their active session.

## CONCLUSION

In this scenario, we explored the critical role of session management in web security. You successfully utilized Burp Suite's Sequencer to validate the entropy of session tokens and demonstrated the danger of missing Anti-CSRF tokens by executing a transfer attack. Understanding these mechanisms is essential for securing modern applications against state-based vulnerabilities. You are encouraged to attempt other CSRF challenges within bwapp to further refine your exploitation skills.