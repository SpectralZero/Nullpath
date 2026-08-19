## **INTRODUCTION**

Authentication mechanisms remain a primary target for attackers due to the direct access they provide to sensitive user data and functionality. This scenario focuses on the identification and exploitation of authentication logic flaws within web login forms. Using **Burp Suite Intruder** and **Repeater**, you will execute targeted enumeration attacks to analyze server responses for subtle differences in length, timing, or content. By distinguishing these response patterns, you will validate vulnerabilities such as username enumeration, weak credential policies, and rate-limiting deficiencies, effectively converting a standard login prompt into a demonstrable entry point for security assessment.

## **LAB ACCESS GUIDELINES**

To support the completion of this scenario, you are provided with an Ubuntu VM. Browser-based access is provided via the web service for the GUI and the SSH service for the web shell.

|   |   |   |   |
|---|---|---|---|
|**VM**|**IP**|**Username**|**Password**|
|Ubuntu|192.168.125.24|ubuntu|password|

To run OWASP Juice Shop, do as following:

```
sudo docker run --rm -p 3000:3000 bkimminich/juice-shop
```

Access it on the browser via `localhost:3000`

For VPN access steps, see the Rules section.

## **OBJECTIVE**

> |   |   |
> |---|---|
> ||**Key Point: Core Learning Goal**|
> 
> You'll use the Ubuntu VM to access the Burpsuite tool and the Juice Shop site. By the end, you’ll have a clear understanding of how to effectively use Burpsuite and attacks like brute-force. This gives you a practical look at how this attack works in a controlled setting.

## **AUTHENTICATION**

Understanding the specific mechanism used—whether HTTP-native or application-logic driven—is critical for identifying the correct attack vector. Authentication verifies the identity of a user or client to safeguard transactions and protect confidential information. We will examine the different forms of authentication used by web applications to understand where failures typically occur.

### 1. HTTP Authentication

The HTTP protocol provides two primary mechanisms for authentication: Basic and Digest. The process is triggered when the server returns a **401 Unauthorized** response code along with a **WWW-Authenticate** header. This prompts the browser to request credentials, which are then encoded and returned to the server.

- **Basic Authentication:** This is the simplest and least secure method. It uses Base64 to encode the username and password, which are sent in the Authorization header. Because Base64 is easily decoded, this method offers minimal protection without HTTPS.
    
    _Example Request:_
    
    ```
    GET / HTTP/1.1
    Host: admin.example.com
    ```
    
    _Example Response:_
    
    ```
    HTTP/1.1 401 Authorization Required
    WWW-Authenticate: Basic realm="Secure Area"
    Content-Type: text/html
    Content-Length: 311
    ```
    

> |   |   |
> |---|---|
> ||**Easy to Confuse: Encoding vs. Encryption**|
> 
> It is easy to confuse **Encoding** (like Base64 used here) with **Encryption**. Basic Authentication only encodes credentials; it does not encrypt them. Anyone capturing the network traffic can decode the string `dXNlcjpwYXNzd29yZA==` back to `user:password` instantly using standard tools. Always require HTTPS when Basic Auth is used.

- **Digest Authentication:** To address the insecurity of sending Base64 credentials, Digest authentication utilizes a challenge-response mechanism. The server provides a nonce (a unique string), and the client generates a one-way MD5 hash using the username, password, nonce, and request data. The plaintext password is never sent over the wire.
    

### 2. Application Based Authentication

Most modern web applications handle authentication at the application level rather than relying on the HTTP protocol. The application manages session creation, hashing, salting, and storage of credentials. Due to the complexity of implementation, this custom logic is often where vulnerabilities such as broken session management or SQL injection arise.

### 3. Third Party Authentication

To reduce the risk of managing credentials locally, applications may defer authentication to a trusted third party. Standards like **OpenID** and **Shibboleth** allow an identity provider (IdP) to verify the user and simply inform the client application of the result, creating a chain of trust.

### 4. OAuth

