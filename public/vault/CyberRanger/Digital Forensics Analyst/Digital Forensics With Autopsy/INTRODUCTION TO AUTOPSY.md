## INTRODUCTION

In nearly every modern crime or corporate policy violation, a digital device holds the story. Hard drives, memory cards, and mobile phones contain a trail of evidence, from deleted files and internet history to communication logs. The challenge for an investigator is to uncover this story accurately and efficiently. This is where digital forensic platforms like Autopsy become indispensable.

Autopsy is a powerful, open-source graphical interface for The Sleuth Kit and a suite of other forensic tools. It is used globally by law enforcement, military investigators, and corporate examiners to piece together what happened on a computer system. It automates the tedious parts of an investigation, allowing you to focus on finding critical evidence.

This scenario will serve as your foundational guide to this essential tool. You will learn the core concepts of the Autopsy workflow, including how to create a case, add evidence sources, and leverage automated analysis modules to begin uncovering crucial digital artifacts.

## LAB ACCESS GUIDELINES

To support completion of this scenario, you are provided with an Analyst VM that with Autopsy installed for analysis.

|   |   |   |   |
|---|---|---|---|
|**VM**|**IP**|**Username**|**Password**|
|analyst|192.168.125.150|admin|p_assword7|

For VPN access steps, see the Rules section.

## WHAT IS AUTOPSY

At its core, Autopsy is a platform that simplifies digital investigations. It takes the powerful but command-line-based tools from The Sleuth Kit and presents their findings through an intuitive graphical user interface. This makes it easier for investigators to navigate complex file systems, view artifacts, and flag relevant data.

Instead of just being one tool, Autopsy acts as a workbench that integrates many different functions. It excels at core forensic tasks like analyzing file systems (including NTFS, FAT, HFS+, and Ext4) and carving data to recover deleted files from unallocated space. It also automates the analysis of high-value evidence sources. It can automatically extract web history, bookmarks, and cookies from browsers, analyze the Windows Registry for recently used files and connected USB devices, and even parse email archives. For team-based investigations, Autopsy supports multi-user cases, allowing several examiners to collaborate on the same evidence set simultaneously.

## FEATURES

Analysis Capabilities

- **Timeline Analysis** - Displays system events in a graphical interface to help identify activity.
    
- **Keyword Search** - Indexed keyword search to find files that mention relevant terms.
    
- **Web Artifacts** - Extracts history, bookmarks, and cookies from Firefox, Chrome, and IE.
    
- **Registry Analysis** - Uses RegRipper to identify recently accessed documents and USB devices.
    
- **LNK File Analysis** - Identifies shortcuts and accessed documents.
    
- **Data Carving** - Recover deleted files from unallocated space using PhotoRec.
    
- **Email Analysis** - Parses MBox format messages, such as Thunderbird.
    
- **EXIF** - Extracts geolocation and camera information from JPEG files.
    
- **Indicators of Compromise** - Scan a computer using STIX.
    

Evidence & File System Support

- **Robust File System Analysis** - Support for common file systems, including NTFS, FAT12/FAT16/FAT32/ExFAT, HFS+, ISO9660(CD-ROM), Ext2/Ext3/Ext4, Yaffs2.
    
- **Unicode Strings Extraction** - Extracts strings from unallocated space and unknown file types in many languages.
    
- **File Type Detection** - Based on signatures and extension mismatch detection.
    
- **Android Support** - Extracts data from SMS, call logs, contacts, Tango, Words with Friends, and more.
    

Usability & Collaboration

- **Multi-User Cases** - Collaborate with fellow examiners on large cases.
    
- Media Playback and Thumbnail viewer.
    
- **Interesting Files Module** - Will flag files and folders based on name and path.
    

## HOW TO INSTALL AUTOPSY

Autopsy is preinstalled on Kali and Parrot Linux by default, but for this scenario we will be reviewing Autopsy on Windows, which has a better GUI Experience.

The installer can be downloaded from https://autopsy.com/download

Autopsy needs to be installed on an examiner’s computer (or Virtual machine). It applies to both Single/Multi user.

1. **Steps:**
    
    Step 1: Download “.msi” installer.
    
    Step 2: Use default values.
    
    Step 3: It will install in a version-specific folder. You can have multiple versions of Autopsy installed at the same time.
    

## AUTOPSY DEMO

