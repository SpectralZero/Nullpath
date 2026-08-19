Cross-Site Request Forgery (CSRF) is an attack that forces an authenticated user to perform an unwanted action. Rather than injecting code, this attack abuses the trust a site has in a user's browser. This scenario will teach you how to identify state-changing requests that lack CSRF protection and how to craft a malicious web page that forces a victim's browser to submit one of these requests on their behalf, such as changing their password.

In this scenario, you will analyze an application's password change function for CSRF flaws, construct a malicious HTML form that auto-submits a request, bypass weak defenses like Referrer header checks, and understand and defeat a basic anti-CSRF token implementation. The tools you will use are Burp Suite and HTML.

You’ll see firsthand how this vulnerability can be used to get account takeover.

CSRF vulnerabilities are quite widespread and the impact of a successful CSRF attack can vary greatly depending on the privileges of the victim and the affected functionality of the web application. However, in the event of exploiting a user who has administrative privileges, the attacker could compromise the entire web application.

|   |
|---|
||

## Lab Access Guidelines

To support the completion of this scenario, you are provided with a Kali VM that can be used for receiving reverse connections.

Browser-based access is provided via the web service for GUI, ssh service for webshell, and a web proxy for the target web application.

|   |   |   |   |
|---|---|---|---|
|**VM**|**IP/URL**|**Username**|**Password**|
|Kali|192.168.125.100|kali|password|
|DVWA|http://192.168.125.50/|admin|password|

For VPN access steps see the Rules section.

## **OBJECTIVE**

You'll use a Kali VM to access a vulnerable web application, DVWA. By the end, you will have exploited a CSRF flaw to cause other users to change their password without them knowing and gain unauthorized access to their user account. This gives you a practical look at how these attacks work in a controlled setting.

## **SECTION 1: Low**

### **UNDERSTANDING YOUR WEB APPLICATION**

The first step we need to take when identifying web application vulnerabilities is understanding the basic web application functionality. This involves discovering user input points and understanding the way the application responds to user input.

Since this tutorial uses the DVWA vulnerable web app to showcase this vulnerability, we need to do the following:

1. Log in to the application via the login page - http://192.168.125.150/login.php (you can do this via the provided Kali VM or with your own VM)
    
2. Select the DVWA Security Level to **Low**.
    
3. Switch to the CSRF page.
    

Now that we are all set, we can start getting the hang of the present functionality. The CSRF web page contains a form that allows users to change their account password. The inputs expect the user's new password.

