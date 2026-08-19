## **INTRODUCTION**

Phishing has evolved to be very sophisticated and difficult even for the professional eye to distinguish a suspicious email from a legitimate one. In this scenario, we will look into some of the countermeasures we can employ to reduce the chances of falling prey to these attacks.

Countermeasures aim at preventing or mitigating threats. We will look into how we can detect phishing attacks, and prevent and control their impact in case attacks are successful.

## **DETECTING PHISHING**

Phishing attacks continue to increase in complexity, despite the advances in antivirus and detection technology. Below, we discuss the various methods that are still effective in detecting phishing attacks.

### 1. Machine Learning

This approach applies machine learning and data mining techniques to detect phishing. These include Classification, Clustering, and Anomaly Detection which are used to train models that classify, group and identify unusual behaviour respectively. They can look for characteristics of phishing emails such as keywords, similar language or formatting, or unusual behaviour by users. This method can alert security personnel to potential attacks and prevent them.

### 2. Email Filtering

Many organizations use email filtering software to block phishing emails from reaching employee inboxes. These filters use a variety of techniques, such as checking email headers, analyzing the content of messages, and comparing messages against known phishing templates, to identify and block suspicious messages.

### 3. User education and training

Regularly educating and training employees on how to identify phishing attempts can help them recognize suspicious messages and avoid falling for phishing scams. This includes things like understanding how to verify the sender, how to examine the email structure and looking for red flags in email content

## **PREVENTIVE MEASURES**

In the previous scenarios, we looked into the lifecycle of a phishing email, we can use this lifecycle to discuss choking points and countermeasures to defeat every stage of the phishing attack.

### Step 1. Bait

In this phase, the phisher attempt to dig deep into their attacker and construct an efficient method to deliver their bait. Phishers could set up cousin domains to receive phishing data. Cousin domains are domain names that are very similar to a target domain name but differ by a small number of characters or by the domain extension. For example, example.com and example.net would be cousin domains. They can also be created by adding or removing prefixes or suffixes, such as "theexample.com" or "example-info.com". These similar-looking domains could easily confuse the targets.

### Countermeasures

1. **Awareness training:** Educating users about the signs of a phishing attack can help them recognize and avoid falling for phishing bait.
    
2. **Email filtering**: Implementing email filtering techniques can help block phishing emails from reaching user inboxes.
    
3. **Link blocking:** Implementing link-blocking techniques can help prevent users from clicking on malicious links in phishing emails.
    
4. **Domain spoofing prevention:** Implementing domain spoofing prevention measures can help prevent attackers from impersonating legitimate domains in phishing emails.
    
5. **Two-factor authentication**: Implementing two-factor authentication can make it more difficult for attackers to gain access to user accounts, even if they manage to obtain login credentials through a phishing attack.
    

### Step 2. Hook

Once an attacker acquires the necessary information to use as bait, they lay the hook. The hook involves using messages that relay a sense of urgency or a promise to trigger the end user to perform an action.

In our use case, since the attacker already has a connection to the victim (email), they construct a convincing email. The email in this case uses previous information obtained from LinkedIn, such as existing departments in the MyCashCash organization like the Infrastructure department, to construct a message that convinces the user that an update is required on their machine.

The Sales department user falls for the convincing hook due to the sense of urgency that prompts them to act quickly, clicking a link that introduces the initial foothold of the attacker to the machine.

### Countermeasures

1. **Strong authentication**: Implementing strong authentication methods, such as two-factor authentication, can help prevent attackers from gaining access to user accounts even if they obtain login credentials through a phishing attack.
    
2. **Network segmentation**: Segmenting the network and implementing access controls can help prevent attackers from accessing sensitive systems and data if they manage to gain a foothold on the network through a phishing attack.
    
3. **Malware detection and prevention**: Implementing malware detection and prevention systems can help identify and block malware that may be delivered through a phishing attack.
    
4. **Monitoring and logging**: Implementing monitoring and logging systems can help identify and track suspicious activity on the network, allowing organizations to quickly detect and respond to phishing attacks.
    
5. **Incident response plan:** Having a well-defined incident response plan in place can help organizations quickly and effectively respond to a phishing attack, minimizing the impact of the attack.
    

### Step 3. Catch

This phase is where the actual attack takes place. The actions in this case depend on the objectives of the attackers.

In our use case, our attacker was targeting a banking company, the catch in this case (their objective), was exfiltrating sensitive information from the company, causing reputational and financial damage to the company.

### Countermeasures

The same countermeasures in the hook stage can be used in the catch stage, except for strong authentication, since the attack is already taking place.

## **EMAIL SPOOFING**

Email spoofing is a technique used by phishers where they send an email that appears to be from a legitimate source but is actually sent from another source. This happens because Simple Mail Transfer Protocol (SMTP) which is used by mail servers doesn't have any built-in authentication mechanism to verify the sender's address. So anyone can forge the sender's address, making it look like the message is from a different person. This makes it difficult for the recipient to distinguish between a genuine and a spoofed email, and also makes it easy for attackers to send spam or phishing emails that look legitimate.

### Countermeasures

There are several measures that can be taken to help prevent email spoofing and protect against the risks it poses. These include:

1. **Filtering**: One way to help prevent email spoofing is to use filtering software that can identify and block messages that appear to be coming from suspicious or unknown sources. This can help to reduce the likelihood that a spoofed email will reach its intended recipient.
    
2. **Whitelisting**: Another approach is to use a whitelist, which is a list of approved email addresses or domains that are considered safe. Any email messages that come from sources that are not on the whitelist will be automatically blocked or flagged for further investigation.
    
3. **Greylisting**: This is a technique that involves temporarily rejecting any email messages that come from unknown or untrusted sources, and then checking to see if the sender retries sending the message. If the sender does retry, the message is considered legitimate and is delivered to the recipient.
    
4. **Anti-spam proposals**: There are also various proposals and standards that aim to improve the authentication of email messages and make it harder for attackers to spoof sender addresses. For example, the Sender Policy Framework (SPF) allows domain owners to specify which servers are allowed to send emails on their behalf, while the DomainKeys Identified Mail (DKIM) system uses encryption to help verify the authenticity of an email message.
    
5. **User education**: Finally, one of the most effective ways to protect against email spoofing is to educate users about the risks and how to recognize and avoid suspicious messages. This can help to reduce the likelihood that they will fall victim to a spoofed email and inadvertently expose their organization to security risks.
    

## **CONTROLLING IMPACT**

Let us look at situations where a user may fall for a phishing attack. What are the ways we can control the impact of a successful phishing attack?

### Countermeasures

Once an attack has been successful, there are steps that can be taken to reduce the impact of the attack

1. **Isolate the affected systems**: Disconnect the affected systems from the network immediately to prevent the spread of malware or the exfiltration of sensitive data.
    
2. **Assess the damage**: Determine the scope of the attack and assess the damage that has been done. Identify which systems and data have been compromised, and determine if any sensitive information has been exposed.
    
3. **Contain the attack**: Implement containment measures to prevent the attacker from causing further damage. This may involve shutting down affected systems, implementing access controls, or using other technical measures to block the attacker's access.
    
4. **Eradicate the attacker's presence**: Remove any malware or other tools that the attacker has installed on your systems. This may involve using specialized malware removal tools or manually cleaning affected systems.
    
5. **Revise Incident Response plan**: Having a well-defined incident response plan in place can help organizations respond quickly and effectively to a phishing attack.
    
6. **Post-attack education:** Conducting regular training and education sessions with employees can help increase awareness of phishing attacks and reduce the risk of falling victim to future attacks.