![](https://cdn.cyberranges.com/public/user/6290be6b574e500007cdc115/97316df4_Windows.png)

After installation and launching Autopsy, the above options will appear,

## CASES AND DATA SOURCES

### Cases

A case can contain at least one data source (disk image, disk devices, and logical files). The data sources can be from various drives in a single PC or from numerous PCs. A case groups the investigation data you are going to analyze. It's up to you how many cases you create; either it may be by investigation or by host within an investigation.

Each case has its own index (directory) that is named dependent on the case name. The index will contain configuration files, a database, reports, and different records that modules create.

> |   |   |
> |---|---|
> ||**Key: Case File Extension**|
> 
> The fundamental Autopsy case configuration file has an ".aut" file extension.

Factors:

- Only one case can be open at a time.
    
- Reporting is done at a case level.
    
- Cases are automatically saved.
    

There are several ways to create a new case:

- The opening splash screen has a button to create a new case.
    
- The "File", "Create New Case" menu item
    

![](https://cdn.cyberranges.com/public/user/6290be6b574e500007cdc115/b7495e9e_introduction.png)

In the image above, we are creating a new case by name "Introduction".

In an event of an actual Forensics Case, The examiner is recommended to name the case appropriately, not only for him but also for the reviewer of the case as also unique depending with the case.

Details needed here will include

- Case Name - The name given to the Case.
    
- Base Directory - The Directory within which the case folder will be created to store the extracted case files.
    
- Case Type - When working alone the case is by default a single user, but while working as a team the Multi-User approach is recommended.
    

Once Through, you click on "next"

![](https://cdn.cyberranges.com/public/user/6290be6b574e500007cdc115/acb53aa0_final.png)

As seen on the image above, further details are required, however optional. Some of that may involve

- Case Number : If working on multiple cases, numbering them helps in keeping track
    
- Examiner Name
    
- Examiner Phone number
    
- Examiner Email Address
    
- Examiner's Notes
    
- Organization : This is where an examiner can place official Organization's name, if contractual or otherwise
    

![](https://cdn.cyberranges.com/public/user/6290be6b574e500007cdc115/3bfd099e_casecreation.png)

Once through with the Case Essential Details, the Examiner is prompted as above to add a Data Source for the Investigation.

A Data Source can be described as the Actual evidence in question which requires investigation.

In the above image, we proceed with the default option unless we have the actual hostnames, or want a new and custom one.

![](https://cdn.cyberranges.com/public/user/6290be6b574e500007cdc115/62c8c94d_imagetype.png)

After selecting the hostname, the examiner is again prompted to choose the Data Source type.

Autopsy by default has these sources supported.

- Disk Image
    

Autopsy supports disk images in the following formats:

- Raw Single (For example: .img, .dd, *.raw, etc)
    
- Raw Split (For example: .001, .002, .aa, .ab)
    
- EnCase (For example: .e01, e02, etc)
    
- Local Disk
    
- Logical Files
    
- Unallocated Space Image File
    
- Autopsy Logical Imager Results
    
- XRY Text Export
    

> |   |   |
> |---|---|
> ||**Easy to Confuse: Disk Image vs. Logical Files**|
> 
> While both options add data to your case, **Disk Image** expects a bit-by-bit copy of a drive, allowing access to unallocated space. **Logical Files** is used when you only want to import specific existing files from your computer.

![](https://cdn.cyberranges.com/public/user/6290be6b574e500007cdc115/587b0414_addsource.png)

Once the examiner chooses the data source type he's also prompted to select the data source, in our case we will be using an EnCase image (E01) this file can be found under Downloads folder.

Options to take into account include

- Choosing the timezone that the disk image originated from. This is generally significant for when including FAT record frameworks, since it doesn't store timezone data and Autopsy won't realize how to standardize to UTC.
    

> |   |   |
> |---|---|
> ||**Key: FAT Timezones**|
> 
> This is generally significant for when including FAT file systems, since it doesn't store timezone information and Autopsy won't know how to normalize to UTC.

- Choosing to perform orphan file finding on FAT file systems. This can be a time intensive procedure since it will necessitate that Autopsy takes a gander at every area in the gadget.
    

> |   |   |
> |---|---|
> ||**Watch out for this: Orphan Files**|
> 
> Orphan files are those that are deleted and no longer have a parent folder. They are accessible in the “$OrphanFiles” folder. And finding orphan files in FAT file system is time intensive. Every cluster must be read and analysed. And it can be disabled when an image is added.

![](https://cdn.cyberranges.com/public/user/6290be6b574e500007cdc115/baf500c8_ingest.png)

After the data source is included, ingest modules work out of sight to break down the information. Results are presented on the interface continuously and give cautions as important. Model ingests modules incorporate hash count and query, watchword looking, and web relic extraction. Third party modules can be created and added to the pipelines.

In this case, the Examiner is prompted to choose from a list of ingests that he/she would like autopsy to use.

![](https://cdn.cyberranges.com/public/user/6290be6b574e500007cdc115/0564fe1b_finallook.png)

After finalizing the ingest selection autopsy will run the ingest modules on the provided image and give the results in an easy to refer manner. Sorted into various categories.

> |   |   |
> |---|---|
> ||**Reflection Point:**|

Why is running a standard set of ingest modules on every piece of evidence a good practice for ensuring a consistent and defensible forensic process?

_Model Answer: Running a consistent set of modules ensures that every piece of evidence is subjected to the same level of scrutiny. This standardization makes the process repeatable and defensible in court, as it reduces the likelihood of bias or cherry-picking evidence._

![](https://cdn.cyberranges.com/public/user/6290be6b574e500007cdc115/d0099354_filecarving.png)

On further analysis the examiner will get a break-down of files on the provided image, in this case using file carving the Examiner can extract the files for further analysis, this also includes deleted files, Web cookies, Shell Bags etc.

As seen in the image above, those are the files alongside the count of What an Examiner can recover.

**NOTE:** While the demo shows Autopsy on Windows, keep in mind that the underlying Sleuth Kit tools and the Autopsy interface function similarly on Linux, though module availability may vary slightly.

## CONCLUSION

In this guide, you performed the foundational steps for any digital investigation in Autopsy. You created a new case, added a disk image as a data source, and configured ingest modules to begin the automated analysis. This structured process is critical for organizing evidence and ensuring a thorough initial examination. The skills covered here are the starting point for conducting deeper analysis and uncovering digital evidence in a forensically sound manner.