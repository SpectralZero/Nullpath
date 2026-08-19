## **INTRODUCTION**

Malware Information Sharing Platform & Threat Sharing lab covers the core usage of the MISP system. The MISP software can be installed on a Linux operating system (preferred on Ubuntu OS), In order to quickly start with the platform, there is a free virtual machine version available from CIRCL (Computer Incident Response Center Luxembourg). In this lab, we will be working with CIRCL MISP virtual machine. The VM is installed with all the necessary components to startup with MISP. The following topics will be practiced in the lab session:

- Overview of MISP Web Interface.
    
- Events Management.
    
- Feeds Management.
    
- Search for events.
    
- Exporting events as IDS rules.
    
- Testing exported MISP IDS rules in Suricata.
    

The LAB contains two virtual machines, and it's assumed that each belongs to a different organization. The **myorg** MISP instance is used during this lab to create and publish threat data and the **remoteorg** MISP instance is used to receive the published threat data.

To begin with, access the web interface of **myorg** instance by either clicking on the proxy or using http://192.168.125.208/ and proceed with the following section.  
  

## **LAB ACCESS GUIDELINES**

To support the completion of this scenario, you are provided with a MISP VM that can be used for receiving reverse connections.

Browser-based access is provided via the web service for GUI and ssh service for web shell.

|**VM**|**IP**|**Username**|**Password**|
|---|---|---|---|
|myorg|192.168.125.208|misp|Password1234|
|remoteorg|192.168.125.209|misp|admin|
|Web proxy|192.168.125.208/209|admin@admin.test|admin|

For VPN access steps see the Rules section.

## **OVERVIEW OF MISP WEB INTERFACE**

The web interface contains various menus to manage events and administer the system. The default page after login lists events, note that there are no events that exist in the system. You need to go through each menu to understand the web interface. You should spend at least 10-15 minutes gaining knowledge about the system.

