## **INTRODUCTION**

Building on your knowledge of ATT&CK tactics, techniques, and threat actors, this guide shifts the focus to defensive applications of the framework. This section covers two critical components for operationalizing ATT&CK: Data Sources and Mitigations. A thorough understanding of Data Sources is essential for identifying security log visibility, assessing data quality, and driving effective detection engineering. Likewise, navigating the Mitigations section provides a structured approach to implementing preventative security controls that map directly to specific adversary techniques. Mastering these areas allows cybersecurity professionals to transition from theoretical knowledge to the practical implementation of threat-informed defence.

In part 3 of the series on the MITRE ATT&CK Framework, we are going to be looking at how to navigate the Data Sources and Mitigation sections of the framework.

## **MITRE DATA SOURCES**

To effectively detect adversary behaviour, it is essential to first understand what data is available for collection. According to the attack.mitre.org website, Data Sources represent the various subjects of information that can be collected by sensors and logs. For blue teams, it is crucial to know what data log sources you have, what the quality is, and if it can be used to perform data analytics. This knowledge enables you to determine if you can identify certain attacker behaviours or if you need to build new detections. Navigate to this link to access MITRE data sources: https://attack.mitre.org/datasources/

![](https://cdn.cyberranges.com/public/user/61793e7a8e0b2b0007f97329/3cb9bc25_Picture28.png)

### **Navigating Data Sources and Components**

Within the MITRE ATT&CK Framework, the far left panel lists the available **Data Sources**. These represent high-level categories of information, such as 'Active Directory' or 'Network Traffic'.

![](https://cdn.cyberranges.com/public/user/61793e7a8e0b2b0007f97329/ddaad419_Picture29.png)

In the above example, expanding the **Data Source** 'Active Directory' reveals its various **Data Components**—the more specific observational events that make up the source. To understand the main Data Source, its ID, Name, and Description are displayed on the right-hand side of the page.

![](https://cdn.cyberranges.com/public/user/61793e7a8e0b2b0007f97329/e4832dce_Picture30.png)

> |   |   |
> |---|---|
> ||**Key Point: Data Sources vs. Data Components**|
> 
> Think of a **Data Source** as the general category of telemetry (e.g., 'File'). A **Data Component** is a specific, observable event within that source (e.g., 'File Creation'). Effective detection engineering requires mapping techniques not just to a general source, but to the specific components that reveal the activity.

Clicking on the main Data Source name navigates to a dedicated page that provides an overview of the source and a detailed explanation of its associated **Data Components.**

![](https://cdn.cyberranges.com/public/user/61793e7a8e0b2b0007f97329/9ba1f70c_Picture31.png)

### **Connecting Data Components to Techniques**

Each Data Component is mapped to the specific adversary techniques it can help detect. In the example above, the 'Active Directory Credential Request' component is linked to the technique 'Steal or Forge Kerberos Tickets' (T1558) and its associated sub-techniques (T1558.001, T1558.003, and T1558.004).

![](https://cdn.cyberranges.com/public/user/61793e7a8e0b2b0007f97329/82951779_Picture32.png)

Clicking on a technique ID navigates to its page, which explains the technique and lists the Tactic(s) it falls under, such as 'Credential Access'.

Further down the technique's page, the "Detection" section explicitly lists the **Data Source** and **Data Component** required to identify this behavior, closing the loop between the adversary action and the telemetry needed to see it.

![](https://cdn.cyberranges.com/public/user/61793e7a8e0b2b0007f97329/3c93bc33_Picture33.png)

> |   |   |
> |---|---|
> ||**Watch out for this: Data Source Availability vs. Quality**|
> 
> Simply having a data source enabled (e.g., Windows Event Logs) does not guarantee visibility. The specific data components required for detection often depend on advanced logging configurations or audit policies that may not be enabled by default. Always verify not just the presence of a log source, but also its quality and completeness for the techniques you are trying to detect.

> |   |   |
> |---|---|
> ||**Reflection Point:** How would you use the Data Sources mapping to identify potential visibility gaps in your own environment?|

_Model Answer: I would start by inventorying our primary log sources (e.g., EDR, firewall, Active Directory logs). Then, using the ATT&CK website, I would compare the data components provided by these sources against the data components required to detect techniques used by threat actors relevant to our industry. This would create a gap analysis, highlighting techniques we are currently blind to and informing where to prioritize logging improvements._

## **MITRE MITIGATIONS**

Understanding which data sources are required for detection is the first step; the next is to implement preventative measures. According to attack.mitre.org, Mitigations represent security concepts and classes of technologies that can be used to prevent a technique or sub-technique from being successfully executed.

On the main Mitigations page of the framework, the available mitigations are listed on the far left-hand side. It is important to note which matrix you are viewing, as mitigations are specific to platforms like Enterprise or Mobile.

![](https://cdn.cyberranges.com/public/user/61793e7a8e0b2b0007f97329/c95925ba_Picture34.png)

For this example, selecting the 'Execution Prevention' mitigation takes you to a specific page describing it and providing its ID code. The framework defines this mitigation as the ability to "Block execution of code on a system through application control, and/or script blocking."

![](https://cdn.cyberranges.com/public/user/61793e7a8e0b2b0007f97329/d9e9ab64_Picture35.png)

Under the description, the "Techniques Addressed by Mitigation" section lists each technique that this control can prevent. The table includes the technique ID (e.g., T1548, Abuse Elevation Control Mechanism), its name, and a description of how the mitigation applies.

![](https://cdn.cyberranges.com/public/user/61793e7a8e0b2b0007f97329/89944d29_Picture36.png)

To the far right of each technique, the **ATT&CK Navigator icon** can be used to launch a pre-configured Navigator layer. This layer visually highlights all techniques that are mitigated by Execution Prevention, offering a strategic overview. Hovering the mouse over a highlighted technique will display the mitigation description, making the Navigator a helpful tool for visualizing defensive coverage.

![](https://cdn.cyberranges.com/public/user/61793e7a8e0b2b0007f97329/623749d5_Picture37.png)

> |   |   |
> |---|---|
> ||**Reflection Point:** Considering a specific threat actor you are concerned about, how might the Mitigations page and the ATT&CK Navigator help you prioritize which security controls to implement or strengthen?|

_Model Answer: I would use the Navigator to create a layer showing all techniques used by that specific threat actor. Then, I would consult the Mitigations page for a control like 'User Account Control' and see how many of the actor's techniques it addresses. A mitigation that covers a high percentage of that actor's TTPs would become a higher priority for implementation or audit than one that covers very few._

## **CONCLUSION**

In this section, you have learned how to navigate two key defensive components of the MITRE ATT&CK Framework. By exploring Data Sources, you can systematically assess your organization's visibility into adversary behaviors and identify gaps in telemetry. By leveraging the Mitigations section, you can map existing security controls to specific techniques and prioritize the implementation of new preventative measures. Together, these skills enable a more structured and effective approach to building a proactive, threat-informed defense.

## **REFERENCES**

- https://attack.mitre.org/
    
- https://attack.mitre.org/resources/faq/
    
- https://attack.mitre.org/datasources/
    
- https://attack.mitre.org/mitigations/enterprise/