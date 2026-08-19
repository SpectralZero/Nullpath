## **INTRODUCTION**

Building on the foundational concepts of the MITRE ATT&CK Framework, this guide focuses on its dedicated analysis of threat actor Groups and Software. Understanding the tactics, techniques, and procedures (TTPs) of specific Advanced Persistent Threat (APT) groups is critical for effective threat intelligence and proactive defense. This section will demonstrate how to use the MITRE ATT&CK website and the ATT&CK Navigator to research known adversary groups, analyze the malware and tools they employ, and map their observed behaviors. Mastering this allows for a more targeted approach to threat hunting, incident response, and strategic security planning by focusing on real-world adversary actions.

The MITRE ATT&CK Framework has its own dedicated analysis and research on Groups. Groups are threat actors, or known as **APT (Advanced Persistent Threat)** groups within the Framework. The scenario will also cover the software / malware used and has its own dedicated analysis and research section.

## **MITRE GROUPS**

To effectively conduct threat intelligence, it is essential to understand the adversaries targeting your sector or region. The 'Groups' section of the MITRE ATT&CK framework provides detailed profiles on known threat actors, often referred to as Advanced Persistent Threats (APTs). This information is crucial for understanding adversary motives, habits, and observed malicious behavior.

Each Group is allocated an ID number, its common name, and any associated group names, followed by a description of their attack-related behavior. You can explore these groups at the MITRE ATT&CK Groups page and visualize their techniques using the ATT&CK Navigator.

