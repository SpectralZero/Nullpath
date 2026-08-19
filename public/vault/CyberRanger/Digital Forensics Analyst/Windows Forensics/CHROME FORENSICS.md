## **INTRODUCTION**

When carrying out forensics, browsers can be a source of a treasure trove of information about an attack. Often, an attack is usually tracked back to artifacts found within a browser. From search history to files downloaded, browsers regularly provide a bridge from the user's activities to malware activity within the local file system context. In this scenario, we are going to discuss how to extract, understand and correlate forensics information from a browser context, specifically the Google Chrome browser. The Chrome browser supports over 2 billion users in 2022 alone, varying just slightly across the years. With such statistics, as a forensic analyst, it is critical to understand the Chrome browser from a forensics point of view.

## **LAB ACCESS GUIDELINES**

To support the completion of this scenario, you are provided with a Kali VM and a windows 10 VM that can be used for forensics analysis. All tools needed to complete the scenarios are located in the Desktop folder for both machines.

Browser-based access is provided via the web service for GUI and ssh service for web shell.

|**VM**|**IP**|**Username**|**Password**|
|---|---|---|---|
|Win10ChromeForensics|192.168.125.102|admin|p_assword7|

For VPN access steps, see the Rules section.

## **ARTIFACTS LOCATION AND EXTRACTION**

It is important to understand what we are referring to as an artifact in a forensics context and this scenario. An artifact is a remnant or trace that is left by an attacker that can be used to identify the source of malicious traffic or an attack. It is critical to note that the file location for every browser artifact is often different with different names, but most of the time the same type of data. Let's take a look at some of these artifacts and how to extract them.

### Profile Path

The Chrome browser profile contains files that save the user's info during a browser session. A profile keeps a user's chrome info separate, i.e bookmarks, history, passwords, etc, thus making it ideal to share your PC with other people without compromising your information.

Here are some of the reasons why chrome profiles are created:

- To share a Pc across multiple people.
    
- To keep different accounts such as work and personal, separate.
    

The chrome profile can be found in the directory below in a windows 10 installation:

```
C:\user\admin\AppData\Local\Google\Chrome\User Data\Default\
```

Another technique that can be used to check the location of the chrome profile is navigating to the URI **_chrome://version._** The path will be listed as shown below, among other config values as shown below:

