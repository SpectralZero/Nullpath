## **INTRODUCTION**

**OWASP** (Open Web Application Security Project) is a community that produces and shares free articles, documentation, methodologies, and tools about web application security. It was founded in the year 2001 and is focused on vulnerability assessments, web security, and application security. For cybersecurity professionals, the OWASP Top 10 provides an essential framework for identifying and mitigating the most critical security risks facing web applications today. OWASP is a non-profit organization. The principle of OWASP is that all of its materials are freely available and easily accessible on its website. This makes it possible for anyone to improve their own web application security. You can access OWASP on: **https://owasp.org/Top10/**

Understanding the foundational role of OWASP allows us to now focus on its most influential contribution: the Top 10 list of critical web application security risks.

## **OWASP TOP 10 RISKS CATEGORIES**

The following list, referenced from the official OWASP website, outlines the top 10 critical risks for web application security as of 2021, providing a prioritized guide for security efforts.

1. **Broken Access Control:** Failures in enforcing permissions, allowing users to access unauthorized data or functionality.
    
2. **Cryptographic Failures:** Exposure of sensitive data due to weak or missing encryption during storage or transit.
    
3. **Injection:** Flaws that allow attackers to execute malicious commands by sending untrusted data to an interpreter.
    
4. **Insecure Design:** Fundamental security weaknesses resulting from a lack of threat modeling and poor design choices.
    
5. **Security Misconfiguration:** Errors from insecure default settings, incomplete configurations, or verbose error messages.
    
6. **Vulnerable and Outdated Components:** Using libraries, frameworks, or other software components with known security vulnerabilities.
    
7. **Identification and Authentication Failures:** Weaknesses in user identity verification, session management, and credential protection.
    
8. **Software and Data Integrity Failures:** Lack of protection against unauthorized modification of software or critical data.
    
9. **Security Logging and Monitoring Failures:** Inadequate logging and monitoring, which prevents timely detection and response to attacks.
    
10. **Server-Side Request Forgery (SSRF):** Flaws that trick a server into making requests to unintended internal or external resources.
    

Now that we have reviewed the high-level categories, we will explore each risk in greater detail to understand its mechanics and prevention strategies.

## **1- BROKEN ACCESS CONTROL**

This primary risk involves the failure to properly enforce restrictions on what authenticated users are permitted to do. Access control enforces policy such that users cannot act outside of their intended permissions. Broken Access Control has been in 5th place before but now is in 1st place in the top 10 list of critical risks. Broken access control can cause the database to be at risk of a data breach. An attacker can access any information that is meant only for the user who is logged into a particular application hence manipulating the data. Depending on the application infrastructure further attack can be made by the attacker if they find broken access in a web/application. Broken access control leads to unauthorized information disclosure, modification, or destruction of all data or performing a business function outside the user's limits. The design of the access control should be made by humans, if made by technology the risk is high for potential errors.

### How To Prevent?

To prevent access control vulnerabilities for an application or a site, you should deny any intended access by default, and let the developers declare the access that is allowed for each resource. Auditing and testing access controls are the best way to ensure they are working as designed.

> |   |   |   |
> |---|---|---|
> |||**Key:** The "deny by default" principle is the cornerstone of secure access control. Always start by blocking all access, and then explicitly grant permissions only to the required roles or users.|

Once proper access controls are in place, the next critical step is to protect the data itself through robust cryptography.

## **2- CRYPTOGRAPHIC FAILURES**

This category addresses failures related to cryptography, which can expose sensitive data that should have been protected. Cryptographic Failure also known as Sensitive data exposure is a failed cryptographic control or a lack of good cryptographic configuration. There are some sensitive data like passwords, credit card numbers, health records, personal information, and business secrets, which if cryptography fails can lead to a data breach. Protocols such as HTTP, SMTP, and FTP are in clear text when they transmit data. Old or weak cryptography can lead to cryptographic failing also.

### How To Prevent?

First make sure to encrypt all the data that is stored, transmitted, or processed by your application. Ensure you have up-to-date and strong standard algorithms, protocols, and keys. Have server certificate and have the trust chain properly validated. Don't forget to disable caching for responses that contain sensitive data. While strong cryptography is essential for protecting data, it cannot defend against vulnerabilities that arise from untrusted data being processed by an interpreter, which leads us to injection flaws.

## **3- INJECTION**

Injection flaws occur when an application sends untrusted data to an interpreter as part of a command or query. Injections are listed in 3rd place in 2021 and are still a big problem up-to-date. Source code is the best place to look for injections.

### Vulnerability Conditions

The application/website is vulnerable to this injections attack if :

- User input is not validated or sanitized by the app/site
    
- Dynamic queries are used directly in the interpreter
    
- Hostile data is used in search parameters to extract sensitive information
    

### Common Injection Types

Some types of injections are SQL, NoSQL, OS command injection, Object Relational Mapping (ORM), LDAP injection, and Expression Language (EL) or Object Graph Navigation Library (OGNL) injection.

### How To Prevent?

To prevent injections you should sanitize the input that comes from a user. Using LIMIT and other SQL controls with queries can prevent mass disclosure if a SQL injection occurs. Another safe option to use is a safe API.