OAuth is an open standard for access delegation, distinct from direct authentication. It allows users to grant websites or applications access to their information on other services (like Google or Facebook) without sharing their actual passwords. It relies on tokens rather than credentials for access control.

## **AUTHENTICATION VULNERABILITIES**

Vulnerabilities in this domain typically stem from implementation oversights or logical gaps in the verification process, rather than failures in the cryptographic primitives themselves. Identifying these flaws requires analyzing how the application processes valid versus invalid input.

### How do they arise?

- **Weak Mechanisms:** Allowing short, common, or predictable passwords facilitates successful brute-force or dictionary attacks.
    
- **Broken Logic:** Coding errors can allow attackers to bypass the authentication check entirely, often referred to as "Broken Authentication."
    

### Attack Vectors

Attack vectors range from automated scripts to manual logic exploitation. The most prevalent include:

- **Compromised Passwords:** Leveraging credentials harvested via phishing or third-party breaches.
    
- **Logical Flaws:** Manipulating the application's decision-making process to bypass checks.
    
- **SQL Injection (SQLi):** Inserting malicious SQL queries to bypass login logic (e.g., `' OR 1=1--`) or extract credential hashes from the database.
    
- **User Enumeration:** Analyzing error messages to determine if a username exists. For example, receiving "Invalid Password" for a valid user versus "User Not Found" for an invalid one reveals valid accounts to target.
    
- **Broken Password Reset:** Exploiting weak entropy in reset tokens or logic flaws that allow resetting passwords for arbitrary accounts.
    

> |   |   |
> |---|---|
> ||**Watch out for this: Account Lockout Policies**|
> 
> While this lab allows unlimited attempts, real-world systems often lock accounts after 3-5 failed attempts. Indiscriminate enumeration can lead to a Denial of Service (DoS) for legitimate users. Always check for lockout policies before launching automated attacks.

## **IMPACT**

Successful exploitation allows an attacker to assume the identity of a legitimate user. If the compromised account holds administrative privileges, this can lead to full system compromise, data exfiltration, or lateral movement within the infrastructure. Even low-privileged accounts serve as a pivot point for further attacks.

With the theoretical attack vectors defined, we will now apply this knowledge to enumerate and exploit a live target.

## **LAB**

Access the target environment using the credentials provided in the "Lab Access Guidelines" section. Upon successful connection, the application interface will load.

