## **INTRODUCTION**

### Lessons Learned

One of the most important parts of incident response is also the most often skipped: learning and improving. Holding a “lessons learned” meeting with all involved parties after a significant incident, and optionally periodically after lesser incidents as resources permit, can be extremely helpful in improving security measures and the incident handling process itself. This meeting gives a chance to achieve closure with respect to an incident by reviewing what occurred, what was done to intervene, and how well the intervention worked. The meeting should be held within several days of the end of the incident. Questions to be answered in the meeting include:

- What happened, and at what times?
    
- How well did the incident response team deal with the incident? Were processes followed, and were they sufficient?
    
- What information was required sooner?
    
- Were any wrong acts taken that caused harm or inhibited recovery?
    
- What could staff do differently next time if the exact incident occurred?
    
- How could information sharing with other organizations have been enhanced?
    
- Have we learned ways to avert similar incidents in the future?
    
- What precursors or indicators should be looked out for in the future to detect similar incidents?
    
- What additional tools or resources are required to help prevent or mitigate similar incidents?
    

> |   |   |
> |---|---|
> ||**Watch out for this: Avoid the Blame Game**|
> 
> A "lessons learned" meeting must be a blameless post-mortem. The goal is to identify systemic failures in processes, tools, or training, not to single out individuals. Fostering a culture of blame will discourage honest reporting and inhibit future cooperation.

Updating incident response policies and procedures is an important part of the lessons learned process. Post-mortem analysis of the way an incident was handled will often show a missing step or an inaccuracy in a procedure, providing impetus for change. Because of the changing nature of information technology and changes in personnel, the incident response team should review all related documentation and procedures for handling incidents at designated intervals.

Another significant post-incident activity is creating a follow-up report for each incident, which can be quite helpful for future use. The report provides a reference that can be used to aid in handling similar incidents.

> |   |   |
> |---|---|
> ||**Reflection Point:** Why is it important to hold a 'lessons learned' meeting shortly after an incident concludes?|

_Model Answer: Holding the meeting soon after the incident ensures that details are still fresh in the minds of the participants. This leads to a more accurate and comprehensive review of the events, decisions, and outcomes. Delaying the meeting can lead to memory fade and loss of critical details._

### Using Collected Incident Data

After an incident, the data collected is not just for closing the case; it is a valuable asset for strategic improvement. This data provides concrete evidence to justify resource allocation, identify recurring security gaps, and measure the effectiveness of the incident response team. Analyzing these metrics helps shift the organization from a reactive to a proactive security posture.

Lessons learned activities should yield a set of objective and subjective data concerning each incident. Over time, the collected incident data should be useful in several degrees. The data, particularly the total hours of involvement and the cost, may be used to justify extra funding for the incident response team. A study of incident features may indicate systemic security weaknesses and threats, as well as changes in incident trends. This data can be put back into the risk assessment process, ultimately leading to the selection and implementation of extra controls. Another good use of the data is gauging the success of the incident response team. If incident data is collected and stored appropriately, it should provide several measures of the success of the incident response team.

> |   |   |
> |---|---|
> ||**Key Point: Closing the Loop**|
> 
> The data collected is not just for historical records. The most crucial use of incident data is to feed it back into the organization's risk assessment process. This creates a continuous improvement cycle where the response to one incident directly helps prevent or mitigate the next one.

Possible metrics for incident-related data include:

**Number of Incidents Handled.**

**Time Per Incident**

- This can be measured in the following ways:
    
- The total amount of work spent working on the incident
    
- The elapsed time from the start of the incident to incident discovery, to the initial impact assessment, and to each stage of the incident handling process (e.g., containment, recovery)
    
- How long it took the incident responders to respond to the initial report of the incident
    
- How long it took to report the incident to management and, if required, appropriate external entities (e.g., US-CERT).
    

**Objective Assessment of Each Incident**

- This can be done in the following ways:
    
- Reviewing logs, forms, reports, and other incident documentation for adherence to established incident response policies and procedures
    
- Determining which precursors and indicators of the incident were recorded to determine how effectively the incident was logged and identified
    
- Determining if the incident caused damage before it was detected
    
- Determining if the incident is a repeat of a previous incident
    
- Estimating the difference between the initial impact assessment and the final impact assessment
    
- Determining which measures, if any, could have prevented the incident
    

> |   |   |
> |---|---|
> ||**Watch out for this: Vanity Metrics**|
> 
> Be cautious of "vanity metrics" like the sheer number of incidents handled. While this number can indicate a busy team, it doesn't necessarily reflect effectiveness. Focus on metrics that measure quality and efficiency, such as Mean Time to Detect (MTTD) and Mean Time to Respond (MTTR).