> |   |   |
> |---|---|
> ||**Reflection Point:** How does your organization ensure that all data inputs, not just from users but also from APIs and internal systems, are properly validated before being processed?|

Answer: _This requires a defense-in-depth approach, including schema validation at API gateways, parameterized queries at the database layer, and context-aware output encoding. We also use static analysis tools in our CI/CD pipeline to catch potential injection flaws early in development._

Preventing injection is a crucial technical control, but security must also be considered at a higher level during the design phase of the application.

## **4- INSECURE DESIGN**

This category focuses on risks related to flaws in the application's architecture and design, which cannot be fixed by a perfect implementation. Insecure design is a flaw that has different weaknesses, for instance missing or ineffective control design. This includes a lack of protection for stored data, logic programming problems, and displaying content that shows sensitive information. Some CWEs from this category are :

- CWE-209: Generation of Error Message Containing Sensitive Information
    
- CWE-256: Unprotected Storage of Credentials,
    
- CWE-501: Trust Boundary Violation
    
- CWE-522: Insufficiently Protected Credentials.
    

> |   |   |
> |---|---|
> ||**Easy to Confuse:** Insecure Design vs. Security Misconfiguration. Insecure design refers to flaws in the security architecture itself, while misconfiguration is about errors in implementing or maintaining that architecture. A well-designed system can still be vulnerable if it's poorly configured.|

### How To Prevent?

Establish and use a secure development life-cycle. Use threat modeling for critical authentication, access control, and business logic. Integrating security controls and language into users' stories. Even a secure design can be undermined if the application's environment is not configured correctly, which brings us to security misconfigurations.

## **5- SECURITY MISCONFIGURATION**

This risk arises from improperly configured security settings or leaving default configurations that are insecure. Many applications come with developer features that are dangerously unsafe if not deactivated. Some of the examples are debug and QA features. These features can enable a hacker to bypass authentication methods and gain access to sensitive information. Default installations can include default usernames and passwords, backdoor accounts, and incorrect permissions set for files accessible through web servers. Default samples/things can be accessible in production environments. Default settings in configuration files may not have been set properly. All of these misconfigurations may lead to unauthorized access to sensitive information.

> |   |   |
> |---|---|
> ||**Watch out for this:** One of the most common misconfigurations is leaving default usernames and passwords active on production systems. Always change default credentials during deployment.|

### Examples of Vulnerabilities

The applications/Websites are vulnerable to :

- Missing security or improperly configured permissions on cloud services
    
- Unused features like unused ports, services, pages, accounts, or privileges
    
- Default accounts and their passwords are still enabled and unchanged
    
- The latest security features are disabled or not configured securely for upgraded systems
    
- The security settings in the application servers and application frameworks (like Apache, Spring, and ASP.NET), libraries, and databases are not set to secure the values
    
- The server does not send security headers or directives
    
- The software is out of date or vulnerable
    

### How To Prevent?

To prevent security misconfiguration you should have an automated process to verify the effectiveness of the configurations and settings in all environments. Development, QA, and production environments should all be configured identically, with different credentials used in each environment. Review and update the configurations to all security notes, updates, and patches as part of the patch management process. Beyond the immediate configuration, security is also dependent on the components and libraries the application relies on.

## **6- VULNERABLE AND OUTDATED COMPONENTS**

This risk stems from using components, such as libraries and frameworks, that are known to be vulnerable or are no longer supported. Vulnerable and outdated components are still a problem and a known issue.

### Conditions Leading to Vulnerability

You can be vulnerable to this risk category if you :

- Don't know the versions of server and client-side components
    
- Have software that is out of date, unsupported, or vulnerable
    
- Don't regularly scan for and apply updates to the platform, frameworks, and dependencies
    
- Don't test patched or upgraded libraries
    

### How To Prevent?

To prevent this risk, remove unused dependencies, features, components, files, and documentation. Monitor the versions of both client-side and server-side components and their libraries too. Only take components from official sources over secure links to prevent malicious documents or malicious links.

> |   |   |
> |---|---|
> ||**Reflection Point:** What processes are in place to manage the lifecycle of third-party components in your applications, especially for tracking transitive dependencies and responding to new vulnerability disclosures?|

Answer: _We use a Software Composition Analysis (SCA) tool that is integrated into our build pipeline. It generates a software bill of materials (SBOM) for each application, scans for known vulnerabilities, and creates alerts for outdated or vulnerable components, including transitive dependencies._

Ensuring components are secure is vital, as is verifying the identity of the users who interact with them, which leads to our next point.

## **7- IDENTIFICATION AND AUTHENTICATION FAILURES**

This vulnerability encompasses weaknesses in user identity management, authentication, and session management. This risk category was previously known as Broken Authentication. Authentication and session management are critical and need to be protected against authentication attacks. Logic flaws or poor coding in the implementation allow the authentication mechanisms to be bypassed entirely by an attacker. The second way of authentication failure is the authentication mechanisms which are weak and fail to protect against brute-force attacks.

### Common Authentication Weaknesses

