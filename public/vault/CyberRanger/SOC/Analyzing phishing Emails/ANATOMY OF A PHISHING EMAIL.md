## **INTRODUCTION**

Approximately 3.4 billion phishing emails are sent on a daily basis. This contributes to 90% of corporate security breaches resulting from phishing attacks. The sophistication of phishing emails has also increased, making it harder for a user to identify a phishing email from the fly. In this scenario, we will dissect emails and understand what separates a regular email from a phishing email.

### 1. Inspecting the sender's address

Brand impersonation is one of the fundamental features of phishing. Differentiating between a legitimate sender and an attacker can be quite tricky if impersonation is done quite accurately. Attackers could use email spoofing, where they create fake email addresses that look like they were sent from legitimate ones.

Sometimes the sender's address may be hidden, and only the name is visible. Since most people will not likely expand the sender's address to see where it is coming from, this could be a convincing way to impersonate a brand.

In the example below, we see an email claiming to be from eFax.

![](https://cdn.cyberranges.com/public/user/63847561dbd982001d5cd149/51260a9e_Phishing1.png)

Let us have a quick look at the sender's address

![](https://cdn.cyberranges.com/public/user/63847561dbd982001d5cd149/49331686_Phishing2.png)

The sender's address, in this case, is noreply@efacks.com, which is an impersonation of eFax, identifying this as a phishing email. It's an impersonation mail because the domain used in the phishing mail **efacks** resembles the legitimate domain which is **efax.**

The indicators in this stage could be:

1. Misspelled domains ie **efacks**
    
2. Unexpected emails that don't relate to previous correspondence with the said company
    
3. Big organizations will not send emails from free domains like Gmail and outlook. Legitimate emails from those companies would normally originate from XXX@[company name].com
    

### 2. Subject line and tone

Typically, subject lines in phishing emails tend to create a sense of urgency by using intense language and scare tactics to provoke an emotional response. In the example used below, the attacker claims to be from Google support and uses "Someone has your password" as a way to induce a sense of urgency in the recipient.

![](https://cdn.cyberranges.com/public/user/63847561dbd982001d5cd149/a49b143d_Phishing3.png)

Although the domain in the sender's address looks legitimate, google.support does not actually exist. The mail from support might come from **support.google.com**

Some of the commonly used subject lines are:

- Account Suspended
    
- New login detected
    
- Suspicious activity detected
    
- Please update your information
    
- Please update your machine
    
- Security alert
    

### 3. Attachments

Attachments are the most common way to deploy malware. Attackers could also bury a phishing URL inside the attachment to evade common email filters and spam detection. Such attachments will be installation setups or maldocs that install additional software or execute malicious code when opened by the user.

![](https://cdn.cyberranges.com/public/user/63847561dbd982001d5cd149/30cc07e7_Phishing7.png)

In the example above, the sender is requesting the recipient to download a file to update login information.

### 4. Greetings

Phishing emails are often impersonal/generic, addressing the recipient as 'customer' or 'user' and not by their real name. While some businesses may send out bulk emails for adverts, legitimate businesses such as your bank will address you by your name.

![](https://cdn.cyberranges.com/public/user/63847561dbd982001d5cd149/3b499645_Phishing6.png)

### 5. Links

A suspicious link is one of the key indicators of a phishing email. These links direct a user to an attacker-controlled website that could be impersonating a brand or hosting malware that could be further downloaded to a machine.

These URLs could be hidden behind some anchor text with calls to actions such as "View Here" or "Click Here". This is shown below:

![](https://cdn.cyberranges.com/public/user/63847561dbd982001d5cd149/f2009bfe_Phishing8.png)

When we hover over the link, we expect to see a legitimate link relating to eFax, instead, we get something suspicious at the end of the domain - **mailru382.co**

![](https://cdn.cyberranges.com/public/user/63847561dbd982001d5cd149/e2298ffc_Phishing9.png)

To avoid detection, the attacker could use some techniques such as:

1. **URL shortening** - by creating abbreviations and aliases, URLs can be obfuscated to evade email filters and also to trick the recipients. Popular URL shorteners such as TinyURL and Bit.ly can be used here.
    
2. **Text-based image obfuscation** - image-as-text obfuscation is an image-only email that functions as a link. To a user, the body of the email looks like text, but it’s a clickable image hosted on a website
    
3. **URL redirects -** attackers can use legitimate URLs in the email and use techniques to redirect the recipient to their attacker-controlled website.
    

### 6. Brand images and logos

Attackers could use brand logos and images in their phishing attacks to make them more convincing. Lower image quality of logos and brands could indicate a suspicious email. High-quality phishing emails are very hard to distinguish because of the branding used.

The example below shows a phishing email of high quality that is not easily distinguishable from the real thing.

![](https://cdn.cyberranges.com/public/user/63847561dbd982001d5cd149/1c54940f_Phishing10.png)

### 7. Body Message

As discussed in the subject line and tone, the body may also employ urgent language designed to make the reader act without thinking. Phishing emails are also often riddled with grammar and punctuation mistakes.

## **CONCLUSION**

This scenario has covered the various attributes that identify a phishing email. In the coming scenario, we will look at ways to analyze phishing emails.