![](https://cdn.cyberranges.com/public/user/63834900dbd982001d5cc653/0bae16d6_profile-path.png)

Let's take a look at the structure of the profile directory. Navigate to the following location in the analyst machine provided _C:\\Users\admin\AppData\Local\Google\Chrome\User Data\Default._ You will find directories and files similar to the ones shown below among others. These folders and files contain data that is critical to a forensic investigator.

![](https://cdn.cyberranges.com/public/user/63834900dbd982001d5cc653/07920e66_default.png)

Note: The user varies based on the user logged in to the current session. The screenshot above shows the profile that can be found in the admin's user account.

If the user has created multiple profiles on their chrome browser, the profiles will be listed in the 'User Data' labeled profile 1, profile 2 e.t.c as shown below:

![](https://cdn.cyberranges.com/public/user/63834900dbd982001d5cc653/d62504f7_multipleprofile.png)

Each of these profile directories has the same files and directories as the default profile. However, data varies according to the content the user browsed during their session.

### History

Browser history is one of the critical artifacts in a chrome profile. History allows a forensic analyst or a user to track the steps followed during a browser session. This history can be found in a file called History in the profile directory. This file is stored as an SQLite database and contains the browsing information for all logged-in users, such as download chains, search terms, visited links/URLs, Downloads, etc.

In a Windows environment, a forensic analyst can find the _navigation history + download + search history_ in the following directory:

```
C:\Users\admin\AppData\Local\Google\Chrome\User Data\Default\History
```

Navigate to the directory above and identify the history file as shown below:

![](https://cdn.cyberranges.com/public/user/63834900dbd982001d5cc653/6ab862d8_history-file.png)

To view the contents of the history database, run the DB Browser for the SQL program from the programs menu to launch the tool. On the first view, click on "Open Database" and the tool will open a system folder that you can use to navigate to the history db location, as shown below, and then click open to view it.

![](https://cdn.cyberranges.com/public/user/63834900dbd982001d5cc653/9bac02cb_opening-database.png)

In the database, a select number of tables is important in a forensic investigation. Let's discuss some of these tables:

**URLs** – The URLs table lists the basic history for the chrome user including a single record of each URL visit, a timestamp for the last time visited, and an integer for the number of times visited. To view URLs visited in a session, scroll down on the database structure and spot the **_URL'S_** table. right click on the selection and choose _Browse table._

![](https://cdn.cyberranges.com/public/user/63834900dbd982001d5cc653/63ef0c09_urls.png)

The application will automatically open the URL table in the browse data tab. Here you can view all URLs visited with their timestamp for the **_last_visit_time_** visited and the **_visit_count._**

![](https://cdn.cyberranges.com/public/user/63834900dbd982001d5cc653/53278f9a_urls-content.png)

**VISITS** – The visits table is unique to the Chromium browser only. It contains multiple records of the same URL each time it's visited. For example, a user can have several instances of `https://cyberranges.com` and the visited table will provide a record for each of these times with an individual timestamp.

**VISIT_SOURCE** – This table was not always available in old versions of chrome below version 51. This table is used to store information about the source of each visit to a webpage, such as whether the visit was the result of a link click, a form submission, or a typed URL. The `visit_source` the table is used in conjunction with the `visits` table, which stores information about each visit to a webpage, such as the URL, the time of the visit, and the transition type (e.g., link click, form submission, etc.

The visits and visit_source tables appear as shown below in the history list of tables.

![](https://cdn.cyberranges.com/public/user/63834900dbd982001d5cc653/340fb000_history.png)

Additionally, you can use the **BrowserHistoryView** to extract history information from the profile folder as follows. Navigate to the **_Desktop\Tools\BrowserHistoryView_** folder and double-click the application to launch it. The tool will open the following view for the user to configure the application to extract from the chrome browser only, as shown below:

![](https://cdn.cyberranges.com/public/user/63834900dbd982001d5cc653/6f727478_chromehistoryview.png)

Edit the options appropriately such as the To and From dates, and the web browser to extract from. Click on _OK_ and the application will open history data from the chrome profile directory. Some of the important data include the URL, Title, Visit Time, and History File. Below is a screenshot of some of the column data.

![](https://cdn.cyberranges.com/public/user/63834900dbd982001d5cc653/298fb1ac_historydata.png)

### Cached History

Cached content is useful to a browser in providing a seamless experience. It achieves this by reusing previously saved data from visited sites while loading these sites each time. These cached data include images, JavaScript files, form data, etc., and could be stored in multiple formats. Chrome stores cached data in three types of files i.e: index, data_X, and f_XXXX, all under the cache folder located in:

```
C:\Users\admin\AppData\Local\Google\Chrome\User Data\Default\Cache\Cache_Data
```

The data_X file will store cached content of content small size; if it exceeds a certain size, the content is stored in the f_XXXX files instead. On the windows machine provided, navigate to the directory _C:\\Users\admin\AppData\local\Google\Chrome\User Data\Default\Cache\Cache_Data_ to view the files described above. The files will be as shown below.

![](https://cdn.cyberranges.com/public/user/63834900dbd982001d5cc653/bedd53f0_cached_history.png)

### Cookies

Cookies in the Chrome browser are just like in any other browser. They are created when a user visits a webpage or generally browses using the browser. Cookie data includes site preference and the profile number. Cookies are either stored for advertisement or log-in purposes. Each is different and is used to track a user-preferred setting for a website and use the cookie to reload this preferred version each time a user visits the same site. The two types of cookies include first-party (set by a domain) and third-party cookies (fetched from sources that display items on a webpage or add to a page)

Cookies in chrome are stored as SQLite databases on the local file system in the following directories:

```
C:\Users\admin\AppData\Local\Google\Chrome\User Data\Default\Network\Cookies
```

Note: Google Analytic cookies are some of the cookies that persist across all browsers and are critical to a forensic investigator to track website stats and usage information.

Cookies in chrome are stored in a database file called Cookies.sqlite. To access this file, use the DB Browser for SQLite tool. On the first view of the DB browser tool, click on the **_Open Database_** option to open a system folder. Here, you can navigate to the directory `C:\Users\admin\AppData\Local\Google\Chrome\User Data\Default\Network` as shown below and click on the cookies file to open it.

![](https://cdn.cyberranges.com/public/user/63834900dbd982001d5cc653/c7e15cec_cookies.png)

From the image below we can observe that the cookies table holds an encrypted cookie value for each of the listed URLs. These values are displayed as _BLOB_ to indicate that they are encrypted in contrast to displaying plain text values.

![](https://cdn.cyberranges.com/public/user/63834900dbd982001d5cc653/1eb27254_Cookies.png)

Additionally, the **chromecookieview** tool can be used to view cookie information in an easier and fast way. To use it, navigate to the `Desktop\tools\ChromeCookiesView` folder in the analyst machine. Double-click on the executable ChromeCookiesView.exe to launch the application. Windows defender will prompt with an "unrecognized app" window. Click on more info to enable the option for "Run anyway" and click on the option to run the application. The tool opens a view containing cookies with columns holding data such as **_Hostname, cookie name, Value,_** etc.

![](https://cdn.cyberranges.com/public/user/63834900dbd982001d5cc653/c19bf08c_cookiesss.png)

### Chrome Sync Accounts/Data

Chrome browsers have a feature that synchronizes the browser data and activities across multiple devices to consolidate a user's browsing experience.

These devices could be computers, phones, tablets, etc. Having access to this information is crucial to forensic investigators since they not only have access to data in the device they possess but also to other devices not available but synced with the current profile. This information can be found in a file known as SyncData.sqlite. It contains additional sync data such as account info and the Google account that bridges the synced devices together. The SyncData.sqlite file is found in the directory

```
C:\Users\admin\AppData\Local\Google\Chrome\User Data\Default\Sync Data\LevelDB\SyncData.sqlite
```

Note The syncdata.sqlite is not available on the analyst machine as the browser is not synced with an account.

### Bookmarks

Like most other browsers, Chrome can save pages a user prefers or frequent visits to make it easier to click and visit each time. These are referred to as bookmarks and are stored in JSON format in the local file system. They can be found in the following locations:

```
C:\Users\admin\AppData\Local\Google\Chrome\User Data\Default\Bookmarks
C:\Users\admin\AppData\Local\Google\Chrome\User Data\ChromeDefaultData\Bookmarks
```

To view the bookmarks for the machine provided, navigate to the directory _C:\Users\admin\AppData\Local\Google\Chrome\User Data\Default\_ and open the file bookmarks in a text editor. The bookmarks will be in json format as shown by the image below.

![](https://cdn.cyberranges.com/public/user/63834900dbd982001d5cc653/1706d151_bookmarks.png)

### Chrome Logins

This is user and password information that the browser stores to make it easy for a user to log in to a website without having to type the values. Often, the passwords are in an encrypted format and can only be viewed in a live system by providing the user password to unencrypt. This data depends on whether the user saves it. For example, if a user logs in to a social website such as Facebook, they can prefer to save the login details. The next time they visit the Facebook login page, the login data is automatically filled based on the previously saved data. Chrome login data is located as a sqlite database in the directory:

```
C:\Users\admin\AppData\Local\Google\Chrome\User Data\Default\Login Data
```

To extract login data from the Login Data db file, launch the DB browser for sqlite and click on the open database as we have done in the previous sections. Navigate to the location of the file and click to open it. The tables view is always the first view when a db file is opened. You can scroll down to any table and right-click to show options. Click on Browse Data to view the Login Data table and its columns of data. Here are some of the useful tables and their columns:

- logins - origin URL, username value, date created and date_password_modified
    

Note: the password will be empty because they are stored in encrypted form and will therefore display as a BLOB value.

![](https://cdn.cyberranges.com/public/user/63834900dbd982001d5cc653/4d179aac_chromelogins.png)

### Form History

Form history in Chrome is stored in an SQLite database file known as '**Web Data**' specifically within the _autofill_ table. The data encompasses a record of the HTML element name, the value entered, the timestamp of the first time the value was entered, the date the value was last entered, and the number of times the record has been used.

Also, data that a user has previously used as input for various websites is stored here. For example, if you visit “cyberranges.com” and log in to a portal, the Chrome browser will automatically save your username or any input data so that it can be reused each time you visit the website. This data is essential to a user or forensic investigator to recover usernames and other input data the user used previously on other sites.

The web Data file is located in the following locations:

```
C:\Users\admin\AppData\Local\Google\Chrome\User Data\Default\Web Data
C:\Users\admin\AppData\Local\Google\Chrome\User Data\ChromeDefaultData\Web Data
```

To view form history, navigate to the directory _C:\Users\admin\AppData\Local\Google\Chrome\User Data\Default\_ on the provided machine and open the 'Web Data' file using the db browser tool. In the first view, you can observe the structure of the database with the tables used to store the relevant data as shown below.

Note: To open this file, the browser needs to be closed to prevent errors in accessing the file.

![](https://cdn.cyberranges.com/public/user/63834900dbd982001d5cc653/bf142258_WebData.png)

Some of the important tables and their useful columns in the database include:

- autofill - name, value, value_lower
    
- autofill_profile_emails - guid ,email
    
- credit_cards - name_on_card, card_number_encrypted, date_modified.
    

### Sessions Data

Chrome session data is divided into:

- Current Sessions /Tabs – These are records for the current session and are stored in the following directories:
    
    ```
    C:\Users\admin\AppData\Local\Google\Chrome\User Data\Default\Current Session
    C:\Users\admin\AppData\Local\Google\Chrome\User Data\Default\Current Tabs
    ```
    

- Last Sessions (Previous) / Tabs – These are records for previously saved sessions across browser exits and launches. These records are stored in the following directories:
    
    ```
    C:\Users\admin\AppData\Local\Google\Chrome\User Data\Default\Last Session
    C:\Users\admin\AppData\Local\Google\Chrome\User Data\Default\Last Tabs
    ```
    

![](https://cdn.cyberranges.com/public/user/63834900dbd982001d5cc653/574081fd_sessions.png)

The image above shows the directory used to store session data and the files for each session.

Note: The files above are stored in binary form and can only be used to restore the previous sessions when needed by the user/browser.

### Recovering Deleted History

Regularly, cybercriminals erase their tracks to deter digital forensic investigators from the real attack path. This includes deleting browsing history after sessions. If a user clears history from a live chrome session, the history files are also deleted on the file system, and cache, cookies, and downloads are initialized to zero.

For a manual recovery of this data, navigate to the directory _C:\Users\admin\AppData\Local._ Right-click on the Google folder found inside the directory. Select properties as shown below.

![](https://cdn.cyberranges.com/public/user/63834900dbd982001d5cc653/11cedffd_right-click.png)

The properties window will open, displaying 5 tabs with different properties for the folder. Select the previous versions tab and click on the folder under the Label _'A long time ago'_ as shown in the image below. Click on the restore option to restore the data.

Note: This feature only allows you to restore previous versions of files that have been backed up by the system. If the folder has not been backed up in the past, then there will be no folder version to roll back.

![](https://cdn.cyberranges.com/public/user/63834900dbd982001d5cc653/c6f534a3_properties.png)

### Analysis of chrome's prefetch file

Prefetch files are a feature in the Windows operating system that allows the system to quickly launch frequently used programs by pre-loading certain files and data into memory. In the context of Chrome forensics, these files can be analyzed to determine which websites and files were accessed on a particular computer. The prefetch files are stored in the "Prefetch" folder located in the Windows directory and have a file name format of "*.pf".

The prefetch file holds critical information, i.e., the number of times the chrome executable file ran, the last executable time, directory storage, resources loaded, etc. The prefetch file reduces the amount of time the Chrome browser takes to startup. The prefetch files are located in the directory:

```
%systemroot%\Prefetch
```

![](https://cdn.cyberranges.com/public/user/63834900dbd982001d5cc653/5df3eda4_prefecth.png)

### Top Sites

Top sites are sites that are frequently visited by a user. The file provides information such as the URL visited along with a count of visits etc. The sites are accessed by opening the Top sites file in DB Browser for SQLite. The file is located in:

```
C:\user\admin\AppData\Local\Google\Chrome\User Data\Default\Top Sites
```

Use the Db browser tool to open the file _Top sites_ as previously explained_._ On the Database structure tab, you can view the tables in the database as shown below.

![](https://cdn.cyberranges.com/public/user/63834900dbd982001d5cc653/6309bbd9_top_sites.png)

### Thumbnails/Favicons

When a user creates a bookmark in the Chrome browser, different websites have an icon that gets saved together with the URL. These are referred to as favicons. Chrome Favicons are located in the '**Favicons**' sqlite file, specifically in the '**_favicons_**_', '_**_favicon_bitmaps_**_',_ and '**_icon_mapping_**_'_ tables. Older Chrome browser versions store Favicons in a **_Thumbnails_** SQLite database in a _favicons_ table.

The favicons sqlite folder can be found in the following location:

```
C:\Users\admin\AppData\Local\Google\Chrome\User Data\Default\Favicons
```

Chrome Thumbnails are stored in a sqlite database known as '**_Top Sites'_**. They can be found listed within the **_thumbnails_** table. Older versions of Chrome store thumbnails in a sqlite database referred to as '**_Thumbnails_**' specifically listed in the '**_thumbnails_**' table. The screenshot below shows the Favicons database open in the DB browser tool. The favicon database contains 5 tables as shown below.

![](https://cdn.cyberranges.com/public/user/63834900dbd982001d5cc653/0339c24b_favicons.png)

### Browser Settings / Add-ons and Extensions

Chrome Browser Settings are located in a file named **'Preferences'.** The data is in JSON form. However, for add-ons and extensions, they are located in the directories:

```
C:\Users\admin\AppData\Local\Google\Chrome\User Data\Default\Extensions\
```

It is essential to carry out forensics on the extension and add-on folder since some malware can pass as a basic add-on or extension. Below is a screenshot of the individual extension directories for each installed extension.

![](https://cdn.cyberranges.com/public/user/63834900dbd982001d5cc653/778e3dcd_extend.png)

Each directory above contains a structure such as the one below that contains data about that extension. Extensions are mostly created using html, CSS, and javascript for compatibility across browsers. This is the data that the directories below hold. The js folder has javascript files that mostly carry the functionalities of the extension. This is the most forensically important directory since malicious extensions mostly use malicious javascript code to conduct malicious activities. The css, img, and fonts directories hold data as defined by their folder names respectively.

![](https://cdn.cyberranges.com/public/user/63834900dbd982001d5cc653/b179a271_extensions.png)

The manifest.json file is a fast way for a forensics analyst to view a high-level overview of the extension metadata such as author, location of js scripts, name of extension, version, etc. Here is an example of metadata of the x-frame assassin extension installed in the chrome browser on the analyst machine. This information is accessible by viewing the manifest.json file using the notepad++ application.

![](https://cdn.cyberranges.com/public/user/63834900dbd982001d5cc653/5456d984_extens.png)

## **CONCLUSION**

We have concluded this scenario. As a forensics analyst, web browser forensics is critical to aid in formulating the attacker's attack path from the information derived from the artifacts explained in the scenario. The various artifacts that are acquired are a treasure in a forensic investigation. To understand more about the forensic data locations for the chrome browser, It is advised that you manually analyze the folders and files discussed in this scenario from the filesystem of the provided analyst machine.