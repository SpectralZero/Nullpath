## **INTRODUCTION**

Prioritizing defensive resources against numerous potential threats is a primary challenge in cybersecurity. The CARVER framework addresses this by providing a structured, quantifiable methodology for target assessment and vulnerability analysis. Originally a military tool for evaluating target vulnerability, it has been widely adopted by security organizations to systematically score and rank assets. This guide explains how to apply the CARVER framework and the CARVER Matrix to make informed, data-driven decisions on where to focus protection efforts.

To apply the framework, one must first understand its core components. The acronym CARVER stands for seven criteria that are used to build a comprehensive picture of a target's vulnerability to attack.

### The Seven Criteria of CARVER

1. **Criticality**: This refers to the importance or value of the target to the attacker or defender. This includes the target's strategic, economic, or political significance. The level of criticality will impact the priority given to the target for attack or defense.
    
2. **Accessibility**: This refers to the ease or difficulty of physically accessing the target. This includes the target's location, security measures, and accessibility routes. The level of accessibility will determine the feasibility of an attack or the difficulty of defending the target.
    
3. **Recuperability**: This refers to the target's ability to recover from an attack. This includes the availability of backup systems, redundancy, and the time it would take to restore normal operations. The level of recuperability will determine the impact of an attack and the likelihood of the target being attacked again in the future.
    
4. **Vulnerability**: This refers to the target's weaknesses that can be exploited by an attacker. This includes security flaws, technical weaknesses, and the absence of security measures. The level of vulnerability will determine the ease of an attack and the likelihood of success.
    
5. **Effect**: This refers to the impact of an attack on the target. This includes the damage to the target, the consequences of the attack, and the impact on the surrounding area. The level of effect will determine the severity of the attack and the importance of the target.
    
6. **Recognizability**: This refers to the ease with which the target can be identified by an attacker. This includes the target's distinctive features, its location, and the availability of information about the target. The level of recognizability will determine the likelihood of the target being selected for attack.
    
7. **Signature**: This refers to the unique characteristics of an attack that can be used to identify the attacker. This includes the method of attack, the type of weapon used, and any distinctive characteristics of the attacker's behavior. The level of signature will determine the ability of the defender to identify the attacker and respond appropriately.
    

> |   |   |
> |---|---|
> ||**Easy to Confuse: CARVER vs. Risk Assessment**|
> 
> The CARVER framework is a target and vulnerability assessment tool, not a full risk assessment framework. CARVER focuses on the characteristics of the *asset* itself to prioritize it for defense. A comprehensive risk assessment would also include detailed analysis of threat actors, their capabilities, and the likelihood of specific attack scenarios, which are outside the scope of a standard CARVER analysis.

> |   |   |
> |---|---|
> ||**Reflection Point:** How might the weighting of the CARVER criteria change when assessing a physical asset (like a data center) versus a purely digital asset (like a cloud database)?|

_Model Answer: For a physical data center, 'Accessibility' might be weighted more heavily due to the importance of physical security controls. For a cloud database, 'Vulnerability' related to software flaws and misconfigurations would likely be more critical, while physical access is handled by the cloud provider and may be less of a direct concern._

When combined, these criteria provide a powerful analytical lens with several key advantages for a security organization.

### Advantages of using the CARVER framework for target assessment

1. **Structured approach**: The CARVER framework provides a structured and systematic approach to target assessment, helping organizations to evaluate the vulnerability of their assets and prioritize their protection efforts.
    
2. **Holistic view**: The CARVER framework takes into account a wide range of factors, including criticality, accessibility, recuperability, vulnerability, effect, recognizability, and signature, providing a holistic view of the vulnerability of potential targets.
    
3. **Prioritization:** The CARVER framework helps organizations prioritize their protection efforts by evaluating the vulnerability of potential targets and focusing their resources on the most critical assets.
    
4. **Improved decision-making**: By providing a structured approach to target assessment, the CARVER framework can help organizations to make more informed decisions about how to allocate their resources and reduce their risk of attack.
    

Understanding these benefits is key, but the true value of the framework is realized when it is formally integrated into an organization's security posture.

### Implementation of the CARVER framework in a risk management process

The CARVER framework can be integrated into a comprehensive risk management process as follows:

1. Prioritizing targets: The seven criteria of the CARVER framework can be used to evaluate the vulnerability of potential targets and prioritize them based on their criticality, accessibility, recuperability, vulnerability, effect, recognizability, and signature. This can help organizations to focus their resources on the targets that pose the greatest risk and require the most immediate attention.
    
