## **INTRODUCTION**

The Diamond Model of Intrusion Analysis provides a structured framework for analyzing cyber attacks by focusing on the relationships between four core components: the Adversary, their Capability, the Infrastructure they use, and the Victim they target. Unlike models that focus on a sequence of events, this approach allows analysts to pivot between these components to build a more complete and actionable picture of an intrusion. Applying this model helps security professionals to better understand adversary motivations and methods, which directly enhances threat intelligence, improves incident response, and strengthens an organization’s overall defensive posture against future attacks.

To fully appreciate the Diamond Model's unique approach, it is helpful to understand how it fits within the landscape of other common cybersecurity frameworks.

## **HOW DOES THE DIAMOND MODEL COMPARE TO MITRE AND CYBER KILL CHAIN?** 

Understanding the distinctions between analytical models is crucial for selecting the appropriate tool for a given task. While all serve to deconstruct attacks, their focus and application differ significantly.

- The Diamond Model of Intrusion Analysis, MITRE ATT&CK Framework, and Cyber Kill Chain are all frameworks for understanding and analyzing cyber attacks. However, each of them has a different focus and purpose.
    
- The Diamond Model focuses on the perspective of the attacker, it is specifically designed to provide an understanding of the different stages of a cyber attack from the attacker's point of view. It provides a way to understand the motivations, resources, and tactics of the attackers, and can be used to improve incident response and threat intelligence capabilities.
    
- The MITRE ATT&CK Framework, on the other hand, is a matrix-based framework that provides a comprehensive understanding of the tactics, techniques, and procedures (TTPs) used by adversaries across the entire attack life cycle. It is designed to help organizations understand the various stages of an attack, as well as the specific tools and methods used by attackers.
    
- The Cyber Kill Chain, is a model that describes the phases of a cyber attack and the actions taken by the attacker during each phase. This model is intended to provide a general overview of the stages of a cyber attack, and the different types of activities that occur during each stage. It is more focused on the sequence of events in a cyber attack and less on the motivation, resources and tactics of the attackers.
    
- Both the MITRE ATT&CK Framework and the Cyber Kill Chain are widely used in the industry and are considered standard for identifying, analyzing, and responding to cyber attacks.
    
- In summary, each framework has its own unique perspective and focus; the Diamond Model is focused on the perspective of the attacker, MITRE ATT&CK is focused on the tactics, techniques and procedures used by adversaries, and the Cyber Kill Chain is focused on the sequence of events in a cyber attack.
    

> |   |   |
> |---|---|
> ||**Easy to Confuse: Models of Analysis**|
> 
> While related, these three frameworks serve different analytical purposes. Think of it this way:  
> • **Cyber Kill Chain:** A chronological sequence of an attack (the "story").  
> • **MITRE ATT&CK:** A library of adversary TTPs (the "what" and "how").  
> • **Diamond Model:** The relationships between the core components of an event (the "who, what, where, and why" as a connected graph).

> |   |   |
> |---|---|
> ||**Reflection Point:** How might you use the Diamond Model in conjunction with the MITRE ATT&CK framework during an investigation? What unique insights would each provide?|

_Model Answer: You could use the Diamond Model to map the core components of an intrusion you've identified. For the 'Capability' vertex, you could then reference the MITRE ATT&CK framework to identify the specific TTPs (e.g., T1059.001 for PowerShell). The Diamond Model would show the relationship between that capability and the adversary's infrastructure, while ATT&CK would provide detailed information about the technique itself, including detection and mitigation strategies._

Now that we have positioned the Diamond Model among its peers, let's break down its four core components.

## **THE FOUR STAGES OF THE DIAMOND MODEL** 

At the heart of the model are four interconnected vertices that form the "diamond." Each vertex represents a fundamental element of any intrusion event.

- **Adversary**: The individual or group conducting the intrusion.
    
- **Capability**: The tools and/or techniques used by the adversary.
    
- **Infrastructure**: The physical or logical systems used to deliver capabilities.
    
- **Victim**: The target of the adversary, including their systems, data, and personas.
    

> |   |   |
> |---|---|
> ||**Key Point: It's About the Relationships**|
> 
> The primary strength of the Diamond Model is not just in identifying the four vertices, but in analyzing the links between them. For example, the link between Adversary and Capability shows what tools a specific actor prefers, while the link between Infrastructure and Victim reveals the attack paths.

> |   |   |
> |---|---|
> ||**Watch out for this: Analysis is Not Static**|
> 
> Avoid treating the model as a static form to be filled out. Its real power lies in "pivoting." If you discover a piece of Infrastructure (e.g., a C2 domain), you can pivot to find other Victims communicating with it, or other Capabilities (e.g., malware families) it hosts. This dynamic process is key to expanding an investigation.

> |   |   |
> |---|---|
> ||**Reflection Point:** If you only have information about the 'Victim' and the 'Capability' (e.g., a specific malware sample found on a host), how would you use the Diamond Model to guide your investigation toward the 'Infrastructure' and 'Adversary'?|

_Model Answer: You would analyze the malware sample (Capability) to find indicators like hardcoded IP addresses or domain names, which would reveal the adversary's Infrastructure. You could then research that Infrastructure to see if it's been associated with other attacks or malware families. This could, in turn, lead to identifying the Adversary or at least clustering this activity with other known campaigns._

While the four core vertices define the event, meta-features add the necessary detail and context to make the analysis actionable.

## **THE DIAMOND MODEL EVENT META-FEATURES** 

To enrich the analysis, the Diamond Model includes several meta-features that describe the event in greater detail. These are not core vertices but provide crucial context for understanding the intrusion.