![](https://cdn.cyberranges.com//public/user/617917c88e0b2b0007f94d06/b70c47d0_u1.png)

Navigating to the Groups' page via the Groups tab, you will notice the groups on the left-hand side. Clicking on any of these groups will direct you to that specific group page. All the groups are documented on the overview page.

Clicking on a group, in this example **APT 29**, the page shows the description of the group - an overview, ID number as well as associated groups. Groups also go by different names, which you need to be aware of. So, APT29 is also called Cozy Bear. It's always a good idea to do a cross-reference search on Google to ascertain the group's alternate names.

> |   |   |
> |---|---|
> ||**Watch out for this: Incomplete Intelligence**|
> 
> Relying on a single name for a threat group can lead to significant gaps in threat intelligence. Different security vendors and researchers often track the same group under different names (e.g., APT29, Cozy Bear, The Dukes). Always correlate multiple names to ensure you have a complete picture of the adversary's activities.

![](https://cdn.cyberranges.com//public/user/617917c88e0b2b0007f94d06/4b819bc6_u2.png)

Scrolling down the APT29 page, you will notice the Techniques used by that specific group. The technique ID number is displayed together with the sub-technique number next to it. Clicking on any of these ID numbers will take you to that specific technique page. You will notice on the far right of the technique box there is an ATT&CK Navigator layer button. Clicking on the button allows you to either download or view the Group on navigator.

![](https://cdn.cyberranges.com//public/user/617917c88e0b2b0007f94d06/ee1b29fc_u4.png)

After clicking on the view button, the relevant Group will be automatically loaded into Navigator for you. The Navigator will also highlight the **techniques and sub-techniques,** for you, used by that Group. You will notice on the top left the tab will indicate the Group name, in this case **APT29**.

![](https://cdn.cyberranges.com//public/user/617917c88e0b2b0007f94d06/df6dbbfb_mit5.png)

> |   |   |
> |---|---|
> ||**Key Point: Visualizing the Threat Profile**|
> 
> The Navigator view provides an immediate, high-level summary of a threat actor's entire known TTP profile. This is invaluable for presentations, gap analysis, and prioritizing defensive efforts against the most likely attack paths.

Scrolling on a technique or sub-technique, for instance here Spear phishing Attachment, a comment about how the Group APT29 uses this technique to compromise a victim is displayed. This is particularly useful if you are doing a high level overview of technique's and need to include the description in a report on your findings.

![](https://cdn.cyberranges.com/public/user/617917c88e0b2b0007f94d06/c94c3941_Picture22.png)

> |   |   |
> |---|---|
> ||**Reflection Point:** How would you use the Navigator's comment feature to brief a non-technical stakeholder about the specific threat APT29 poses?|

_Model Answer: I would hover over key techniques like 'Spearphishing Attachment,' read the comment explaining how APT29 uses it, and then summarize that information in simple terms. For example, "This group often starts its attacks by sending emails with malicious documents. If an employee opens one, the group can gain a foothold in our network." This translates technical data into a tangible business risk._

Having examined the threat actor, the next logical step is to analyze the specific tools they use. Further down the APT29 group page, there is a section **called Software**. This is all the relevant malware / software used by this Group to get initial access and execute malicious software on the target / victim. Clicking on the Name section of the software will direct you to a separate page explaining the software / malware.

The relevant techniques that the software/malware exploits are also labelled under the heading Techniques.

## **MITRE SOFTWARE**

According to attack.mitre.org, Software is a generic term for custom or commercial code, operating system utilities, open-source software, or other tools used to conduct behaviour modeled in ATT&CK. Like Groups, software can have multiple names associated with it. Furthermore, attack.mitre.org mentions software is broken down into two main categories:

**Tool** - Commercial, open-source, built-in, or publicly available software that could be used by a defender, pen tester, red teamer, or an adversary. This category includes both software that generally is not found on an enterprise system, and software generally available as part of an operating system that is already present in an environment. Examples include PsExec, Metasploit, Mimikatz, as well as Windows utilities such as Net, netstat, Tasklist, etc.

**Malware** - Commercial, custom closed source, or open source software intended to be used for malicious purposes by adversaries. Examples include PlugX, CHOPSTICK, etc.

> |   |   |
> |---|---|
> ||**Easy to Confuse: Malware vs. Tool**|
> 
> In ATT&CK, the distinction is based on intent and origin. **Malware** refers to software specifically designed for malicious purposes (e.g., a custom backdoor). **Tools** are often legitimate, dual-use programs (like PsExec or PowerShell) that are abused by an adversary. Recognizing this difference is key to understanding an attacker's tradecraft—are they using custom implants or living off the land?

![](https://cdn.cyberranges.com//public/user/617917c88e0b2b0007f94d06/cae29fdb_u5.png)

On the far left on the software webpage is the list overview of software/malware. Each entry contains a clickable link to that specific webpage describing the software.

![](https://cdn.cyberranges.com//public/user/617917c88e0b2b0007f94d06/c9d3f8ae_u6.png)

Choosing in this instance the malware called **Agent Smith**, a description of what the malware does and its ID code is presented here. The platform which it targets is Mobile / Android.

![](https://cdn.cyberranges.com//public/user/617917c88e0b2b0007f94d06/beedf427_mit8.png)

Scrolling further down the page, you will notice the **Techniques Used** section. Here Agent Smith is targeting the Domain of Mobile and the relevant techniques are described and how the malware targets its victim. Notice the ATT&CK Navigator button on the far right.

![](https://cdn.cyberranges.com//public/user/617917c88e0b2b0007f94d06/aa0e79aa_mit9.png)

Taking a slice of the ATT&CK Navigator, the malware Agent Smith techniques are **highlighted in blue** on the navigator under the relevant tactics.

![](https://cdn.cyberranges.com//public/user/617917c88e0b2b0007f94d06/103b46e1_mit10.png)

When you see a **yellow underline** in the technique block, it means you can hover your mouse over the block and a description of how the malware works with that technique will be highlighted.

> |   |   |
> |---|---|
> ||**Reflection Point:** Why is it valuable to analyze a group’s TTPs and their software’s TTPs as two separate, but related, layers in the ATT&CK Navigator?|

_Model Answer: Analyzing them separately shows the difference between the *potential* of a tool and the *observed behavior* of an actor. A malware strain might be capable of many techniques, but a specific group may only use a subset of them. Layering this data helps prioritize defenses against how a group actually operates, not just what their tools are capable of._

## **CONCLUSION**

In this section, you have learned how to navigate the MITRE ATT&CK framework to identify and research specific threat actor Groups and the Software they employ. By understanding how to access this information and visualize it with the ATT&CK Navigator, you can directly map adversary behaviors to their tools. This knowledge is fundamental for developing robust threat intelligence, planning adversary emulation exercises, and enhancing defensive strategies against real-world threats.

## **REFERENCES**

In order to assist and aid in your further research and understanding of the scenario, you can navigate to the following resources: the main ATT&CK site (attack.mitre.org), the resources and FAQ page, and the dedicated pages for Software and Groups.