![](https://cdn.cyberranges.com/public/user/627a27fa574e500007cc2442/47e7eab9_lab1.png)

### Enumeration

Before attempting a brute-force attack, we must identify a valid target user. We will perform passive enumeration by exploring the application's public features.

1. Interact with the application by clicking on various product items.
    
2. Locate the **Review** section for a product, which displays comments from previous buyers.
    

![](https://cdn.cyberranges.com/public/user/627a27fa574e500007cc2442/31be8ef4_auth1.png)

In this instance, a user's email address is publicly exposed in a review. This confirms a valid username, allowing us to pivot from enumeration to a targeted dictionary attack.

> |   |   |
> |---|---|
> ||**Reflection Point: Passive vs. Active Reconnaissance**|
> 
> Why is identifying a valid email address via public reviews (Passive Reconnaissance) considered significantly more dangerous and efficient than simply guessing usernames?

_Model Answer: Validating a username (email) resolves 50% of the authentication challenge. It allows the attacker to switch from a "noisy" brute-force attack (testing thousands of User/Pass combinations) to a targeted attack (testing passwords against one known user). This drastically reduces the request volume, lowering the chance of detection by IDS/IPS or triggering account lockouts._

Navigate to the login page at: `http://localhost:3000/#/login`

![](https://cdn.cyberranges.com/public/user/627a27fa574e500007cc2442/4b2e77a8_auth2.png)

**Prepare the attack resources:**

1. Open the file `/home/ubuntu/1050.txt`.
    
2. Copy the list of passwords provided; this will serve as the payload for the attack.
    
3. Launch **Burp Suite** and ensure the **FoxyProxy** extension is active.
    
4. Verify that the Burp Proxy Listener is set to "On" to intercept traffic.
    

**Capture the Request:**

Submit a login request using the discovered email address and an arbitrary random password.

![](https://cdn.cyberranges.com/public/user/627a27fa574e500007cc2442/4cff9617_auth3.png)

Burp Suite will receive the request as shown below:

![](https://cdn.cyberranges.com/public/user/627a27fa574e500007cc2442/0ff737a1_auth4.png)

### Brute-forcing using Intruder

With the request captured, we will now automate the password testing process using Burp Intruder.

1. Right-click the intercepted request and select **Send to Intruder**.

![](https://cdn.cyberranges.com/public/user/627a27fa574e500007cc2442/a581d4a7_auth5.png)

2. Navigate to the **Intruder** tab. The request will be displayed with automatic payload markers.

![](https://cdn.cyberranges.com/public/user/627a27fa574e500007cc2442/d48ef664_auth6.png)

3. The green highlights indicate payload positions. Since we are targeting a specific user, we only want to manipulate the password field.

4. Click **Clear** to remove the default markers.

![](https://cdn.cyberranges.com/public/user/627a27fa574e500007cc2442/fa25ac8b_auth7.png)

> |   |   |
> |---|---|
> ||**Watch out for this: Payload Markers**|
> 
> Failure to "Clear" default markers is a common error. Burp often auto-selects cookies or session IDs as payload positions. If you don't clear these, your attack will act like the "Pitchfork" type, modifying session tokens instead of just the password, likely causing the server to reject the request as invalid regardless of the password accuracy.

5. Highlight the password value in the request body and click **Add**. This defines the injection point for our wordlist.

![](https://cdn.cyberranges.com/public/user/627a27fa574e500007cc2442/ebaef118_auth8.png)

**Configure the Payload:**

We will use the `1050.txt` password list from the home directory.

**NOTE:** The `1050.txt` file is located at `/home/ubuntu/1050.txt`.

1. Ensure the payload type is set to **Simple list**.
    
2. Click **Paste** to populate the list with the passwords copied from the text file.
    

![](https://cdn.cyberranges.com/public/user/627a27fa574e500007cc2442/6a86f90c_auth9.png)

6. Click **Start Attack** to initiate the brute-force attempt.

![](https://cdn.cyberranges.com/public/user/627a27fa574e500007cc2442/ac52f6d9_auth10.png)

**Analyzing Results:**

The Intruder window will display the results table. We must analyze the response codes and lengths to identify the successful login.

![](https://cdn.cyberranges.com/public/user/627a27fa574e500007cc2442/cf4db001_auth11.png)

A status of **401** indicates "Unauthorized" (failed attempt). To find the anomaly:

1. Click on the **Status** column header to sort the results.

![](https://cdn.cyberranges.com/public/user/627a27fa574e500007cc2442/b81502f7_auth12.png)

2. Observe the request with a **200 OK** status code. This indicates a successful authentication. Use this discovered password to log in to the application.

## **CONCLUSION**

In this scenario, we have seen how weak authentication schemes can be easily exploited using the Burp Intruder tool. You have successfully demonstrated how authentication flaws allow unauthorized access by combining passive reconnaissance (OSINT) with automated attack vectors. By configuring payload positions and analyzing server responses for anomalies in status codes and length, you bypassed the application's security controls. This practical exercise reinforces the critical importance of implementing defense-in-depth strategies, such as rate-limiting and account lockout policies, to mitigate automated threats.

> |   |   |
> |---|---|
> ||**Reflection Point: Analyzing Status Codes**|
> 
> In this lab, the successful login returned a 200 OK status, but in many modern applications, a failed login page also returns 200 OK. If all requests returned 200 OK, how would you identify the correct password?

_Model Answer: If Status Codes are identical, you must look for anomalies in_ **_Content-Length_** _or_ **_Response Time_**_. A successful login usually loads a user dashboard (different page size) or executes a redirect (302 Found), whereas failed logins reload the login form (consistent page size). Sorting by Length in Burp Intruder helps visualize these outliers instantly._