### Event Timing and Outcome

- **Timestamp**: The date and time that the intrusion event occurred, which can be used to understand the timing of the attack and identify patterns of activity.
    
- **Phase**: Which event in a larger campaign is represented by this model instance.
    
- **Result**: The outcome of the event (e.g., success, failure, unknown) and its specific impact (e.g., confidentiality, integrity, or availability compromise).
    

### Methods and Resources

- **Direction**: The flow of the event through the network or host (e.g., Victim-to-Infrastructure, Adversary-to-Infrastructure).
    
- **Methodology**: The general category of the event, such as spearphishing, port scan, or exploitation.
    
- **Resources**: The specific elements required for the event to succeed, such as software, hardware, knowledge, or funds.
    

### Broader Context

- **Social-political**: The relationship and context between the adversary and victim (e.g., nation-state conflict, corporate espionage).
    
- **Technology**: The specific technologies that enable the adversary's capabilities and infrastructure.
    

![](https://cdn.cyberranges.com//public/user/690deb1ddabdba0ee859ede6/62d000df_Diamond.png)

Underpinning the entire framework are a set of core principles, or axioms, that establish the fundamental rules of intrusion analysis.

## **THE DIAMOND MODEL AXIOMS** 

The model is governed by seven foundational axioms. These principles ensure a consistent and logical approach to analyzing any intrusion event.

> |   |   |
> |---|---|
> ||**Key Point: Axiom 1 is the Foundation**|
> 
> "For every intrusion event there exists an adversary taking a step towards an intended goal by using a capability over infrastructure against a victim to produce a result." This first axiom is the thesis statement for the entire model. It asserts that every event can be described using these core components.

1. **Axiom 1** For every intrusion event there exists an adversary taking a step towards an intended goal by using a capability over infrastructure against a victim to produce a result.
    
2. **Axiom 2** There exists a set of adversaries (insiders, outsiders, individuals, groups, and organizations) which seek to compromise computer systems or networks to further their intent and satisfy their needs.
    
3. **Axiom 3** Every system, and by extension every victim asset, has vulnerabilities and exposures.
    
4. **Axiom 4** Every malicious activity contains two or more phases which must be successfully executed in succession to achieve the desired result.
    
5. **Axiom 5** Every intrusion event requires one or more external resources to be satisfied prior to success
    
6. **Axiom 6** A relationship always exists between the Adversary and their Victim(s) even if distant, fleeting, or indirect.
    
7. **Axiom 7** There exists a sub-set of the set of adversaries which have the motivation, resources, and capabilities to sustain malicious effects for a significant length of time against one or more victims while resisting mitigation efforts. Adversary-Victim relationships in this sub-set are called persistent adversary relationships.
    

> |   |   |
> |---|---|
> ||**Reflection Point:** Consider Axiom 6 ("A relationship always exists between the Adversary and their Victim"). Why is it important for an analyst to actively uncover this relationship, even if it's not immediately obvious?|

_Model Answer: Uncovering this relationship reveals the adversary's intent. A financially motivated actor targeting a bank has a different relationship than a nation-state actor targeting a government agency. Understanding this "social-political" link helps prioritize threats, predict future actions, and inform defensive strategies. It's the core of "know your enemy."_

With an understanding of the model's components and principles, we can now examine its practical advantages.

## **BENEFITS OF THE DIAMOND MODEL** 

Adopting this model provides several tangible benefits for security operations and threat intelligence programs.

- **Structured Analysis**: Provides a consistent framework for breaking down complex intrusions into manageable parts.
    
- **Identifies Key Elements**: Helps to clearly identify the attacker, target, methods, and impact of an attack.
    
- **Facilitates Collaboration**: Creates a common language and framework for incident responders, analysts, and investigators.
    
- **Reveals Patterns and Trends**: Enables the correlation of multiple intrusions to identify larger campaigns and improve defenses.
    
- **Informs Countermeasures**: Helps identify potential countermeasures by targeting specific elements of an intrusion, like the adversary's infrastructure or capabilities.
    
- **Adaptable**: Can be used to analyze a wide range of intrusions, from opportunistic attacks to Advanced Persistent Threats (APTs).
    
- **Clarifies Cause and Effect**: Shows the relationships between different event elements and how they contributed to the outcome.
    

To see how these concepts work in practice, let's apply the model to a hypothetical scenario.

## **THE DIAMOND MODEL USE CASE** 

This model can be used to help organizations to understand the entire threat chain and to develop effective strategies for preventing intrusions and protecting critical assets. The following is a use case in which an organisation can utilize the diamond model.

- **Adversary**: An organization discovers that a known financially motivated criminal group is targeting them.
    
- **Capability**: The group is known to use a specific strain of ransomware, delivered via phishing emails containing malicious macros.
    
- **Infrastructure**: Analysis of the phishing emails reveals the sending mail servers and the command-and-control (C2) domains the ransomware communicates with.
    
- **Victim**: The primary targets are employees in the finance department (user personas) who have access to critical financial systems (assets).
    

By mapping these elements, the organization can take targeted actions. They can block the identified C2 domains (disrupting Infrastructure), create specific email filtering rules to catch the phishing lures (countering the Capability), and provide targeted security awareness training to the finance department (hardening the Victim).

## **CONCLUSION**

The Diamond Model provides a flexible and comprehensive method for intrusion analysis. By mapping the relationships between an Adversary, their Capabilities, the Infrastructure they leverage, and their Victim, security professionals can move beyond a simple chronological view of an attack. This relational approach enables analysts to pivot between known and unknown elements, uncover new leads, and build a more resilient defense by understanding the fundamental components of a threat.