**Subjective Assessment of Each Incident.**

- An incident response audit should assess the following items against applicable regulations, policies, and generally accepted practices:
    
- Incident response policies, procedures, and plans
    
- Resources and Tools
    
- Structure of the team and the model
    
- Incident handler education and training
    
- Incident reports and documentation
    
- Measures of success discussed earlier in this section.
    

> |   |   |
> |---|---|
> ||**Reflection Point:** How can the 'difference between initial and final impact assessment' metric be used to improve the incident response process?|

_Model Answer: A large discrepancy between the initial and final impact assessments may indicate several issues: insufficient initial data gathering, a lack of experience in the initial responders, or a rapidly evolving incident. By analyzing this metric, an organization can identify needs for better diagnostic tools, more training for first responders on scoping incidents, or improved communication channels to get accurate information quickly._

### Evidence Retention

Once an incident is resolved, deciding what evidence to keep and for how long is a critical policy decision. Proper evidence retention is not just a technical issue; it involves legal, compliance, and cost considerations. A clear policy ensures that the organization can support legal action, meet regulatory requirements, and manage storage costs effectively.

Organizations should set a policy for how long evidence from an incident should be retained. Most organizations choose to retain all evidence for months or years after the incident.

The following factors should be put into consideration during the policy creation:

- **Prosecution**. If it is possible that the attacker will be prosecuted, evidence may need to be kept until all legal actions have been concluded.
    
- **Data Retention:** Most organizations have data retention policies that state how long certain data may be kept.
    
- **Cost**: How much it will cost to have the data retained?
    

> |   |   |
> |---|---|
> ||**Easy to Confuse: Data Retention vs. Evidence Retention**|
> 
> A general **data retention** policy governs how long an organization keeps data for business and compliance reasons (e.g., keeping financial records for seven years). An **evidence retention** policy is specific to data collected during an incident. Evidence may need to be kept for much longer than standard data, especially if legal proceedings are involved, and is subject to stricter chain of custody rules. These two policies must be aligned but are not the same.

### Incident Handling Checklist

The previous sections detailed the core components of the post-incident process. Now, let's look at how these fit into a structured checklist. A checklist ensures that critical steps are not missed during the high-pressure environment of an incident and provides a consistent framework for handling all events.

NIST defines an incident handling checklist as shown below.

Note: The checklist provides guidelines to incident handlers on the major steps that should be performed. This does not dictate the exact sequence of steps that should always be followed as this could differ depending on the type of incident being handled.

![](https://cdn.cyberranges.com/public/user/62fb6c21a85b730007330b2e/fbde2d23_pis.png)

### Recommendations

Having reviewed the post-incident process and checklist, we can distill our findings into a set of actionable recommendations. These are not just theoretical best practices but practical steps that can be implemented to mature an incident response capability.

The key recommendations presented in this section for handling incidents are outlined below.

- **Preparation**
    
    - Acquire tools and resources that may be of value during incident handling.
        
    - Prevent incidents from occurring by ensuring that networks, systems, and applications are sufficiently secure.
        
    - Require a baseline level of logging and auditing on all systems, and a higher baseline level on all critical systems.
        
    - Establish mechanisms for outside parties to report incidents.
        
    - Profile networks and systems.
        
    - Create a log retention policy.
        
    - Understand the normal behaviors of networks, systems, and applications
        
    - Maintain and use a knowledge base of information
        
    - Keep all host clocks synchronized
        
- **Detection and Analysis**
    
    - Identify precursors and indicators through alerts generated by several types of security software.
        
    - Perform event correlation
        
    - Safeguard incident data.
        
    - Start recording all information as soon as the team suspects that an incident has occurred.
        
    - Prioritize handling of the incidents based on the relevant factors
        
    - Include provisions regarding incident reporting in the organization’s incident response policy.
        
- **Containment, Eradication, and Recovery**
    
    - Establish strategies and procedures for containing incidents.
        
    - Follow established procedures for evidence gathering and handling.
        
    - Obtain system snapshots through full forensic disk images, not file system backups.
        
    - Capture volatile data from systems as evidence.
        

> |   |   |
> |---|---|
> ||**Easy to Confuse: Backups vs. Forensic Images**|
> 
> A **file system backup** is designed for recovery; it copies files and folders. A **full forensic disk image** is a bit-for-bit copy of an entire storage device, including deleted files, unallocated space, and file slack. For an investigation, a backup is insufficient because it destroys potential evidence. A forensic image preserves the entire digital crime scene.

- **Post-Incident Activity**
    
    - Hold lessons learned meetings after major incidents.