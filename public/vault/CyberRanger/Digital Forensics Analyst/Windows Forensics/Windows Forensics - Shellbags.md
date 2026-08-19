## **INTRODUCTION**

Windows shellbags were introduced into Ms Windows 7 OS and are still present to date in the latest Ms Windows 11, although their primary purpose is to improve user experience and "remember" preferences while browsing folders, information stored in Shellbags can be critical during forensic Investigations.

## **LAB ACCESS GUIDELINES**

To support the completion of this scenario, you are provided with a Kali VM that can be used for receiving reverse connections.

Browser-based access is provided via the RDP service

|**VM**|**IP**|**Username**|**Password**|
|---|---|---|---|
|win10|192.168.125.120|admin|p_assword7|

For VPN access steps see the Rules section.

## **FORENSICS VALUE AND PURPOSE OF WINDOWS SHELLBAGS**

Introduced in Ms Windows 7 and persistent to date, Windows Shellbags are used to improve user experience and recall user's preferences whenever needed, Their creation however relies upon the exercises performed by the user.

Digital forensics analysts, with the help of shellbags, can prove whether a specific folder was accessed by a particular user or not, they can also check whether the specific folder was created or was available or not, even find out whether external directories are on external devices or not, giving the investigator great insight into the folder, browsing history of a suspect, as well as details for any folder that might no longer exist on a system (due to deletion, or was located on a removable device).

## **LOCATION OF SHELLBAGS**

**Windows XP**

The shellbags for Windows XP are stored in NTUSER.DAT

- Network folders references:\Software\Microsoft\Windows\Shell
    
- Local folder references: \Software\Microsoft\Windows\ShellNoRoam
    
- Removable device folders: \Software\Microsoft\Windows\StreamMRU
    

**Windows 7 to Windows 11**

- Shellbags are a set of subkeys in the UsrClass.dat registry hive of Windows 10 systems. The shell bags are stored in both NTUSER.DAT and USRCLASS.DAT.
    
- NTUSER.DAT: HKCU\Software\Microsoft\Windows\Shell
    
- USRCLASS.DAT: HKCU\Software\Classes\Local Settings\Software\Microsoft\Windows\Shell
    

The majority of the data is found in the USRCLASS>DAT hive-like local, removable, and network folders' data.

You can manually check shellbags entries in the registry like so, in the following screenshot, a shellbag entry for a folder named registry explorer

![](https://cdn.cyberranges.com/public/user/63c8f72503272a001d9e99c3/a6e04b00_Shellbags.png)

The shellbags data contains two main registry keys, BagMRU and Bags

- BagMRU: This stores folder names and folder paths similar to a tree structure., the root directory is represented by the first bagMRU key I,e. 0. BagMRU contains numbered values that compare to say sub key's nested subkeys contain numbered values aside from the last child in each branch, within each of these folders are the MRUListEx, NodeSlot, and NodeSlots Keys:
    
    - MRUListEx contains a 4-byte value indicating the order in which each child folder under the BagMRU tree structure was last accessed, E,g. If a given folder has four folders namely 1,2,3 and 4 and folder 2 was the most recently accessed, The MRUListEx will list folder 2 first followed by the correct order of access for the remaining 3 folders.
        
    - Nodeslot value corresponds to the Bags key and the particular view setting that is stored there for that folder, combining this data and that from the MRUListEx investigators are able to piece together a number of details around a given folder and how it was viewed by the viewer
        
    - Nodeslots are only found in the root BagMRU subkey and get updated whenever a new shellbag is created.
        

- Bag: These stores view preferences such as the size of the window, location and view mode.
    

![](https://cdn.cyberranges.com/public/user/63c8f72503272a001d9e99c3/76292a4b_keys.png)

As we can see above much of this data is stored in a raw hex format and needs to be formatted to understand the path and any additional details, manually you will need to collect data from each value in the hierarchy to piece together the path of the folder and then use the data found in the Bags key find additional details on the icons, position and timestamp details.

For this scenario we will be analysing ShellBags with:

- ShellBags explorer(SBECmd)
    
- ShellBags explorer(GUI version)
    

## **Forensics Analysis of Shellbags**

### Analysis using SBECmd

To get a deeper understanding of how shellbags work and can aid in a forensics investigation we will be creating a case study and using the Shellbags Explorer CMD version over the GUI one which we will use later.

We will start by creating a folder named "Secret" which will consist of a text document, which we will later rename to "Top Secret" and finally to "X Secret". Let's analyze the shellbags entries for this.

![](https://cdn.cyberranges.com/public/user/63c8f72503272a001d9e99c3/4c42e24b_shell.png)

Having setup the changes we can now run the executable file and browse to the directory where the executable is present,

To extra the shellbags data into a .csv file we use the command below :

```
SBECMD.exe -l --csv ./
```

![](https://cdn.cyberranges.com/public/user/63c8f72503272a001d9e99c3/c5d21c9d_cmdd.png)

As a result of the above command, we get a .csv file will be created in the directory.

![](https://cdn.cyberranges.com/public/user/63c8f72503272a001d9e99c3/94f9ce44_csv.png)

We can now analyze the .csv file and analyze it

![](https://cdn.cyberranges.com/public/user/63c8f72503272a001d9e99c3/aa3f5579_XSecret.png)

As mentioned earlier, we have renamed the folder from "Secret" to "Top Secret" and finally "X Secret" as highlighted in the screenshot above.

- Shellbags explorer (GUI version)
    

### Active Registry Analysis

Using the shellbags explorer GUI version we can also analyze the active registry. Select load an active registry which will load the registry in use by the active user.

![](https://cdn.cyberranges.com/public/user/63c8f72503272a001d9e99c3/216f4ba7_GUI.png)

The shellbags are successfully parsed from the active registry

![](https://cdn.cyberranges.com/public/user/63c8f72503272a001d9e99c3/3a9b87ef_parsed.png)

### Offline registry analysis

For offline analysis, you will first need to extract the shellbags file which is USRCLASS.DAT. Let's extract the shellbag file using FTK Imager.

To do this we need to load FTK Imager

`File - > Add Evidence Item - > Logical Drive -> C:\ - [NTFS]`

Once here we can expand the window to the location of the usrclass.dat.

Select the user you want to investigate then follow the tree below

`root > users > admin > Appdata > Local > Microsoft > windows`

![](https://cdn.cyberranges.com/public/user/63c8f72503272a001d9e99c3/a665412f_offline.png)

Having captured the UsrClass.dat file we can proceed to load it to Shellbags Explorer for Analysis

After opening Shellbags Explorer we will then:

click on file > Load Offline hive as :

![](https://cdn.cyberranges.com/public/user/63c8f72503272a001d9e99c3/ba3fdd7b_shellbags.png)

After successfully loading our offline UsrClass.dat we are met with this success page.

![](https://cdn.cyberranges.com/public/user/63c8f72503272a001d9e99c3/a3c3435f_parser.png)

After successfully parsing the extracted shellbags file

![](https://cdn.cyberranges.com/public/user/63c8f72503272a001d9e99c3/dbdf8254_Bag.png)

As observed above we are able to see the entries for

- Browsed folders
    
- Deleted Folders
    
- Created Folders
    

### Conclusion

The Shellbags explorer tool parses and organizes information about directories accessed by a user, including the absolute path, creation time, file system, and user preferences such as window and icon size. It categorizes the folders based on their location and also includes information about compressed files, command prompt, search window, folder renaming, moving, and deletion.