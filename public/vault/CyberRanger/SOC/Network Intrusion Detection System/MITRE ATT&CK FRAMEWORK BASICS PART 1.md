This guide provides a foundational understanding of the MITRE ATT&CK Framework, a globally recognized knowledge base of adversary tactics and techniques based on real-world observations. You will learn to navigate its core components—including Matrices, Tactics, and Techniques—and use the **MITRE ATT&CK Navigator** to visualize this data. Mastering these basics is essential for systematically improving threat detection, structuring threat intelligence, and planning defence validation activities.

## **MITRE MATRICES**

To structure this vast amount of data, MITRE organizes adversarial behaviour into a series of matrices. These matrices contain a set of techniques used by adversaries to accomplish a specific objective, which are categorized as tactics. The primary matrices are Enterprise, Mobile, and ICS, each tailored to a specific technological domain.

The Enterprise matrix offers the most detailed view, covering the attack vectors relevant to corporate networks. It is subdivided into specialized platforms, including Windows, Linux, macOS, Network Devices, PRE, Containers, and various cloud services like IaaS, SaaS, Office Suite, and Identity Provider.

> |   |   |
> |---|---|
> ||**Reflection Point:** How might your organization's specific technology stack (e.g., cloud-heavy, on-premise, mixed) influence which ATT&CK matrices you would prioritize?|

_Model Answer: If an organization is heavily invested in AWS and Azure, the IaaS and SaaS matrices would be the highest priority for assessing defensive coverage. In contrast, an organization with significant manufacturing operations would need to prioritize the ICS matrix alongside the traditional Enterprise matrix._

## **MITRE ATT&CK NAVIGATOR**

To effectively work with the data in these matrices, MITRE provides the ATT&CK Navigator. This tool is designed for basic navigation and annotation of ATT&CK matrices, replacing the need for cumbersome spreadsheets. The Navigator allows you to visualize defensive coverage, plan red/blue team exercises, or track the frequency of detected techniques.

> |   |   |
> |---|---|
> ||**Key Point: A Tool for Visualization, Not Detection**|
> 
> The Navigator is agnostic; it simply allows you to manipulate the cells in the matrix by applying color codes, adding comments, or assigning numerical values. It does not ingest log data or perform any security monitoring on its own. Its power lies in its ability to map data from other tools (like SIEMs or threat intel platforms) onto the framework.

These **enterprise platforms** will depend on the organization's network structure. The Enterprise matrix covers the potential attack vectors against these enterprise networks. The various matrices can be selected via the MITRE Navigator tool to include or exclude certain platforms.

It is advisable when using this matrix you are aware of what network structure is running in your organization.

The platforms are evident on MITRE ATT&CK Navigator, where clicking on the inverse triangle icon shows you the allocated platforms chosen for this enterprise matrix

**Please navigate to the MITRE ATT&CK NAVIGATOR AND FOLLOW ALONG BY OPENING UP THE NAVIGATOR AT - https://mitre-attack.github.io/attack-navigator/**