2. Allocating resources: The results of the CARVER assessment can be used to inform the allocation of resources, including personnel, equipment, and funding, to the most critical targets. This can help organizations to ensure that they have the resources they need to effectively protect their assets and reduce their risk of attack.
    
3. Tracking progress: Regular assessments using the CARVER framework can help organizations track progress in reducing their vulnerability and improving their security posture. This can be done by comparing the results of successive assessments and identifying areas where additional resources are needed or where improvements have been made.
    

Incorporating the CARVER framework into a risk management process can provide organizations with a structured and systematic approach to assessing their vulnerabilities and allocating resources to address the most critical risks. This can help organizations to effectively protect their assets, reduce their risk of attack, and ensure the continued success of their operations.

Once the framework is integrated into a risk management process, a common method for visualizing and comparing these assessments is through the CARVER Matrix.

## **THE CARVER MATRIX**

The CARVER Matrix is a tool used to prioritize targets for assessment and protection based on the criticality, accessibility, recuperability, vulnerability, effect, and recognizability (CARVER) of each target. The matrix is typically used to graphically represent the results of a target assessment and is created by plotting the score for each of the CARVER factors on a scale of low to high.

The CARVER Matrix provides a visual representation of the relative importance of each target and can be used to prioritize resources and develop protective measures. For example, high-criticality targets with high accessibility, vulnerability, and effect scores would be prioritized for immediate attention, while low-criticality targets with low scores in these categories would receive less attention.

> |   |   |
> |---|---|
> ||**Key Point: CARVER is a Decision-Support Tool**|
> 
> It is important to note that the CARVER Matrix is a subjective tool, and the results of a target assessment may vary depending on the individuals or organizations involved. The scores represent a consensus-driven judgment, not an absolute calculation. As such, the CARVER Matrix should be used as a guide to focus discussion and prioritize resources, rather than as a definitive determination of risk.

To illustrate, consider a use case where an organization is using the CARVER Matrix to prioritize three internal assets for assessment: a CEO workstation, a mail server, and an SQL server.

Here's a table that shows the scores for the CEO workstation, the mail server, and the SQL server, using the CARVER Matrix:

|   |   |   |   |   |   |   |   |
|---|---|---|---|---|---|---|---|
|**Target**|**Criticality**|**Accessibility**|**Recuperability**|**Vulnerability**|**Effect**|**Recognizability**|**Total Score**|
|CEO Workstation|5|4|3|4|5|5|26|
|Mail Server|4|3|4|4|4|3|22|
|SQL Server|5|3|5|4|5|4|26|

In this example, the CEO workstation and the SQL server both have a total score of 26, which is the highest score among the three targets. This indicates that these two targets should be considered a high priority for protection. The mail server, on the other hand, has a total score of 22, which is lower than the other two targets. This suggests that the mail server may be a lower priority for protection, although it still needs to be secured and monitored.

> |   |   |
> |---|---|
> ||**Reflection Point:** The CEO Workstation and SQL Server have the same total score. If you could only allocate resources to protect one of them immediately, what other factors or individual CARVER scores would you look at to break the tie, and why?|

_Model Answer: To break the tie, one could examine the individual scores. The SQL server has a higher 'Recuperability' score (5 vs. 3), suggesting it's easier to restore. The CEO workstation, however, has a lower 'Recuperability' and higher 'Accessibility' and 'Recognizability'. This combination might make it the more immediate priority, as it is easier to target, harder to recover, and more likely to be attacked. The final decision would depend on the organization's specific risk appetite._

### CEO workstation:

- Criticality: 5 (High) - The CEO's workstation is likely to contain sensitive information and play a critical role in the organization's decision-making processes.
    
- Accessibility: 4 (Moderate) - The CEO's workstation is likely to be protected by physical security measures and network access controls, but may still be vulnerable to certain types of attacks.
    
- Recuperability: 3 (Low) - In the event of a breach, it may be difficult to recover data or restore the normal operation of the workstation.
    
- Vulnerability: 4 (Moderate) - The workstation may be vulnerable to attacks via email or other means, but is likely to be protected by antivirus and intrusion detection software.
    
- Effect: 5 (High) - A breach of the CEO's workstation could have a significant impact on the organization, including data loss and loss of productivity.
    
- Recognizability: 5 (High) - The CEO's workstation is likely to be a well-known and easily recognizable target for attackers.
    

### Mail server:

- Criticality: 4 (Moderate) - The mail server is likely to contain sensitive information and play an important role in the organization's communication and collaboration processes.
    
