This guide provides a practical walkthrough for analyzing large-scale network traffic using Arkime. In cybersecurity operations, analysts often face the challenge of sifting through massive volumes of packet captures (PCAPs) to find evidence of malicious activity. Arkime is an open-source tool designed to solve this problem by indexing large PCAP files into Elasticsearch, providing a user-friendly web interface for rapid searching, filtering, and analysis. This lab will guide you through using Arkime's core features, including the session viewer, SPI view, the powerful Hunt function for deep packet inspection, and integration with CyberChef for on-the-fly data decoding. Mastering these tools will enable you to conduct more efficient network forensics and threat hunting.

## **LAB ACCESS GUIDELINES**

To support the completion of this scenario, you are provided with a Kali VM that can be used for receiving reverse connections.

Browser-based access is provided via the web service for GUI.

|   |   |   |   |
|---|---|---|---|
|**VM**|**IP**|**Username**|**Password**|
|Arkime|Server Page|admin|password|

For VPN access steps see the Rules section.

## **ARKIME COMPONENTS**

Understanding Arkime's architecture is key to using it effectively. Knowing how the components work together—capturing data, indexing it, and providing a user interface—clarifies how your search queries are processed and why certain features exist. The system is comprised of 3 main components:

- **Capture** - A threaded C application that monitors network traffic, writes PCAP formatted files to disk, parses the captured packets, and sends metadata (SPI data) to elasticsearch.
    
- **Viewer** - A node.js application that runs per capture machine. It handles the web interface and transfer of PCAP files.
    
- **Elasticsearch** - The search database technology powering Arkime.
    

Arkime has been installed in this scenario. Under Servers, click on Arkime webproxy to access the Arkime web interface. When prompted for username and password enter the following credentials :

Username: admin

Password: password.

This web interface has 4 views of captured packets. These views include Session page, SPIView page, SPIGraph page and Connections Page. We are going to discuss more about these four views In the next section.

**NOTE:** Change your timetstamp from 21/12/2021 to 22/12/2021.

## **SESSIONS PAGE**

This is the primary view page that contains a list of sessions. The Sessions page displays a list of indexed sessions for the selected time period and search expression. It includes a timeline graph

and map of the session results. The screenshot below shows the Sessions Interface.

