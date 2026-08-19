## **INTRODUCTION**

Effective threat intelligence sharing is critical for identifying and mitigating emerging threats across networked environments. The Malware Information Sharing Platform (MISP) provides a structured environment for gathering, sharing, and correlating indicators of compromise (IoCs). In this scenario, you will configure a MISP instance to automatically download open-source intelligence (OSINT) feeds and manually create internal events to document newly identified network activity.

## **LAB ACCESS GUIDELINES**

To support completion of this scenario, you are provided with a Kali VM that can be used for receiving reverse connections.

Browser based access is provided via the web service for MISP GUI.

|   |   |   |   |
|---|---|---|---|
|**VM**|**IP**|**Username**|**Password**|
|Ubuntu|192.168.125.101|admin@admin.test|silensec@2022misp|

For VPN access steps, see the Rules section.

## **DOWNLOADING FEEDS**

To build a comprehensive threat database, MISP can automatically ingest known threat data from external sources using feeds. This saves analysts from manually entering common indicators of compromise.

Every new MISP installation includes two default OSINT feeds that can be enabled immediately.

Navigate to _Sync Actions_ and click _List Feeds_.

![](https://cdn.cyberranges.com//public/user/62d98d4d24b42e0007491d01/b9aae901_misp2.png)

You will get two OSINT feeds enabled after installing MISP.

![](https://cdn.cyberranges.com/public/user/62d98d4d24b42e0007491d01/85188915_misp2.png)

As shown above, click on _Load default feed metadata_ to get more feed.

![](https://cdn.cyberranges.com/public/user/62d98d4d24b42e0007491d01/c892fb76_misp3.png)

Select the feed by checking the boxes in order to activate them. Then click _Enable selected_ to make them active.

> |   |   |   |
> |---|---|---|
> |||**Key Point:** OSINT feeds are fundamental for establishing a baseline of known threats within your MISP instance, enabling cross-correlation with internal telemetry.|

## Watch for this

> |   |   |
> |---|---|
> ||**Watch for this:** Feed synchronisation requires outbound internet access. If your MISP instance is isolated or air-gapped, the fetch job will hang indefinitely. Ensure your environment allows outbound connections to the feed provider URIs before synchronising.|

![](https://cdn.cyberranges.com/public/user/62d98d4d24b42e0007491d01/6e37054f_misp4.png)

Click on _Fetch and store all feed data_ to pull data from the server.

![](https://cdn.cyberranges.com/public/user/62d98d4d24b42e0007491d01/bbaa8635_misp5.png)

Navigate to _Administration_ tab and click on _Jobs_ to check selected feeds pulled in background.

![](https://cdn.cyberranges.com/public/user/62d98d4d24b42e0007491d01/c6319041_misp6.png)

After running all jobs completely, click the _Home_ tab to see loaded events.

![](https://cdn.cyberranges.com/public/user/62d98d4d24b42e0007491d01/9a884a9f_misp7.png)

Click on ID to see more information about an event, i.e. event ID 1254.

![](https://cdn.cyberranges.com/public/user/62d98d4d24b42e0007491d01/80a647d7_misp8.png)

> |   |   |
> |---|---|
> ||**Reflection Point:** When viewing an Event, you can see its related events (e.g., event ID 150). Why is it operationally valuable to view correlation across seemingly isolated events rather than treating each indicator independently?|

_Model Answer: Correlation allows analysts to cluster separate sightings of indicators to attribute campaigns to specific adversaries, uncover interconnected infrastructure, and identify broader patterns that independent analysis would miss._

With external threat data successfully ingested from OSINT feeds, the next step is to learn how to manually document internal network findings.

## **CREATING EVENTS**

In MISP, an "event" serves as a container for tracking a specific threat or incident. The contextual information detailing that threat—such as IP addresses, domains, or file hashes—is added to the event as individual "attributes."

To create an event, click on _Home_ tab, on your left panel click on _Add Event_ tab. On Event Info, enter the event name and click _Submit_.

![](https://cdn.cyberranges.com/public/user/62d98d4d24b42e0007491d01/777ea252_misp9.png)

After clicking Submit, you will be taken to the following window, click on "**+**" to add the event attribute.

![](https://cdn.cyberranges.com/public/user/62d98d4d24b42e0007491d01/561a2b54_misp10.png)

> |   |   |
> |---|---|
> ||**Easy to Confuse:** Do not create a new Event for every single indicator (IP, domain, etc.). An Event should represent a single cohesive incident or threat campaign, containing dozens or hundreds of related Attributes.|

On clicking "**+**" the following window will pop up. Fill in the information appropriately.

Here we will choose Category from the drop-down as "**Network activity**", Type is "**domain**" and we will use **_google.com_** as our value. Then click _Submit_ as shown below.

![](https://cdn.cyberranges.com/public/user/62d98d4d24b42e0007491d01/2f4789f2_misp11.png)

> |   |   |   |
> |---|---|---|
> |||**Key Point:** Attributes are the core building blocks of threat intelligence in MISP. While an Event provides the context, the Attributes (IPs, domains, hashes) are what your security tools will actually ingest and block.|

We have added the event successfully and _google.com_ has 3 related events.

![](https://cdn.cyberranges.com/public/user/62d98d4d24b42e0007491d01/3a4e886f_misp15.png)

To check on the related events with google.com, click on the event ID i.e. 150.

![](https://cdn.cyberranges.com/public/user/62d98d4d24b42e0007491d01/b35181dd_misp13.png)

## **CONCLUSION**

You have successfully initiated the foundational workflows for managing threat intelligence within MISP. By enabling external OSINT feeds, you can automatically populate the platform with known threat data. By manually creating events and attributes, you can document internal findings and correlate them against that global intelligence base. These capabilities form the basis of collaborative network defence.