- Accessibility: 3 (Low) - The mail server is likely to be protected by network access controls, but may still be vulnerable to certain types of attacks.
    
- Recuperability: 4 (Moderate) - In the event of a breach, it may be possible to recover data or restore the normal operation of the mail server.
    
- Vulnerability: 4 (Moderate) - The mail server may be vulnerable to attacks via email or other means, but is likely to be protected by antivirus and intrusion detection software.
    
- Effect: 4 (Moderate) - A breach of the mail server could have an impact on the organization's communication and collaboration processes, as well as result in data loss.
    
- Recognizability: 3 (Low) - The mail server may not be well-known or easily recognizable to attackers.
    

### SQL server:

- Criticality: 5 (High) - The SQL server is likely to contain critical data and support critical business processes.
    
- Accessibility: 3 (Low) - The SQL server is likely to be protected by network access controls, but may still be vulnerable to certain types of attacks.
    
- Recuperability: 5 (High) - In the event of a breach, it may be possible to recover data or restore the normal operation of the SQL server with minimal impact on the organization.
    
- Vulnerability: 4 (Moderate) - The SQL server may be vulnerable to attacks via network or other means, but is likely to be protected by firewalls and intrusion detection software.
    
- Effect: 5 (High) - A breach of the SQL server could have a significant impact on the organization, including data loss and disruption of critical business processes.
    
- Recognizability: 4 (Moderate) - The SQL server is likely to be known to attackers, but may not be easily recognizable as a high-value target.
    

While the framework provides the structure, its effectiveness is ultimately determined by the quality of its implementation.

### BEST PRACTICE FOR USING CARVER FRAMEWORK

Here are some recommendations and best practices for using the CARVER framework in target assessment and vulnerability analysis:

1. Thorough preparation: Ensure that you have a thorough understanding of the CARVER framework and its components and that you have the resources and personnel necessary to implement it effectively.
    
2. Involve stakeholders: Involve key stakeholders in the target assessment process, including representatives from different departments and units, to ensure that all relevant perspectives are considered.
    

> |   |   |
> |---|---|
> ||**Watch out for this: Inconsistent Scoring**|
> 
> A common pitfall is having different teams or individuals score targets without a clearly defined and agreed-upon rubric. Before starting the assessment, define what each numerical value (e.g., 1 through 5) means for each CARVER category. For example, for 'Recuperability,' define the time to recovery for each score: 1 = >1 week, 2 = 3-7 days, etc. This ensures that scores are consistent, comparable, and defensible across the organization.

- Use multiple sources of information: Use a variety of sources of information to support your target assessment, including open-source intelligence, data from sensors and monitoring systems, and information from subject matter experts.
    
- Assign responsibility: Assign responsibility for the implementation of the CARVER framework to a dedicated team of professionals with the necessary skills and expertise to carry out the assessment effectively.
    
- Continuously monitor and evaluate: Continuously monitor and evaluate the effectiveness of the CARVER framework, and make modifications as necessary to ensure that it continues to meet your needs and to improve its accuracy.
    
- Keep records: Keep detailed records of your target assessments and any modifications made to the framework, as these may be useful for future assessments and to evaluate the effectiveness of the framework over time.
    
- Incorporate other risk management tools: Use the CARVER framework in conjunction with other risk management tools and techniques, such as scenario planning and risk mitigation strategies, to develop a comprehensive approach to reducing your risk of attack.
    

> |   |   |
> |---|---|
> ||**Reflection Point:** What do you anticipate would be the biggest challenge in implementing the CARVER framework in your organization (or a hypothetical one)? How would you address it?|

_Model Answer: The biggest challenge is often achieving stakeholder buy-in and consensus on scoring, especially for the 'Criticality' criterion, as different departments may have conflicting views on what is most important. To address this, I would hold a kickoff workshop with key stakeholders from IT, security, and business units to collaboratively define the scoring rubric and agree on the scope of the assessment before any scoring begins._

By following these best practices, organizations can ensure that they are using the CARVER framework effectively and that they are making informed decisions about how to prioritize their protection efforts and allocate their resources to address the most critical risks.

## **CONCLUSION**

The CARVER framework provides a proven, systematic method for transforming the complex task of target assessment into a manageable and objective process. By understanding its seven core criteria, applying them through tools like the CARVER Matrix, and adhering to implementation best practices, security professionals can effectively prioritize defensive resources. This allows for a more focused and defensible security strategy, ensuring that the most critical assets receive the attention they require.