![](https://cdn.cyberranges.com/public/user/61b34dee16e4af00075e1c78/1d442266_Selection_182.png)

The **Sessions** view has several controls that can be used to filter the sessions displayed from all sessions to specific sessions of interest. We are going to discuss about this controls in the next section.

### **SEARCH BAR**

The **search bar** is indicated by a magnifying glass icon. This control allows you to define filters on session/log metadata. This is where search filters are entered. For example if you wish to filter for events related to this

IP 192.168.125.13, enter `ip == 192.168.125.13` query on the search bar as shown in the screenshot below.

![](https://cdn.cyberranges.com/public/user/61b34dee16e4af00075e1c78/8f34523d_Selection_250.png)

### **TIME BOUNDING CONTROLS**

The **Time**, **Start**, **End**, **Bounding**, **Interval** fields, and the **date histogram** can be used to visually zoom and set time range per users wish. The **Time**, **Start**, **End**, **Bounding**, and **Interval** fields, and the **date histogram** are highlighted in the screenshot below.

![](https://cdn.cyberranges.com/public/user/61b34dee16e4af00075e1c78/b77fbca6_Selection_2523.png)

### **SEARCH BUTTON**

The **Search** button helps to re-run the sessions query with the filters currently specified. The Search button is highlighted in the screenshot below.

![](https://cdn.cyberranges.com/public/user/61b34dee16e4af00075e1c78/3292fc4c_Selection_2524.png)

### **VIEW BUTTON**

The view button is indicated by the eyeball icon. Views allow overlaying additional previously-specified filters onto the current sessions filters. The view button is highlighted in the screenshot below.

![](https://cdn.cyberranges.com/public/user/61b34dee16e4af00075e1c78/af52ddd4_Selection_2525.png)

### **MAP**

A map helps in filtering sessions by IP-based Geo-location.

![](https://cdn.cyberranges.com/public/user/61b34dee16e4af00075e1c78/49a11a34_Selection_2526.png)

You can expand this by clicking the globe icon. You can click a country on the map to apply it as search criteria.

![](https://cdn.cyberranges.com/public/user/61b34dee16e4af00075e1c78/d82fbcd7_Selection_2527.png)

You can also filter the traffic by country by clicking on the country on the map. For example we have clicked on United States hence the output will indicate traffic related to US as shown in the screenshot below.

![](https://cdn.cyberranges.com/public/user/61b34dee16e4af00075e1c78/75eea04a_Selection_2609.png)

### **SESSION DETAIL**

The Session detail allows you to get more information about any session. You can view the session's more information by clicking the "+" button on the left side of each row highlighted in the screenshot below.

![](https://cdn.cyberranges.com/public/user/61b34dee16e4af00075e1c78/af6822f5_Selection_2528.png)

![](https://cdn.cyberranges.com/public/user/61b34dee16e4af00075e1c78/5101a332_Selection_2529.png)

Each row may contain multiple sections and controls. Clicking the field names and values in the details sections allows additional filters to be specified or summary lists of unique values to be exported.

### **TOGGLE VISIBLE COLUMNS**

The **Toggle visible columns** button, indicated by a grid icon, allows toggling which columns are displayed in the sessions table.

![](https://cdn.cyberranges.com/public/user/61b34dee16e4af00075e1c78/ee6fa09c_Selection_2532.png)

### **SAVE OR LOAD CUSTOM COLUMN CONFIGURATION**

The **Save or load custom column configuration** button, indicated by a columns icon, allows saving the current displayed columns or loading previously-saved configurations. This is useful for customizing

which columns are displayed when investigating different types of traffic. Column headers can also be clicked to sort the results in the table, and column widths may be adjusted by dragging the separators between column headers.

![](https://cdn.cyberranges.com/public/user/61b34dee16e4af00075e1c78/c5c060b8_Selection_2533.png)

> |   |   |
> |---|---|
> ||**Reflection Point:** Having explored the various controls on the Sessions page, how would you construct a search query to find all HTTP traffic from a specific country, for example, the United States, that is _not_ going to a standard web port (80 or 443)?|

_Model Answer: I would first use the map to click on the United States, which adds `country == US` to the search bar. Then, I would manually append `&& protocols == http && port.dst != 80 && port.dst != 443` to combine the conditions._

While the Sessions page is ideal for examining individual network flows, the SPIView page provides a high-level, aggregate view of your data. Let's explore how to use it to identify patterns and anomalies.

## **SPIVIEW PAGE**

SPIView is an acronym for Session Profile Information View. This page allows the user to see all the unique values for each field that Arkime understands as shown in the screenshot below. It lists categories for general session metrics for protocol, source and destination IP addresses, sort and destination ports, as well as for all of various types of network understood by Arkime.

![](https://cdn.cyberranges.com/public/user/61b34dee16e4af00075e1c78/0ac8985b_Selection_2608.png)

These categories can be expanded and the top unique values displayed, along with each value's cardinality, for the fields of interest they contain as shown below. Click the the plus **➕** icon to the right of a category to expand it.

The values for specific fields are displayed by clicking the field description in the field list underneath the category name.

![](https://cdn.cyberranges.com/public/user/61b34dee16e4af00075e1c78/08de84ef_Selection_2540.png)

We are going to discuss several controls that can be used to during investigation under SPIView.

### **SEARCH**

Search is used to filter out a specific field name from a list of field names. This can be dome by typing part of the field name in the Search to display in this category.

For example, filtering for Src IP field, you will enter "Src IP" on the Search for field as my text input as shown below.

![](https://cdn.cyberranges.com/public/user/61b34dee16e4af00075e1c78/fa33945c_Selection_2536.png)

### **THE LOAD ALL AND UNLOAD ALL BUTTONS**

This buttons can be used to toggle display of all of the fields belonging to that category. Once displayed, a field's name or one of its values may be clicked to provide further actions for filtering or displaying that field or its values.

![](https://cdn.cyberranges.com/public/user/61b34dee16e4af00075e1c78/c0ff7975_Selection_2537.png)

### **OPEN [FIELDNAME] SPI GRAPH OPTION**

SPIView has an Open [Field Name] SPI Graph Option which gives you an opportunity to open an SPIGraph using field names. To open, click on a field's name, for a example let's click on **Src IP** field name, then **Open Src IP SPI Graph** option as shown below.

![](https://cdn.cyberranges.com/public/user/61b34dee16e4af00075e1c78/1a854d86_Selection_2538.png)

This will open a new tab with the SPI Graph populated with the Src IP field's top values as shown in the screenshot below.

![](https://cdn.cyberranges.com/public/user/61b34dee16e4af00075e1c78/e8ed3ee6_Selection_2539.png)

After identifying key data points in the SPIView, the Connections page helps visualize the relationships between them. This is particularly useful for mapping out communication flows.

## **CONNECTIONS PAGE**

Network data is about relationships. The Connections page transforms rows of text-based session data into an intuitive graph, making it easier to spot communication patterns, identify central hubs of activity (like a C2 server), or discover hosts that are communicating with a known malicious entity. This page allows you to see the relationship between different IPs, even on an internal network level. For example, you can use this to see which hosts are making the same type of connection to a known malicious host as shown in the screenshot below.

![](https://cdn.cyberranges.com/public/user/61b34dee16e4af00075e1c78/5ebc2508_Selection_206.png)

Controls are available for specifying the query size , which fields to use as the source and destination for node values, a minimum connections threshold, and the method for determining the "weight" of the link between two nodes.

Clicking on a node or the link between two nodes can be used to modify query filters, and the nodes themselves may be repositioned by dragging and dropping them.

A node's color indicates whether it communicated as a source, a destination, or both. The black indicates source, green indicates destination and blue indicates both source and destination as shown in the screenshot below.

![](https://cdn.cyberranges.com/public/user/61b34dee16e4af00075e1c78/a05aab6c_Selection_2541.png)

In the following section we are going to discuss some of the Connections View controls.

##### **NODE INFO**

Hover over a node or a link to view more information or hide it as shown below.

![](https://cdn.cyberranges.com/public/user/61b34dee16e4af00075e1c78/03c1603c_Selection_2543.png)

##### **CHANGE SOURCE/DESTINATION NODES**

By default source and destination fields are Src IP and Dst IP. The Connections view is able to use any combination of any of the fields populated by Arkime. You can make a selection from the Src and Dst

drop downs to visualize your data based on different captured field relationships. For example in the in screenshot below, we have changed the Source to be the Source IP and Destination to be destination Country.

![](https://cdn.cyberranges.com/public/user/61b34dee16e4af00075e1c78/070aeada_Selection_2546.png)

##### **SAVE PNG**

This control helps to save/export the graph as a png or image. Clicking on the highlighted icon will pop up a window requesting to save a .png file.

![](https://cdn.cyberranges.com/public/user/61b34dee16e4af00075e1c78/09ca707c_Selection_2542.png)

Now that we have reviewed the primary interface components, let's apply this knowledge to a practical investigation workflow, starting with the most common task: filtering traffic.

## **HOW TO INVESTIGATE WITH ARKIME**

A typical packet capture can contain millions of sessions. Effective investigation is impossible without the ability to filter out irrelevant noise and focus only on the traffic that matters. Mastering Arkime's filtering capabilities is the most critical skill for efficient network analysis. Arkime has built-in functionality in the viewer to help you filter over different types of network traffic, and to filter by specific properties. For example, you can filter network traffic by type `“http”` and then filter by `“URL”` and many more. Arkime also gives you an option of decoding packets using Cyberchef and also create hunt jobs which allows an analyst to search within the packets themselves. In the next section we are going to discuss how to use Arkime to achieve the stated above. All of this filters will take place at the Sessions View page.

### **SETTING TIME DURATION**

By default Arkime displays the last one hour. This can be adjusted by clicking on the **🕘 icon** field shown below. This field has more default time settings such as Last hour, Last 6 hours, Last 12 hours, Last 24 hours, Last 48 hours, Last 72 hours and many more. For this section we will select the Last 1 hour as shown below.

![](https://cdn.cyberranges.com/public/user/61b34dee16e4af00075e1c78/e97756f0_Selection_212.png)

You can also customize time by clicking on `Start` field to set date and time for the starting time then, click on `End` field to set the ending time as highlighted below.

![](https://cdn.cyberranges.com/public/user/61b34dee16e4af00075e1c78/df840e7a_Selection_213.png)

![](https://cdn.cyberranges.com/public/user/61b34dee16e4af00075e1c78/f8a172cf_Selection_215.png)

Once done, click button to query the the traffic based on the time range set as shown below.

![](https://cdn.cyberranges.com/public/user/61b34dee16e4af00075e1c78/b0e8d7b7_Selection_219.png)

## **USING ARKIME FILTERS**

**Arkime has several filters that can be helpful in searching for specific traffic. In the next section we are going to discuss about those filters.**

> |   |   |
> |---|---|
> ||**Key Point: Query Syntax**|
> 
> For all filters, the `==` and `=` operators are interchangeable. Additionally, spaces around the operator are optional; `protocols == http` and `protocols==http` will produce the same result.

### **Core Traffic Identifiers**

#### **Filtering by Protocol**

On the search bar, enter `protocols == (protocol name)` or `protocols = (protocol name).`

For example for http protocol , on the search bar, enter `protocols == http`. The session will display all packets related to http protocol as shown in the screenshot below.

![](https://cdn.cyberranges.com/public/user/61b34dee16e4af00075e1c78/10d18e17_Selection_218.png)

You can also filter out or exclude a specific protocol by using ! symbol as shown below.

On the search bar, enter `protocols != (protocol name)` .

For example for http protocol , on the search bar, enter `protocols != http`. The session will display all packets except packets related to http protocol as shown in the screenshot below.

![](https://cdn.cyberranges.com/public/user/61b34dee16e4af00075e1c78/1aea6d61_Selection_2560.png)

#### **Filtering by IP Address**

> |   |   |
> |---|---|
> ||**Easy to Confuse: `ip` vs. `ip.src` and `ip.dst`**|
> 
> Using the general `ip` field (`ip == 10.2.0.5`) will find sessions where the IP is **either** the source or the destination. Using the more specific `ip.src` or `ip.dst` fields will only match sessions where the IP is in the source or destination field, respectively. Use the specific fields for more precise queries.

**General IP Search**

This query is helpful when you are filtering for an IP without knowing whether it is a source or a destination. On the search bar, enter `ip == (IP Address)`.

For example `ip == 10.2.0.5`. The session will display all packets related to 10.2.0.5 as shown in the screenshot below.

![](https://cdn.cyberranges.com/public/user/61b34dee16e4af00075e1c78/50659758_Selection_2584.png)

**Source IP**

On the search bar, enter `ip.src == (IP Address)`.

For example `ip.src == 10.2.0.5`. The session will display all packets originating from 10.2.0.5 as shown in the screenshot below.

![](https://cdn.cyberranges.com/public/user/61b34dee16e4af00075e1c78/f832d074_Selection_2566.png)

**Destination IP**

On the search bar enter `ip.dst ==(IP Address)`.

For example `ip.dst == 192.168.125.13`. The session will display all packets going to 192.168.125.13 as shown in the screenshot below.

![](https://cdn.cyberranges.com/public/user/61b34dee16e4af00075e1c78/a24d17ec_Selection_2583.png)

#### **Filtering by Port Number**

Similar to IP addresses, you can search for a port generally (`port == 8005`) or specifically as a source (`port.src == 8005`) or destination (`port.dst == 8005`).

**General Port Search**

This filtering query is helpful when you are filtering a port without knowing whether it is a source or destination. To filter out, on the search bar, enter `port == (port number)`.

For example `port == 8005`. The session will display all packets related to 8005 as shown in the screenshot below.

![](https://cdn.cyberranges.com/public/user/61b34dee16e4af00075e1c78/316ab935_Selection_2569.png)

**Source Port**

On the search bar, enter `port.src == (port number)`. This will display all packets that contain a specified source port number.

For example `port.src == 0` as shown in the screenshot below.

![](https://cdn.cyberranges.com/public/user/61b34dee16e4af00075e1c78/0d0e7128_Selection_2571.png)

**Destination Port**

On the search bar, enter `port.dst == (port number)`. This will display all packets that contain a specified destination port number.

Example `port.dst == 8005` as shown in the screenshot below below.

![](https://cdn.cyberranges.com/public/user/61b34dee16e4af00075e1c78/8ee5e0b2_Selection_2572.png)

### **Application-Layer Filtering (HTTP)**

#### **Filtering by User Agent**

On the search bar, enter `http.user-agent == (User Agent Name)`

For example, searching for `Mozilla/5.0 (X11; Ubuntu; Linux x86_64; rv:95.0) Gecko/20100101 Firefox/95.0` on the search bar, enter `http.user-agent == "Mozilla/5.0 (X11; Ubuntu; Linux x86_64; rv:95.0) Gecko/20100101 Firefox/95.0"`. The session will display all packets related to the said user agent as shown in the screenshot below.

![](https://cdn.cyberranges.com/public/user/61b34dee16e4af00075e1c78/583c390f_Selection_216.png)

#### **Filtering by URI**

On the search bar, enter `http.uri == (URI Name)`.

For example for `bcsl6zsvwnwfe6kd8lbpweyavq.web.proxy.cyberranges.net/api/eshealth` URI , on the search bar, enter `http.uri == bcsl6zsvwnwfe6kd8lbpweyavq.web.proxy.cyberranges.net/api/eshealth`. The session will display all packets related to http protocol as shown in the screenshot below.

![](https://cdn.cyberranges.com/public/user/61b34dee16e4af00075e1c78/bd3378f3_Selection_217.png)

### **Advanced Filtering**

#### **Combining Queries with Operators**

> |   |   |
> |---|---|
> ||**Watch out for this: Logical Operators**|
> 
> Incorrectly using the `||` (OR) operator instead of `&&` (AND) can dramatically broaden your search results, making it difficult to isolate specific sessions. Double-check your logic to ensure you are narrowing (AND), not expanding (OR), your search when needed.

Arkime gives us an option of filtering packets using multiple queries by using and (`&&`) and or (`||`).

For example if you wish to filter for events originating from `10.2.0.5` whose destination address is `192.168.125.13`and the port number should not be 0. We will use this query `ip.src == 10.2.0.5 && ip.dst == 192.168.125.13 && port != 0`.

We will get the results as shown in the screenshot below.

![](https://cdn.cyberranges.com/public/user/61b34dee16e4af00075e1c78/d113bac1_Selection_2573.png)

The next example we are going to use the or (`||`) to filter for events. This will match either of the specified filter. For example filtering for port number 80 or IP address 192.168.125.1, we will enter `port == 80 || ip == 192.168.125.1` as our query. We will get the results as shown in the screenshot below.

![](https://cdn.cyberranges.com/public/user/61b34dee16e4af00075e1c78/523df6da_Selection_2575.png)

> |   |   |
> |---|---|
> ||**Reflection Point:** You have learned to filter traffic using multiple specific criteria. Why is using a combination of `ip.src`, `ip.dst`, and `port.dst` with the `&&` operator generally more effective for isolating a specific suspicious session than using a single, broad filter like `protocols != http`?|
> 
> _Model Answer: Using a specific combination of filters (`&&`) creates a highly targeted query that narrows results down to a few relevant sessions. A broad, exclusionary filter (`!=`) often returns a massive, unmanageable amount of data, making it difficult to find the specific activity you're looking for. It's about precision over volume._

Filtering on session metadata is powerful, but sometimes you need to search for specific strings or patterns within the raw packet data itself. This is where Arkime's Hunt feature becomes essential.

## **USING HUNT**

Some indicators of compromise (IOCs) or attack artifacts don't appear in standard, indexed metadata. They might be hidden in an HTTP POST body, a DNS TXT record, or a custom protocol. The Hunt feature allows you to perform a "grep"-like search across the raw content of packets, enabling you to find threats that metadata-only searches would miss. The search string may be specified using ASCII, hex codes, or regular expressions. Once a hunt job is complete, matching sessions can be viewed in the Sessions view.

> |   |   |
> |---|---|
> ||**Easy to Confuse: Session Search vs. Packet Hunt**|
> 
> The main **Search Bar** on the Sessions page queries the indexed _metadata_ (like IPs, ports, protocols) stored in Elasticsearch. It is very fast. A **Hunt** job searches the raw packet _content_ stored in the PCAP files on disk. It is more thorough but significantly slower. Always use the main search bar first to narrow down the number of sessions before running a hunt.

To perform a hunt, users should start by narrowing down their search on the Sessions page. Then, switch to the Hunt tab where any new hunt will only search within the sessions searched for earlier.

### **CREATING A PACKET SEARCH JOB**

By default Hunt page is blank since we dont have any hunts created as shown below.

![](https://cdn.cyberranges.com/public/user/61b34dee16e4af00075e1c78/dc879e9e_Selection_2585.png)

To begin creating your hunt job, Enter the search query on the search field as shown below.

![](https://cdn.cyberranges.com/public/user/61b34dee16e4af00075e1c78/147e0a7b_Selection_2586.png)

> |   |   |
> |---|---|
> ||**Key Point: Hunt Workflow**|
> 
> A Hunt job is always based on the active search query from the Sessions page. The best practice is to first filter for a subset of traffic (e.g., `protocols == dns`) on the Sessions page, and then create a Hunt to search only within those results. This makes the hunt much faster and more efficient.

Click on the "Create a packet search job" button on the top right of the page as highlighted below.

![](https://cdn.cyberranges.com/public/user/61b34dee16e4af00075e1c78/ee5fb3aa_Selection_2587.png)

Assign the Packet search job name. I will name it "Sample" as shown below.

![](https://cdn.cyberranges.com/public/user/61b34dee16e4af00075e1c78/049e6ca2_Selection_226.png)

Assign Max number of packets to examine per session. I will assign "1000" as shown below.

![](https://cdn.cyberranges.com/public/user/61b34dee16e4af00075e1c78/6346ac3f_Selection_227.png)

> |   |   |
> |---|---|
> ||**Watch out for this: Packet Search Depth**|
> 
> Setting the 'Max number of packets to examine per session' too low may cause your hunt to miss relevant data if the search term appears later in a long session. For thorough searches, consider increasing this value, but be aware it will increase job completion time.

Enter search text. I will enter "http" as shown below.

![](https://cdn.cyberranges.com/public/user/61b34dee16e4af00075e1c78/606d1433_Selection_2589.png)

Click "Create" button highlighted below to create the Packet search job

![](https://cdn.cyberranges.com/public/user/61b34dee16e4af00075e1c78/0a56d0aa_Selection_2590.png)

Once a hunt job is submitted, it will create Packet search job as shown below.

![](https://cdn.cyberranges.com/public/user/61b34dee16e4af00075e1c78/6539015d_Selection_229.png)

The hunt job will be assigned a unique hunt ID (a long unique string of characters like 5KypSX4BlMA789MBDi9S) and its progress will be updated periodically in the **Hunt Job Queue** with the execution percent complete, the number of matches found. More details for the hunt job can be viewed by expanding its row with the plus **➕** icon on the left as shown below.

![](https://cdn.cyberranges.com/public/user/61b34dee16e4af00075e1c78/0d449bbb_Selection_2591.png)

### **VIEWING HUNT JOB**

To view more details about the Hunt job, click the + sign drop down icon on the left (highlighted highlighted on the screenshot below ) to expand its row .

This will display the status, the number of sessions found per search text, the time it was created, number of packets being examined per session, the session query, session

query time range and whether hunt is being shared or not as shown below.

![](https://cdn.cyberranges.com/public/user/61b34dee16e4af00075e1c78/a72d44f2_Selection_230.png)

We will discuss few hunt controls in the next section.

### **THE REPEAT THIS HUNT CONTROL**

This control gives the Arkime user an opportunity to create another hunt job using the time frame and search criteria of the existing hunt selected as shown below.

![](https://cdn.cyberranges.com/public/user/61b34dee16e4af00075e1c78/423db06c_Selection_2593.png)

As shown in the screenshot below, the highlighted fields has the same search criteria as the existing hunt selected.

![](https://cdn.cyberranges.com/public/user/61b34dee16e4af00075e1c78/2267cec4_Selection_2594.png)

By clicking "Create" button, another Hunt Job will be created as shown below,

![](https://cdn.cyberranges.com/public/user/61b34dee16e4af00075e1c78/da8d9875_Selection_2595.png)

### **RERUNNING THE EXISTING HUNT CONTROL**

The rerun icon gives the Arkime user an opportunity to rerun another hunt job using the time frame and search criteria of the existing hunt selected by clicking the highlighted icon in the screenshot shown below.

![](https://cdn.cyberranges.com/public/user/61b34dee16e4af00075e1c78/6fea9912_Selection_2602.png)

As shown in the screenshot below, the highlighted fields has the same search criteria as the existing hunt selected.

![](https://cdn.cyberranges.com/public/user/61b34dee16e4af00075e1c78/2267cec4_Selection_2594.png)

Note that the timestamp of the created hunt has changed from the Last hour to custom. This is because the hunt job created used the time frame of the existing hunt job selected.

By clicking "Create" button, another Hunt Job will be created as shown below.

![](https://cdn.cyberranges.com/public/user/61b34dee16e4af00075e1c78/ac8985d3_Selection_2596.png)

### **OPENING RESULTS IN A NEW SESSIONS TAB USING HUNT ID**

When clicking on a folder icon highlighted in the screenshot below,

![](https://cdn.cyberranges.com/public/user/61b34dee16e4af00075e1c78/4dd9d102_Selection_2598.png)

When a folder icon is clicked, another Sessions tab with ID hunt filter on the search bar will be opened as shown in the screenshot below.

![](https://cdn.cyberranges.com/public/user/61b34dee16e4af00075e1c78/0c632296_Selection_2597.png)

**Note:** ES takes a while to update sessions, so your results might take a minute to show up depending with the available data.

### **REMOVING THE HUNT JOB**

Click on the delete icon to delete the selected hunt job as highlighted in the screenshot below.

![](https://cdn.cyberranges.com/public/user/61b34dee16e4af00075e1c78/999f4f6c_Selection_2599.png)

For our case we are removing the hunt job with ID B49dJn4BSR381ukl7ULK. Clicking on the delete icon, the hunt job will be deleted.

![](https://cdn.cyberranges.com/public/user/61b34dee16e4af00075e1c78/a012a331_Selection_2600.png)

As shown in the screenshot below we have successfully removed the hunt job with the ID B49dJn4BSR381ukl7ULK.

![](https://cdn.cyberranges.com/public/user/61b34dee16e4af00075e1c78/918d1034_Selection_2601.png)

> |   |   |
> |---|---|
> ||**Reflection Point:** The Hunt feature searches raw packet data. Imagine you are looking for evidence of a specific malware that uses a unique User-Agent string in its HTTP communications. How would you use both the Sessions search and a Hunt job together to find all potentially infected hosts?|

_Model Answer: First, I would use the Sessions search with a query like `http.user-agent == "UniqueMalwareAgentString"` to quickly find sessions based on the indexed metadata. If that didn't work (perhaps the user-agent is slightly obfuscated), I would create a Hunt job searching for a unique, static part of the user-agent string within all HTTP traffic (`protocols == http`) to perform a deeper search across the raw packet content._

## **USING CYBERCHEF**

Attackers frequently use encoding (like Base64 or Hex) to obfuscate payloads and evade simple signature-based detection. The built-in CyberChef integration allows you to decode this data directly within the Arkime interface, dramatically speeding up the analysis of suspicious strings without needing to constantly switch between different tools. During traffic analysis we may come across some packets that are encoded or encrypted in different formats, and Arkime's integrated CyberChef helps the packet analyzer in decrypting, formatting, and decoding captured packets.

### **HOW TO USE CYBERCHEF IN ARKIME**

On the Sessions view page, Click on plus sign (+) drop down icon to expand the packet to view more information about the packet as shown below:

![](https://cdn.cyberranges.com/public/user/61b34dee16e4af00075e1c78/53eb4b7d_Selection_2603.png)

![](https://cdn.cyberranges.com/public/user/61b34dee16e4af00075e1c78/f7a28ac3_Selection_2604.png)

Scroll down to "Packet Options" tab shown below.

![](https://cdn.cyberranges.com/public/user/61b34dee16e4af00075e1c78/7e176b72_Selection_2605.png)

Click on "Packet Options" drop down to view more options.

We will get several options which includes,Show Raw Packets, Show Packet Info, Enable Uncompressing, Show Images and Files, Open src packets with CyberChef, and Open dst packets with CyberChef as shown in the screenshot below.

![](https://cdn.cyberranges.com/public/user/61b34dee16e4af00075e1c78/012890b2_Selection_2607.png)

For example, to open Cyberchef by Source packets, click "Open src packets with Cyberchef" option.

![](https://cdn.cyberranges.com/public/user/61b34dee16e4af00075e1c78/94678dc7_Selection_2606.png)

This will open a new tab for Cyberchef web app and display the decoded content if we had any encoded data.

## **ADDITIONAL ACTIONS**

### **DOWNLOADING FILES WITH ARKIME**

Network traffic is often used to transfer files, which could be anything from exfiltrated data to malware payloads. Arkime's ability to carve and download these files directly from a PCAP allows you to obtain artifacts for reverse engineering or further forensic analysis without having to manually rebuild the TCP stream.

On the Sessions view page, expand a session of your preference by clicking on plus sign (+) drop down icon to expand the session.

Then click on **Packet Options** drop down highlighted below.

![](https://cdn.cyberranges.com/public/user/61b34dee16e4af00075e1c78/4a2a9099_Selection_200.png)

Then click on **Show Files and Images** highlighted below.

![](https://cdn.cyberranges.com/public/user/61b34dee16e4af00075e1c78/ff83f86e_Selection_201.png)

This will display all files and images available as shown in the sample below.

![](https://cdn.cyberranges.com/public/user/61b34dee16e4af00075e1c78/8fe6d7da_Selection_202.png)

Click on the file or image name to download it.

### **EXPORTING PCAP FILES**

While Arkime is excellent for high-level analysis and filtering, other tools like Wireshark offer more granular, packet-by-packet inspection. Exporting a filtered PCAP from Arkime allows you to leverage the strengths of both tools: use Arkime to find the needle in the haystack, then export that needle to Wireshark for microscopic examination.

> |   |   |
> |---|---|
> ||**Key Point: Filter Before Exporting**|
> 
> The primary power of this feature is to create a small, relevant PCAP from a much larger one. Always apply search filters to narrow your results to only the sessions of interest *before* exporting the PCAP. This saves time and makes subsequent analysis in other tools much more manageable.

Arkime also gives you an option to export search results as PCAP or CSV. the **PCAP Export** feature allows you to create a new PCAP file from the matching Arkime sessions, including controls for which sessions are included and whether or not to include linked segments.

To export or download a PCAP , open session by clicking the plus + sign, this will expand the session.

![](https://cdn.cyberranges.com/public/user/61b34dee16e4af00075e1c78/152590e4_Selection_2576.png)

Under sessions, move t o Actions and click the drop down, then click **Export PCAP** button to generate the PCAP, after which you'll be presented with a browser to enter the PCAP file name download dialog to save or open the file.

![](https://cdn.cyberranges.com/public/user/61b34dee16e4af00075e1c78/8f2e990e_Selection_2577.png)

Enter the PCAP filename as highlighted in the screenshot below.

![](https://cdn.cyberranges.com/public/user/61b34dee16e4af00075e1c78/ca43f740_Selection_2578.png)

Then click on Export PCAP to download the PCAP file as highlighted below.

![](https://cdn.cyberranges.com/public/user/61b34dee16e4af00075e1c78/8768aa45_Selection_2579.png)

You can also download the PCAP file of the session by clicking on the Download PCAP option highlighted in the screenshot below.

![](https://cdn.cyberranges.com/public/user/61b34dee16e4af00075e1c78/4b13becc_Selection_2580.png)

# **CONCLUSION**

In this guide, you have learned the fundamentals of navigating the Arkime interface to analyze network traffic. We covered essential skills including filtering sessions by key identifiers like IP addresses and protocols, visualizing connections, and using the Hunt feature to search raw packet data for specific indicators. The key takeaway is that Arkime streamlines large-scale PCAP analysis, enabling you to quickly pivot from a high-level overview to granular details. These skills are directly applicable to real-world network forensics, incident response, and threat hunting, allowing for more efficient investigation of security events