![](https://cdn.cyberranges.com//public/user/6178f8f68e0b2b0007f945d8/4f1fdc93_x1.png)

## **PRE -MATRIX**

Below are the tactics and techniques representing the MITRE ATT&CK® Matrix for Enterprise covering preparatory techniques. The Matrix contains information for the PRE platform that has Reconnaissance and Resource Development as a tactic. Reconnaissance is focused on an adversary, trying to gather information they can use to plan future operations. Resource Development is focused on an adversary trying to establish resources they can use to support operations.

![](https://cdn.cyberranges.com//public/user/6178f8f68e0b2b0007f945d8/5633b3a3_x2.png)

## **CLOUD - MATRIX**

Below are the tactics and techniques representing the MITRE ATT&CK® Matrix for Enterprise covering cloud-based techniques. The Matrix contains information for the following platforms: **Identity Provider, Office Suite, SaaS, IaaS**. An example of the tactics and techniques representing the MITRE ATT&CK® Matrix for Enterprise, covering cloud-based techniques for the Azure AD platform.

![](https://cdn.cyberranges.com//public/user/6178f8f68e0b2b0007f945d8/e80ee621_x3.png)

## **NETWORK - MATRIX**

Below are the tactics and techniques representing the MITRE ATT&CK® Matrix for Enterprise covering techniques against network infrastructure devices. Open up your MITRE ATT&CK navigator and select the correct platform to see this representation .

![](https://cdn.cyberranges.com//public/user/6178f8f68e0b2b0007f945d8/4a734d18_x4.png)

## **CONTAINERS - MATRIX**

Below are the tactics and techniques representing the MITRE ATT&CK® Matrix for Enterprise covering techniques against container technologies. When looking at these matrices, compare the tactics to say the tactics covered in the network matrix above. As an added exercise, open up your MITRE Navigator and choose this matrix to show container representation.

![](https://cdn.cyberranges.com//public/user/6178f8f68e0b2b0007f945d8/c889bc26_x5.png)

## **macOS - MATRIX**

Below are the tactics and techniques representing the MITRE ATT&CK® Matrix for Enterprise. The Matrix contains information for the macOS platform.

![](https://cdn.cyberranges.com//public/user/6178f8f68e0b2b0007f945d8/13542437_x6.png)

## **LINUX - MATRIX**

Below are the tactics and techniques representing the MITRE ATT&CK® Matrix for Enterprise. The Matrix contains information for the Linux platform.

![](https://cdn.cyberranges.com//public/user/6178f8f68e0b2b0007f945d8/2da6bec5_x7.png)

## **WINDOWS - MATRIX**

Below are the tactics and techniques representing the MITRE ATT&CK® Matrix for Enterprise. The Matrix contains information for the Windows platform.

![](https://cdn.cyberranges.com//public/user/6178f8f68e0b2b0007f945d8/af5d5170_x8.png)

## **MOBILE MATRICES**

Having explored the various platforms within the Enterprise domain, we now shift our focus to adversarial behavior targeting mobile environments. Below are the tactics and techniques representing the two MITRE ATT&CK® Matrices for Mobile. The Matrices cover techniques involving device access and network-based effects that can be used by adversaries without device access. The Matrices contain information for the following platforms: Android, iOS. As an added exercise, open up your MITRE Navigator and choose this matrix.

![](https://cdn.cyberranges.com//public/user/6178f8f68e0b2b0007f945d8/d7cf01da_x9.png)

## **ATT&CK® for Industrial Control Systems**

Beyond enterprise and mobile environments, ATT&CK also extends to specialized domains like Industrial Control Systems (ICS). ATT&CK for ICS is a knowledge base useful for describing the actions an adversary may take while operating within an ICS network. Please navigate to this webpage link to view the matrix associated to ICS -[https://attack.mitre.org/matrices/ics/](https://attack.mitre.org/matrices/ics/)

What do you notice about the tactics of a ICS compared to the Enterprise Matrix ? Navigate to this weblink and have a look at the differences - [https://attack.mitre.org/matrices/ics/](https://attack.mitre.org/matrices/ics/)

![](https://cdn.cyberranges.com//public/user/6178f8f68e0b2b0007f945d8/23af26ff_x11.png)

> |   |   |
> |---|---|
> ||**Reflection Point:** Why do you think the tactics in the ICS matrix (e.g., 'Impair Process Control') differ so significantly from those in the Enterprise matrix?|

_Model Answer: The objectives are fundamentally different. In an enterprise environment, an adversary's goal is typically data exfiltration or financial gain. In an ICS environment, the ultimate goal is often to manipulate or disrupt physical processes, which requires a different set of tactical objectives focused on impacting control systems and physical equipment._

## **MITRE TACTICS**

The columns in each matrix represent Tactics, which answer the question of 'what' an attacker is trying to achieve. Tactics represent the "why" of an ATT&CK technique or sub-technique. It is the adversary's tactical goal: the reason for performing an action.

> |   |   |
> |---|---|
> ||**Easy to Confuse: Tactics vs. Techniques**|
> 
> It is critical to distinguish between these two core concepts. A Tactic is the adversary's goal (e.g., Credential Access), while a Technique is the specific method used to achieve that goal (e.g., Brute Force). Think of tactics as the "what" and techniques as the "how."

There are currently 14 tactics for Enterprise. The tactic will have a simple description next to it, which assists in the understanding of the tactic. It is advisable to have an understanding of the description, which will aid you in the overall understanding when you get to the techniques used under each tactic.

![](https://cdn.cyberranges.com//public/user/6178f8f68e0b2b0007f945d8/864fed05_x12.png)

If you click on a specific tactic, it will take you to a separate webpage detailing that tactic for you.

![](https://cdn.cyberranges.com//public/user/6178f8f68e0b2b0007f945d8/8eb6d9d6_x13.png)

The tactics for enterprise are also represented along the side navigation panel of the website. If you click on any tactic, it will highlight that tactic and navigate to the tactic.

Tactics for mobile have the same configuration setup. The side panel will show the tactics relevant for mobile devices. Clicking on each tactic will take you to navigate to that specific tactic.

![](https://cdn.cyberranges.com/public/user/6178f8f68e0b2b0007f945d8/7b565c7d_Picture11.png)

Now navigate to the MITRE ATT&CK Navigator and notice how the columns running across list all the tactics. You can cross-reference the webpage with the navigator to understand what the tactic make reference too.

![](https://cdn.cyberranges.com//public/user/6178f8f68e0b2b0007f945d8/a831dd1c_x14.png)

## **MITRE TECHNIQUES**

While tactics describe the 'why,' Techniques represent the 'how' an adversary achieves that tactical goal. Therefore, a technique is a specific behavior or method used to perform an action, often as a single step in a broader attack chain.

If you navigate to the webpage - https://attack.mitre.org/techniques/enterprise/ you will notice on the sidebar of the webpage there is a list of the tactics and if you expand those it reveals the techniques under that tactic.

> |   |   |
> |---|---|
> ||**Watch out for this: Avoid the Checklist Mentality**|
> 
> Simply identifying a technique by its ID is not enough. The true value comes from understanding the "Procedural Examples" and "Detection" sections. These provide the context needed to understand how a technique is used in the wild and what data sources are required to observe it, which is essential for building effective defenses.

In this case, I have chosen under the tactic Execution, Command and Scripting Interpreter as the technique I want to view. The webpage expands to explain what the technique is and give the technique an ID number. The sub-techniques are also listed on the right-hand side with their sub-technique numbers of the main technique.

![](https://cdn.cyberranges.com//public/user/6178f8f68e0b2b0007f945d8/376a2153_x10.png)

Under the explanation of the technique are the Procedural Examples, which will tell you how each adversary group uses this technique with examples

![](https://cdn.cyberranges.com/public/user/6178f8f68e0b2b0007f945d8/cd7106c2_Picture13.png)

You then have a section which gives an explanation about detection. How do you detect this technique. This allows you to understand what methods are available for detection for this specific technique.

![](https://cdn.cyberranges.com/public/user/6178f8f68e0b2b0007f945d8/39633449_Picture14.png)

Open up your **MITRE ATT&CK Navigator,** and we will look at the same technique as above, but in Navigator format. The technique is taken here as a slice within the navigator.

![](https://cdn.cyberranges.com/public/user/6178f8f68e0b2b0007f945d8/a9f29d61_Picture15.png)

Command and Scripting interpreter can be further expanded to show the relevant sub-techniques as well, by clicking on the sidebar next to the technique. When you right-click on the main technique, you will notice a sub menu appearing as per above image. Here you can view the technique in more detail on the actual attack website. You can also select annotated to give it to colour code it or assign a value to the technique.

The sub-technique I want to view has now being highlighted, and you can right-click on that technique to view a more detailed description in the attack website. In this case, I have chosen the **sub-technique of PowerShell.** You will also notice a specific ID number which relates to the technique and sub-technique. In this case PowerShell is T1059.001 of which Command and Scripting Interpreter is the main technique with ID 1059.

![](https://cdn.cyberranges.com/public/user/6178f8f68e0b2b0007f945d8/5de4c439_Picture16.png)

> |   |   |
> |---|---|
> ||**Reflection Point:** Consider a recent security incident or threat report you are familiar with. How could you use the relationship between Tactics and Techniques to break down the adversary's actions into a structured, reportable format?|

_Model Answer: For a ransomware attack, you could map the initial phishing email to the 'Initial Access' Tactic and the 'Phishing: Spearphishing Attachment' Technique (T1566.001). The encryption of files would map to the 'Impact' Tactic and the 'Data Encrypted for Impact' Technique (T1486). This creates a clear, standardized narrative of the attack lifecycle._

## **CONCLUSION**

You have now reviewed the fundamental components of the MITRE ATT&CK Framework. You learned that the framework is structured around Matrices for different domains (Enterprise, Mobile, ICS), which are composed of Tactics (the 'why') and Techniques (the 'how'). You were also introduced to the MITRE ATT&CK Navigator as an essential tool for visualizing and interacting with this data. A solid grasp of these core concepts is the first step toward leveraging ATT&CK for enhancing defensive postures and understanding the adversary lifecycle.

## **REFERENCES**

You can consult the following references to aid with your understanding of the scenario

- [https://attack.mitre.org/](https://attack.mitre.org/)
    
- [https://attack.mitre.org/resources/faq/](https://attack.mitre.org/resources/faq/)
    
- [https://attack.mitre.org/matrices/enterprise/](https://attack.mitre.org/matrices/enterprise/)