![](https://cdn.cyberranges.com/public/user/62dfaf3b24b42e00074a067c/2bdc5802_normalfunction.png)

> |   |   |
> |---|---|
> ||**Reflection Point:** How does a basic password change function work, and where does the CSRF risk come from?|

_Answer: A basic function takes the new password, confirms it, and updates the database for the currently logged-in user. The CSRF risk emerges when the application fails to verify if the request was intentionally sent by that user. It blindly trusts the browser's session cookie and processes any validly formed request it receives, allowing an attacker to forge a request on the user's behalf._

### **EXPLOITATION & MEETING OUR OBJECTIVE**

For the purposes of the tutorial, let's review the source code of the application to understand what's happening behind the scenes. Simply click on the **View Source** button.

The application performs the following:

In **[Line 3-6]** The application checks if the user submitted the form and assigns the user-supplied password to the `$pass_new` and `$pass_conf` variables. Password fields are usually masked to prevent other people from seeing the user's password. On the other hand, password confirmation fields are usually included to ensure that users enter the correct password without any typos.

In **[Line 9-12]**, the application checks if the two password fields match. If they do, it escapes the provided password using the `mysqli_real_escape_string` PHP function which escapes special characters in a string to be used in an SQL statement. It then generates the MD5 hash value of the user's password. This is done to avoid storing the user's password in cleartext in the backend database.

In **[Line 15-20]**, the application changes the user's password hash value in the backend database. If the SQL query was executed successfully, the application returns the message **Password Changed**.

In **[Line 21-26]** if the user-supplied values of the two password fields do not match, the application returns the error **Passwords did not match**.

```
1) <?php
02)
2) if( isset( $_GET[ 'Change' ] ) ) {
3) // Get input
4) $pass_new = $_GET[ 'password_new' ];
5) $pass_conf = $_GET[ 'password_conf' ];
07)
6) // Do the passwords match?
7) if( $pass_new == $pass_conf ) {
8) // They do!
9) $pass_new = ((isset($GLOBALS["___mysqli_ston"]) && is_object($GLOBALS["___mysqli_ston"])) ? mysqli_real_escape_string($GLOBALS["___mysqli_ston"], $pass_new ) : ((trigger_error("[MySQLConverterToo] Fix the mysql_escape_string() call! This code does not work.", E_USER_ERROR)) ? "" : ""));
10) $pass_new = md5( $pass_new );
13)
11) // Update the database
12) $insert = "UPDATE `users` SET password = '$pass_new' WHERE user = '" . dvwaCurrentUser() . "';";
13) $result = mysqli_query($GLOBALS["___mysqli_ston"], $insert ) or die( '<pre>' . ((is_object($GLOBALS["___mysqli_ston"])) ? mysqli_error($GLOBALS["___mysqli_ston"]) : (($___mysqli_res = mysqli_connect_error()) ? $___mysqli_res : false)) . '</pre>' );
17)
14) // Feedback for the user 19) echo "<pre>Password Changed.</pre>"; 20) } 21) else {
15) // Issue with passwords matching 23) echo "<pre>Passwords did not match.</pre>";
16) }
25)
17) ((is_null($___mysqli_res = mysqli_close($GLOBALS["___mysqli_ston"]))) ? false : $___mysqli_res);
18) }
28)
19) ?>
```

### **1.1 CSRF Conditions**

> |   |   |
> |---|---|
> ||**Key Point: Conditions for a CSRF Attack**|
> 
> - **A Relevant Action:** The application must have a function an attacker wants to trigger, like changing a password or making a purchase.
>     
> - **Session-Based Handling:** The action must be authenticated solely based on session cookies, without any other validation.
>     
> - **Known Parameters:** The attacker must know all the parameters required for the request (e.g., the names of the password fields). The attack fails if a parameter is unknown, like the user's current password.
>     

### **PREPARE THE ATTACK**

With the necessary conditions met, an attacker's workflow for executing a CSRF attack follows a clear sequence:

1. **Payload Construction:** The attacker first crafts a malicious web page. This page contains an HTML form that targets the vulnerable action (e.g., password change) and is pre-filled with the attacker's desired values (e.g., a new password). The form can be hidden and submitted automatically using JavaScript upon the victim visiting the page.
    
2. **Delivery:** The malicious page is hosted on a server controlled by the attacker. The attacker then delivers the URL to a victim, typically through social engineering tactics like phishing emails, social media messages, or by embedding it in a trusted-looking website.
    
3. **Execution:** If the victim is authenticated to the target application and visits the malicious URL, their browser executes the attacker's script. The browser, automatically including the session cookie, sends the forged request to the application. The application, having no way to verify the user's intent, processes the request as legitimate, resulting in an unauthorized action like a password change.
    

It should be noted that in our case, the application employs the HTTP GET method for the **Change Password** functionality and can be fully self-contained. This means that an attacker could exploit this weakness by sending the following URL to a victim. `http://192.168.125.150/vulnerabilities/csrf/?password_new=attackerPassword&password_conf=attackerPassword&Change=Change`

However, the objective involves exploiting a CSRF vulnerability to induce victims into changing their password without them knowing about their actions. For this reason, it might not be good to send the URL shown above to a victim as it might raise suspicions. A better idea is to use an external site to host our malicious HTML document.

The first step to prepare our attack is to construct a web page that contains an HTML form with predefined values for the password fields. I have made ready the HTML file that you should use to do the csrf attack.

The changes below made are the following: - HTML and BODY tags were added to make sure that our HTML document is valid. - The URL of the affected functionality was added to the form's action attribute. This will cause the victim's web browser to issue an HTTP GET to request the specified resource. - The value attribute was added to the form's input elements along with the string **pentester77**. - The type of the form's elements was changed to ‘hidden’ to hide them.

```
<form action="http://192.168.125.150/vulnerabilities/csrf/?" method="GET">
<h1>CRSF attack </h1>
<input type="hidden" AUTOCOMPLETE="off" name="password_new"value="pentester77">
<input type="hidden" AUTOCOMPLETE="off" name="password_conf"value="pentester77">
<input type="submit" value="click me" name="Change">
</form>
```

You can create an HTML file with the command: `nano csrf.html`

Copy the code above and paste it to the HTML file that you created.

In this tutorial, there are no real users, so we need to simulate a victim. This can be achieved by doing one of the following:

- Open a different web browser and log in to DVWA using the credentials **pablo:letmein**.
    
- Open a private window of your current web browser and log in to DVWA using the credentials **pablo:letmein**. Private windows do not share the same cookies, cache, history, etc with your current session. So, it will behave similarly to a different web browser. - If you are using Firefox, you can open a new private window by going to **File** -> **New Private Window**. - If you are using Chrome, you can open a new private window (called Incognito Mode) by clicking the icon on your top right -> **New Incognito window**.
    

> |   |   |
> |---|---|
> ||**Watch out for this: Set the Security Level**|
> 
> Do NOT forget to go to the “DVWA Security” tab on your left and change the “Security Level” from “Impossible” to “Low”. Otherwise, your payload will not be executed.

The web browser using the **pablo** user account will be the victim. So, open the `csrf.html` file now. It will show as the image below.

![](https://cdn.cyberranges.com/public/user/62dfaf3b24b42e00074a067c/1cfd6590_csrffile.png)

Click the button **click me**. If the attack works, you should be redirected to the DVWA web application and see the message **Password Changed** as shown below.

![](https://cdn.cyberranges.com/public/user/62dfaf3b24b42e00074a067c/c72f73d0_passwordchanged.png)

Using the attacker's web browser, log out and log in using the username **pablo** and the password **pentester77**. You will see that the password of this user has been changed, and we can log in to this account with the new password.

> |   |   |
> |---|---|
> ||**Easy to Confuse: Blind CSRF vs. XSS**|
> 
> It should be noted that during a CSRF attack, the attacker cannot see the HTTP response of the request issued by the victim's web browser to the affected application. CSRF attacks are "blind" and are used to induce a victim to unintentionally carry out actions on the attacker's behalf. This is different from Cross-Site Scripting (XSS), where an attacker can often exfiltrate data from the response.

> |   |   |
> |---|---|
> ||**Reflection Point:** How would you describe the Low-level CSRF vulnerability to a non-technical person?|

_Answer: Imagine you're logged into your bank. An attacker sends you a link to a funny cat picture. When you click it, a hidden command tells your bank to send the attacker money. Because you were already logged in, the bank thinks you sent the command and approves it. The website was vulnerable because it didn't have a way to check if you *really* meant to send that command._

## **SECTION 2: Medium**

In this section, we will be using the very same page but only changing the DVWA Security Level to **Medium**.

Since we are already familiar with the application functionality we will jump to exploitation.

### **EXPLOITATION & MEETING OUR OBJECTIVE**

Since we have access to the source code, we can view what is done differently on this Medium security level. Simply click on the **View Source** button.

```
1) <?php
02)
2) if( isset( $_GET[ 'Change' ] ) ) {
3) // Checks to see where the request came from
4) if( stripos( $_SERVER[ 'HTTP_REFERER' ] ,$_SERVER[ 'SERVER_NAME' ]) !== false ) {
5) // Get input 07) $pass_new = $_GET[ 'password_new' ];
6) $pass_conf = $_GET[ 'password_conf' ];
09)
7) // Do the passwords match?
8) if( $pass_new == $pass_conf ) {
9) // They do!
10) $pass_new = ((isset($GLOBALS["___mysqli_ston"]) && is_object($GLOBALS["___mysqli_ston"])) ? mysqli_real_escape_string($GLOBALS["___mysqli_ston"], $pass_new ) : ((trigger_error("[MySQLConverterToo] Fix the mysql_escape_string() call! This code does not work.", E_USER_ERROR)) ? "" : ""));
11) $pass_new = md5( $pass_new );
15)
12) // Update the database
13) $insert = "UPDATE `users` SET password = '$pass_new' WHERE user = '" . dvwaCurrentUser() . "';";
14) $result = mysqli_query($GLOBALS["___mysqli_ston"], $insert ) or die( '<pre>' . ((is_object($GLOBALS["___mysqli_ston"])) ? mysqli_error($GLOBALS["___mysqli_ston"]) : (($___mysqli_res = mysqli_connect_error()) ? $___mysqli_res : false)) . '</pre>' ); 19) 20) // Feedback for the user 21) echo "<pre>Password Changed.</pre>";
15) }
16) else {
17) // Issue with passwords matching
18) echo "<pre>Passwords did not match.</pre>";
19) }
20) }
21) else {
22) // Didn't come from a trusted source
23) echo "<pre>That request didn't look correct.</pre>";
24) }
32)
25) ((is_null($___mysqli_res = mysqli_close($GLOBALS["___mysqli_ston"]))) ? false : $___mysqli_res);
26) }
35)
27) ?>
```

### Defense Mechanism Analysis

The Medium security level introduces a server-side defense mechanism intended to prevent CSRF attacks.

- **The Defense: Referer Header Validation:** At [Line 5], the code now inspects the `Referer` HTTP header. It checks if the application's own server name is present within this header value. The logic assumes that any legitimate request must originate from a page on the same domain.
    
- **The Flaw:** This defense is fundamentally flawed because the `Referer` header is client-controlled. An attacker can easily forge this header using a web proxy, making the check trivial to bypass.
    

Now try again the same `csrf.html` file and open it. Click the button and see if it works or not.

![](https://cdn.cyberranges.com/public/user/62dfaf3b24b42e00074a067c/bcefd950_requestfailed.png)

Seems like the CSRF payload doesn't work because of the restriction. We need a way to bypass it. This time we will make use of Burp Suite.

Let's capture a simple request with Burp. Input `1234` on both fields. Intercept it with burp and it will look like the image.

![](https://cdn.cyberranges.com/public/user/62dfaf3b24b42e00074a067c/8637d83d_refererheader.png)

Seems like a referer header is captured, just copy the header as highlighted with blue in the above image. Referer header: `http://192.168.125.150/vulnerabilities/csrf/`

Stop the intercept. Now go again and make ready the csrf payload. Before clicking the button **click me**, intercept the request with burp and you will see the request in the intercept tab like the image below.

![](https://cdn.cyberranges.com/public/user/62dfaf3b24b42e00074a067c/b7b9b838_addreferer.png)

Just add the referer you copied earlier after the **Connection: close** header.

**Step 1:** Add the referer: `Referer: http://192.168.125.150/vulnerabilities/csrf/`

**Step 2:** Click the **Forward** button.

Go back to the DVWA page and we successfully managed to bypass the restriction using the referer header. The page says now: **Password Changed.**

![](https://cdn.cyberranges.com/public/user/62dfaf3b24b42e00074a067c/a7ba03e8_passwordchangedmediumsecurity.png)

Using the attacker's web browser, log out and log in using the username **pablo** and the password **pentester77**. You will see that the password of this user has been changed, and we can log in to this account with the new password.

You can try this login on a private window in firefox to test if the password is changed for real.

> |   |   |
> |---|---|
> ||**Reflection Point:** Why was the Referer header check an ineffective defense against our CSRF attack?|

_Answer: The Referer header check was ineffective because the Referer header is controlled by the client (the browser) and can be easily manipulated by an attacker using a proxy tool like Burp Suite. The defense assumes the header is a trusted indicator of the request's origin, but we proved we could simply add the expected header to our malicious request to bypass the check._

## **SECTION 3: High**

Similar to Section 2, we will modify the security level to **High** and then read the source code to understand what additional security has been added.

```
1) <?php
02)
2) if( isset( $_GET[ 'Change' ] ) ) {
3) // Check Anti-CSRF token
4) checkToken( $_REQUEST[ 'user_token' ], $_SESSION[ 'session_token' ], 'index.php' );
06)
5) // Get input
6) $pass_new = $_GET[ 'password_new' ];
7) $pass_conf = $_GET[ 'password_conf' ];
10)
8) // Do the passwords match?
9) if( $pass_new == $pass_conf ) {
10) // They do!
11) $pass_new = ((isset($GLOBALS["___mysqli_ston"]) && is_object($GLOBALS["___mysqli_ston"])) ? mysqli_real_escape_string($GLOBALS["___mysqli_ston"], $pass_new ) : ((trigger_error("[MySQLConverterToo] Fix the mysql_escape_string() call! This code does not work.", E_USER_ERROR)) ? "" : ""));
12) $pass_new = md5( $pass_new );
16)
13) // Update the database
14) $insert = "UPDATE `users` SET password = '$pass_new' WHERE user = '" . dvwaCurrentUser() . "';";
15) $result = mysqli_query($GLOBALS["___mysqli_ston"], $insert ) or die( '<pre>' . ((is_object($GLOBALS["___mysqli_ston"])) ? mysqli_error($GLOBALS["___mysqli_ston"]) : (($___mysqli_res = mysqli_connect_error()) ? $___mysqli_res : false)) . '</pre>' );
20)
16) // Feedback for the user
17) echo "<pre>Password Changed.</pre>";
18) }
19) else {
20) // Issue with passwords matching
21) echo "<pre>Passwords did not match.</pre>";
22) }
28)
23) ((is_null($___mysqli_res = mysqli_close($GLOBALS["___mysqli_ston"]))) ? false : $___mysqli_res);
24) }
31)
25) // Generate Anti-CSRF token
26) generateSessionToken();
34)
27) ?>
```

### Defense Mechanism Analysis

> |   |   |
> |---|---|
> ||**Key Point: Anti-CSRF Tokens**|
> 
> The High security level implements a proper anti-CSRF token defense. The workflow is as follows:
> 
> - **Token Generation:** At [Line 33], the server generates a unique, random token and stores it in the user's session data. This token is also embedded as a hidden field in the password change form.
>     
> - **Token Validation:** At [Line 5], when the form is submitted, the server compares the token received in the request (`user_token`) with the token stored in the session (`session_token`). If they match, the request is considered legitimate. If they do not match, or if the token is missing, the request is rejected.
>     
> - **Why It Works:** An attacker, operating from a different website, has no way of knowing the secret token associated with the victim's session. Therefore, any forged request they create will be missing the valid token and will be blocked by the server.
>     

Ok, so since we have a CSRF token now which doesn't let us change the password, we are going to copy the source code of the csrf page. With the right click of your mouse click **view page source** and copy the following code as shown below starting from `<form action` and ending with `</form>`.

![](https://cdn.cyberranges.com/public/user/62dfaf3b24b42e00074a067c/634d7cb6_sourcecodecopy.png)

> |   |   |
> |---|---|
> ||**Watch out for this: Use Your Own Token**|
> 
> You will have a different `user_token` value. Do not forget to use your own token, as the one from the screenshot will not work for your session.

Open the mousepad and paste the code you copied earlier. Now using the below screenshot change the code.

![](https://cdn.cyberranges.com/public/user/62dfaf3b24b42e00074a067c/f56497a9_transformcode.png)

The password in my case is **adad56**, you can change it as you wish. And add the value of your csrf at the end highlighted with blue. So, the final code should be like the image above. Don't forget to change it to your csrf token.

Now save the file as **crsfhigh.html** and open it in the browser.

Click **click me** button and the page of CSRF should be shown to you in 1 second with the words: **Password Changed**.

![](https://cdn.cyberranges.com/public/user/62dfaf3b24b42e00074a067c/f126ccd4_passwordchangedhighsecurity.png)

Using the attacker's web browser, log out and log in using the username **pablo** and the password **adad56**. You will see that the password of this user has been changed, and we can log in to this account with the new password.

You can try this login on a private window in Firefox to test if the password is changed for real.

> |   |   |
> |---|---|
> ||**Reflection Point:** If an anti-CSRF token is such a strong defense, why did our attack still work in this scenario?|

_Answer: Our attack worked because we acted as both the attacker and the victim. We, as the attacker, were able to visit the DVWA page, get a valid token for our own session, and then craft a malicious page with that valid token. In a real-world attack, the attacker would not have access to the victim's session or their unique anti-CSRF token, so the attack would fail. This step demonstrates how the mechanism works, not how to bypass it._

## **CONCLUSION**

This scenario demonstrated the practical execution of Cross-Site Request Forgery by exploiting a password change function across escalating security levels. You began by forging a request against an unprotected endpoint, then bypassed a weak `Referer` header check, and finally analyzed a robust token-based defense. The key takeaway is that CSRF attacks succeed by abusing the browser's trust in an authenticated session, making it critical to validate user intent, not just the origin of a request. The failure of the `Referer` check and the strength of the anti-CSRF token underscore the practical significance of implementing unpredictable, per-session tokens as a primary defense for all state-changing operations in modern web applications.