The authentication weaknesses occur when the application allows/has :

- Automated attacks such as credential stuffing
    
- Weaknesses that permit brute-force attacks
    
- Use of default, weak, or well-known usernames/passwords
    
- Ineffective credential recovery and forgot-password processes
    
- Plain text, encrypted, or weakly hashed passwords in data stores
    
- Exposure of the session identifier in the URL
    
- Ineffective or missing multi-factor authentication
    
- Reuse of a session identifier after a successful login
    

### How To Prevent?

To prevent broken authentication you should Implement robust brute-force protection and triple-check your verification logic. Implement multi-factor authentication and avoid username enumeration. Do not deploy any admin user accounts with any default credentials. Use a secure server-side, built-in session manager that generates a new random session ID. Proper authentication confirms who a user is, but it is equally important to ensure that the software and data they interact with have not been tampered with.

## **8-SOFTWARE AND DATA INTEGRITY FAILURES**

This category relates to code and infrastructure that do not protect against violations of integrity. Software and data integrity failures relate to code and infrastructure that do not protect against integrity violations. The use of critical data or apps without verification of their identity goes into this category. An example of this is where an application depends on plugins, libraries, or modules from untrusted sources, repositories, and content delivery networks (CDNs). Attackers could potentially upload their own updates to be distributed and run on all installations.

An example of this risk category is the vulnerability named insecure deserialization where an attacker can modify the encoded data or serialized data.

> |   |   |
> |---|---|
> ||**Watch out for this:** Insecure deserialization is a primary vector for this type of attack. Never deserialize data from untrusted sources without rigorous validation, as it can lead to remote code execution.|

### How To Prevent?

To prevent this risk ensure that the apps and trusted data are signed. Ensure that your CI/CD pipelines are secure. Pentest your software often to ensure high security. Audit the code also and ensure that unsigned or unencrypted serialized data is not sent to untrusted clients. While integrity checks protect the application's components, effective security also requires visibility into what is happening within the application, highlighting the need for robust logging and monitoring.

## **9- SECURITY LOGGING AND MONITORING FAILURES**

This risk covers the inadequate logging of security events, which hinders the detection, forensics, and response to security incidents. Since breaches cannot be detected without monitoring, this category is to help detect, escalate, and respond to active breaches. It is important to have a functional logging and monitoring system to collect logs and also give alerts if any malfunctions or errors happen.

### Indicators of Insufficient Monitoring

Insufficient detection and monitoring occur at any time :

- When failed logins and high-value transactions are not logged.
    
- When warnings and errors generated have unclear or no log messages.
    
- When logs of applications and APIs are not monitored for suspicious activity.
    
- When logs are only stored locally.
    
- When penetration testing and scans by DAST tools do not trigger alerts.
    
- When the application cannot detect, escalate, or alert for active attacks in real-time or near real-time.
    

### How To Prevent?

Ensure log data is encoded correctly to prevent injections and that the high-value transactions have an audit trail with integrity controls to prevent tampering or deletion.DevSec teams should establish effective monitoring and alerting so this can help detect activities and they can respond to them quickly. Make or adopt a recovery plan and incidence response plan. Maintain a copy of the logs in case the server suffers issues.

> |   |   |
> |---|---|
> ||**Reflection Point:** Beyond just collecting logs, how can you ensure that your monitoring system provides actionable alerts that can be used to detect an active breach, rather than just generating noise?|

Answer: _We correlate logs from multiple sources (application, firewall, IDS) in a SIEM. We've developed specific alerting rules based on threat models of our critical applications, which trigger high-priority alerts for multi-stage attack patterns, while less critical, single-event alerts are aggregated for daily review. This helps the security team focus on credible threats._

Effective logging helps detect external attacks, including a specific type of attack where the server itself is tricked into making malicious requests.

## **10- SERVER-SIDE REQUEST FORGERY (SSRF)**

This flaw allows an attacker to induce a server-side application to make HTTP requests to an arbitrary domain of the attacker's choosing. SSRF flaws occur when a web application is fetching a remote resource without validating the user-supplied URL. The attacker might cause the server to make a connection to internal-only services inside the organization's infrastructure. Attackers can send a crafted request to an unexpected destination, even when protected by a firewall, VPN, or another type of network access control list (ACL).

The SSRF is increasing very much and also the severity of SSRF is becoming higher due to cloud services and the complexity of architectures.

### How To Prevent?

To prevent SSRF enforce firewall policies or network access control rules to block some internal access if SSRF happens. Sanitizing and validating all client-supplied input data is important and can prevent SSRF. Enforce the URL schema, port, and destination. Disabling HTTP redirections and controlling local traffic on localhost will prevent any big impact from SSRF that can come from an unsanitized parameter.

## **CONCLUSION**

The OWASP Top 10 serves as an essential guide for prioritizing efforts in web application security. By understanding and addressing these ten critical risks—from enforcing access controls and sanitizing inputs to maintaining secure configurations and robust monitoring—professionals can significantly reduce their attack surface. Ultimately, integrating these principles into the development lifecycle is key to building more secure, resilient applications in the face of evolving threats.