![](https://cdn.cyberranges.com/public/user/5d8c5b85960f0302c142c21a/396ad281_ev1.png)

- The event Actions menu provides all the options to manage an event. Navigate to each link under the event actions menu. As there are no events imported or created yet there will not be much information, but you can find default taxonomies and templates under this menu.
    
- Galaxies provide the default galaxies. In order to learn about each galaxy you need to click the "Description" icon for each galaxy name.
    
- The input Filters menu allows us to manage regular expressions which can be used while importing events.
    
- The global Actions menu contains configuration settings that can be applied system-wide. The key configurations are organization and role management and event-sharing groups.
    
- The Sync Actions menu allows us to perform feed management. We can add a new feed server and/or fetch already-defined feeds.
    
- The administration menu provides links related to MISP system administration. This menu allows a user to perform MISP web user management and other critical configuration settings (whitelist/blacklist organization, task scheduler and etc..).
    

## **EVENTS MANAGEMENT**

Let's assume you are monitoring a Microsoft Exchange server (which is in HQ) using a HIDS system and it reports that there was a program installed during non-business hours. According to the Exchange admin, there was no installation scheduled during non-business hours. You start with analyzing the **exe** file and it seems to be Ransomware which can encrypt the whole system and then demand bitcoins.

The following are the indicators identified during the malicious exe analysis:

`File Name: s0sint.exe MD5SUM: f4ab5177636b0b295312094a3fc636ba File Size: 10KB`

We can now create an event in MISP so that it can be shared with other MISP instances and organizations.

Switch to Event Actions and click **Add Event** and create with the following information:

- Date: Choose today's date (you can also choose other dates)
    
- Distribution: Choose Your organization only (we can start with these options)
    
- Threat Level: High
    
- Analysis: Completed (these are completed based on your analysis stage, for now, we can choose completed)
    
- Event Info: Ransomware (a meaning full name for the event)
    
- Finally, click the Add button
    

The event was created as shown below:

![](https://cdn.cyberranges.com/public/user/5d8c5b85960f0302c142c21a/8b101028_1.png)

If you scroll down, there is a warning message (in Red Color) "Attribute warning: This event doesn't contain any attribute. It's strongly advised to populate the event with attributes (indicators, observables, or information) to provide a meaningful event". It is because we have only created an event and did not include any attributes with the event.

![](https://cdn.cyberranges.com/public/user/5d8c5b85960f0302c142c21a/2aabcf5a_ev2.png)

An attribute can be added by clicking on the + icon which is below Galaxies or from the left menu "Add Attribute" link.

![](https://cdn.cyberranges.com/public/user/5d8c5b85960f0302c142c21a/b8655da1_ev3.png)

An attribute required at least 3 inputs: category, type, and value.

Add the attribute as shown below:

![](https://cdn.cyberranges.com/public/user/5d8c5b85960f0302c142c21a/095f8bcf_2.png)

As we want this event to be exported as a NIDS rule, the option "for Intrusion Detection System" is checked. The resulting page will look like this:

![](https://cdn.cyberranges.com/public/user/5d8c5b85960f0302c142c21a/4d9447fa_3.png)

As you can see, the event/attribute does not contain a tag. Let's assign a tag to this event by clicking the + icon under the **Tags** heading.

![](https://cdn.cyberranges.com/public/user/5d8c5b85960f0302c142c21a/f1c89939_4.png)

A tag can be a part of a taxonomy or it can be created. You can assign a color for custom-created tags.

We are unable to assign a tag because none of the taxonomies were enabled and no custom tags were created. Let's create a custom tag (before that you can cancel the "Select Tag Source" windows) from the **Event Actions --> Add Tag** link.

A name has to be assigned for the tag and color (you can choose any color you wish):

![](https://cdn.cyberranges.com/public/user/5d8c5b85960f0302c142c21a/7aa9cfb1_5.png)

Now, go back to "Event Actions --> List Events" then choose event id 1:

![](https://cdn.cyberranges.com/public/user/5d8c5b85960f0302c142c21a/8d2bfa46_6.png)

A tag can be assigned to an event as well as to individual attributes.

Then add a tag (for the attribute we created before) and choose "malicious tool":

![](https://cdn.cyberranges.com/public/user/5d8c5b85960f0302c142c21a/a48c6c03_7.png)

The tag has been successfully assigned to the attribute:

![](https://cdn.cyberranges.com/public/user/5d8c5b85960f0302c142c21a/09b22ba2_8.png)

## **MISP TEMPLATES**

Templates in MISP are very useful while adding events manually. Let's consider you wanted to add 100 events, each with a different file name (but the category and type are the same for all 100 events). In this case, every time you create an event you need to choose a category and type then enter the value (name of the file). By using a template, we define the category and type then we just need to enter a file name for every event.

To start with, navigate to "Event Actions --> Add Template". Enter a name, choose a tag, enter a description then create.

Then add a new template element:

Choose attribute:

Then enter a name, and description, choose a category and type:

![](https://cdn.cyberranges.com/public/user/5d8c5b85960f0302c142c21a/ce5e5730_9.png)

It is now time to use the newly created template. You can add an attribute using a template on an existing event or on a new event. We can create a new event called "template testing" and create an event (Menu --> Event Actions --> Choose ORG NAME with id 1 --> to choose the populate using a template) as shown below:

Choose the template which was created:

Then you will be only prompted to enter the file name of the malicious executable (instead of choosing category and type).

![](https://cdn.cyberranges.com/public/user/5d8c5b85960f0302c142c21a/a47f1845_10.png)![](https://cdn.cyberranges.com/public/user/5d8c5b85960f0302c142c21a/cf89bb83_11.png)

Click Finalise

![](https://cdn.cyberranges.com/public/user/5d8c5b85960f0302c142c21a/ad3c13f2_12.png)

## **EVENT SHARING**

Let's consider your company provides managed security services for various clients and you wanted to make sure that their security systems are up to date with the latest threats. As you identified a malicious tool and wanted to share it with a client called **RemoteOrg**. The client also runs MISP instances in their network. In this lab section, we are going to learn how to share the newly created event with RemoteOrg.

In order to share an event with a remote instance, make sure that the local MISP instance can reach the remote MISP instance using HTTP or HTTPS.

The following are the steps involved in event sharing:

- Create the Organization
    
- Add RemoteOrg's misp instance to the local instance
    
- Create a sharing group
    
- Add RemoteOrg to the sharing group
    
- Share the event
    

The first step is to create the client organization. It can be achieved by clicking the "Add Organisation" link under the "Administration" menu. The first option is to set whether the new organization is local or remote. In our case, the RemoteOrg is a remote organization so uncheck the local organization option. Then enter the name and generate UUID and enter a description as shown below:

![](https://cdn.cyberranges.com/public/user/5d8c5b85960f0302c142c21a/fa3d90f5_13.png)

In order to sync events between another server, you need to have an authkey. An authkey is applied to a user name (so, if you wanted to sync your events with a remote instance, you need to know the authkey of a user on the remote instance).

The next step is to add RemoteOrg's MISP server. As said before, we need to know the exact URL of the remote instance and the authkey. As we have access to the RemoteOrg's MISP (192.168.125.209) you can log in and follow the below-given procedure to copy the authkey.

- Login to http://192.168.125.209/
    
- Navigate to the Admin link in the top menu (you can find this at the top right corner)
    
- You can see **Authkey** displayed **bSx1xHtatv22xLnGq4sYqh682NjPLUQCLODugDKO** (it may differ in your case)
    
- Copy this value and proceed with adding the RemoteOrg MISP on myorg instance.
    

Navigate to http://192.168.125.208/ **Menu --> Sync Actions --> List Servers --> New Server** and enter the details:

- Base URL: http://192.168.125.209/
    
- Instance name: RemoteOrg
    
- Remote Sync Organisation Type: External organization
    
- External Organisation: choose RemoteOrg
    
- Authkey: copied from the remote instance
    

And submit.

![](https://cdn.cyberranges.com/public/user/5d8c5b85960f0302c142c21a/eb585f10_14.png)

Then we need to create a sharing group from **Global Actions --> Add Sharing Group". Enter the details as shown below:

![](https://cdn.cyberranges.com/public/user/5d8c5b85960f0302c142c21a/abada27d_15.png)

Then "Next Page". Here we need to add the remote organization will be part of the sharing group, in our case it is RemoteOrg. As it is a remote organization, choose **Add remote organization** and choose the remoteorg:

![](https://cdn.cyberranges.com/public/user/5d8c5b85960f0302c142c21a/f5c324b2_16.png)

Then Add instance:

![](https://cdn.cyberranges.com/public/user/5d8c5b85960f0302c142c21a/33f2bd23_17.png)

And include RemoteOrg's misp then "Next Page" then "Submit".

![](https://cdn.cyberranges.com/public/user/5d8c5b85960f0302c142c21a/6051c6a9_18.png)

We are now ready to share the event we created. Navigate to Event Actions and choose the event id 1. Then edit the event (which was created during the beginning of the lab) and change the **Distribution** to **Sharing Group** and choose RemoteOrg as shown below:

![](https://cdn.cyberranges.com/public/user/5d8c5b85960f0302c142c21a/f8fd80f8_19.png)

  
  
Click on "Publish Event":

![](https://cdn.cyberranges.com/public/user/5d8c5b85960f0302c142c21a/d0dc6d25_20.png)

If the local MISP can reach the remote MISP instance then the event will be pushed to RemoteOrg's misp. You can check the status of publishing an event from **Administration --> Jobs** or **Audit --> List Logs** respectively.

![](https://cdn.cyberranges.com/public/user/5d8c5b85960f0302c142c21a/0ed8eb9d_21.png)

Also, the sync status can be confirmed by looking at the RemoteOrg's MISP instance, and navigate to List events to view the event synced from myorg:

![](https://cdn.cyberranges.com/public/user/5d8c5b85960f0302c142c21a/a4a3ac03_22.png)

## **EVENT SEARCHING**

Imagine that we have now hundreds of events downloaded from OSINT. MISP provides an advanced search page to filter the events of interest. From the List Events page, you can just click on a **tag** that will search for the related events. There is a link called "Search Attribute" which allows us to filter the events based on given patterns. Start searching by just clicking Search.

![](https://cdn.cyberranges.com/public/user/5d8c5b85960f0302c142c21a/4c7703ab_23.png)

You can see the search result listed with the event. The displayed events can be exported into different formats as shown below:

![](https://cdn.cyberranges.com/public/user/5d8c5b85960f0302c142c21a/50aabf2c_suri1.png)

## **EXPORT EVENTS**

Events from MISP can be exported into different formats which can be then imported into various security tools. You can see the available export option from **Event Actions - Export**. When you perform the export option, the MISP will export all the events from the system (it depends on the user rights who is exporting the event - user X may be allowed to access only events with the "Ransomware" tag...). You can try with available export options and practice.

It is not possible to export all the available events into a NIDS tool during the lab session. We are now going to create an event and MISP will generate the Suricata rule for us. Create an event using the following criteria:

- Add an event and name it "IDS Rule Generation"
    
- Then add the attribute (category: Network Activity and type: ip-dst and value: 8.8.8.8)
    
- Contextual Comment: Suspicious Activity
    
- Enable the IDS option and submit.
    

In order to export an event as an IDS rule, it must be published first. It can be done from the "Publish Event" option on the left menu. Once it is published you can click on "Download as..." and select Suricata:

You can save the generated rule and it will look like the below one:

`alert ip $HOME_NET any -> 8.8.8.8 any (msg: "MISP e5 [] Outgoing To IP: 8.8.8.8"; classtype:trojan-activity; sid:4007871; rev:1; priority:1; reference:url,http:/events/view/5;)`

We can now add this rule into Suricata rules by login into the MISP server either using the ssh proxy or standard SSH client (make sure you add without the # at the rule beginning).

```
misp@misp:~$ sudo vi /etc/suricata/rules/local.rules
```

Add the MISP-generated rule to this file and save it. Let's start the Suricata to monitor the network traffic:

```
misp@misp:~$ sudo suricata -i eth0
```

You will get a couple of NOTICE messages (in case you see any errors then make sure you entered the rule correctly).

Leave this command running and open another SSH session to MISP VM and execute the following command:

```
misp@misp:~$ ping 8.8.8.8
```

and press Ctrl-c after 5 seconds

We need to check if there is an alert created by Suricata for the above communication by executing the following command:

`misp@misp:~$ sudo tail /var/log/suricata/fast.log`

The output will look similar to the following:

![](https://cdn.cyberranges.com/public/user/5d8c5b85960f0302c142c21a/b49d6026_suri.png)

## **FEEDS MANAGEMENT**

By default, the MISP VM does not have any active feeds enabled but only listed. You can see the available feeds from **Menu - Sync Actions - List Feeds**.

We can enable the **CIRCL OSINT Feed** by choosing the "edit" icon under the **Actions** column:

Then check the Enabled option:

Then click on "Edit".

And click on the "Fetch events" icon :

All the events from CICRL OSINT Feed will be downloaded under the List Events page (but in our case the MISP machine has no active internet connection, so no events will be fetched).https://www.misp-project.org/documentation/

This comes to the end of this scenario.