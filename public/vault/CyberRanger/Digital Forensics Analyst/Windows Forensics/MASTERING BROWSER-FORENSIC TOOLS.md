## **INTRODUCTION**

This scenario is designed to provide an in-depth understanding of the various tools used for the digital forensic analysis of web browsers. As the internet continues to play a crucial role in day-to-day tasks, it is important to be able to gather and analyze data from web browsers that can assist in forensic analysis following a security event. This scenario will delve into the various tools and techniques that aid the forensic analysis of browsers. The tools are grouped according to which browsers they extract information from.

## **LAB ACCESS GUIDELINES**

To support the completion of this scenario, you are provided with a Kali VM that can be used for receiving reverse connections.

Browser-based access is provided via the web service for GUI and ssh service for web shell.

|**VM**|**IP**|**Username**|**Password**|
|---|---|---|---|
|BrowserForensicsTools|192.168.125.105|admin|p_assword7|

For VPN access steps see the Rules section.

### GENERIC BROWSER FORENSIC TOOLS

These are tools that extract data across all web browsers. Their compatibility makes it fast and easier for a forensic analyst to extract data during an investigation. The following are some of the generic tools for browser forensics:

### BrowsingHistoryView

This tool is used to view browsing history from places.sqlite.

To use the BrowserHistoryView tool, navigate to the _Desktop/tools/BrowsingHistoryView_ directory for user admin.

Double-click on the browsinghistoryview.exe executable to launch the application. The application will prompt you to select the type of browser you want to view history from as shown below. Select chrome and chrome canary on the web browsers category and edit the time to _Load history from any time_ then click OK to load the history.

![](https://cdn.cyberranges.com/public/user/63834900dbd982001d5cc653/b193701f_BHV-first.png)

Automatically, the application will read all history from chrome's places.sqlite file and display them as shown below.

![](https://cdn.cyberranges.com/public/user/63834900dbd982001d5cc653/db24f872_BHV.png)

The screenshot below shows the extraction of history from the Mozilla browser if the option is selected before extraction:

![](https://cdn.cyberranges.com/public/user/63847067dbd982001d5cd0c5/094e5768_bhv.png)

### DB Browser for SQLite

DB Browser for SQLite is a tool that can be used on both Windows and Linux to view SQLite database files. It provides a graphical user interface to view the contents of these databases, making it easier to analyze and query the data.

To use the tool, Double-click on the DB Browser for SQLite shortcut on the Desktop to launch the program. Inside the tool, to open a database, click on the "Open Database" option, which will open a file explorer. Navigate to the desired SQLite file and click to load and view it.

![](https://cdn.cyberranges.com/public/user/63834900dbd982001d5cc653/06d0b5a0_DB-Browser-sqlite.png)

In addition to manually scrolling and analyzing the data, the tool also allows you to execute SQLite statements to query the data. To execute SQL statements in the data loaded, navigate to the Execute SQL option. This will open a window as shown below that you can use to write SQL statements and run them on the data. The screenshot below shows a simple SQL statement that is used to return the columns id and target_path from the downloads table.

![](https://cdn.cyberranges.com/public/user/63e21b3703272a001da0da6d/e77a338f_SQL-EXECUTE.png)

### BrowserAddonsView

The BrowserAddonsView tool is used to display the add-ons and extensions installed in web browsers. It scans all available user-profiles and lists the detected plugins and add-ons. To use the tool, go to Desktop/tools/BrowserAddonsView on the analyst machine and double-click on the application to launch it. The tool will then automatically retrieve the data of the add-ons and plugins from the Extensions directory in the Chrome profile directory as shown below.

Note: Some name columns appear empty since the tool parses internal browser extensions that are part of the browser code instead of regular files in the file system.

![](https://cdn.cyberranges.com/public/user/63834900dbd982001d5cc653/4f99abbb_BAV.png)

## CHROME FORENSIC TOOLS

### Hindsight

An open-source tool for analyzing web artifacts. It supports Chromium, Google Chrome, and Brave applications. Hindsight parses different types of browser artifacts including and not limited to: URLs, cache records, bookmarks, downloads history, autofill profiles, passwords and login details, preferences, browser extensions, HTTP cookies, etc. Once this data is extracted from each location, Hindsight correlates this data from other history files and provides them as a timeline. To use the Hindsight tool, navigate to the tools directory on the user admin Desktop folder. Double-click on the _Hindsight-gui_ application. The application will open a web service on port 8080 as shown below.

![](https://cdn.cyberranges.com/public/user/63834900dbd982001d5cc653/08902009_hindsight.png)

Visit the link displayed on the browser within the windows vm. A Hindsight tool webpage will open as shown below:

![](https://cdn.cyberranges.com/public/user/63834900dbd982001d5cc653/a0c4de81_HindSight.png)

Select the input type as chrome and then paste the profile path _C:\Users\admin\AppData\Local\Google\Chrome\User Data\Default_ and cache path on the respective boxes as shown below

![](https://cdn.cyberranges.com/public/user/63834900dbd982001d5cc653/e63ae7c6_Hindsight-first-page.png)

Click on _Run_ to display artifacts. The browser will load while the tool extracts the artifacts in the background. After completion, the tool will show the results as shown below:

![](https://cdn.cyberranges.com/public/user/63834900dbd982001d5cc653/73bff842_hindsightresults.png)

The tools have several options to save the results which are: save as XLSX, save JSONL, save SQLite DB. Additionally, you can choose to view SQLite DB in Browser which will display the results in a browser. Below is a screenshot showing the various options:

![](https://cdn.cyberranges.com/public/user/63834900dbd982001d5cc653/99424159_parsedarts.png)

### ChromeCookiesView

The ChromeCookieView tool extracts and displays chrome cookies from the cookie sqlite database file.

To use the ChromeCookiesView tool, navigate to the _C:\Users\admin\Desktop\tools\chromecookiesview_, and double-click on the executable ChromeCookiesView.exe to launch the program. The tool will automatically load all cookies from the cookies.sqlite file and display them as shown below.

![](https://cdn.cyberranges.com/public/user/63834900dbd982001d5cc653/5400f214_CCV.png)

### ChromeCacheView

The ChromeCacheView is used to view cache data from all cached files. To use the tool ChromeCacheView, navigate to the directory _C:\Users\admin\Desktop\tools]\ChromeCacheView_, double click on the ChromeCacheView.exe. executable to launch the application.

![](https://cdn.cyberranges.com/public/user/63834900dbd982001d5cc653/d8387606_cacheview.png)

## FIREFOX FORENSIC TOOLS

### MZCacheView

The MZCacheView tool extracts and displays Mozilla firefox cache data from all cache locations. To use the tool, navigate to the tools directory and Double-click on the MZCacheView executable provided to launch the tool. The tool will load cache data from the relevant directories and display the data as shown below.

![](https://cdn.cyberranges.com/public/user/63847067dbd982001d5cd0c5/decf2681_mzcache.png)

### MZCookieView

The MZCookieView loads cookie data from the cookie.sqlite file, located in the default firefox profile directory, and displays it in one table. The tool allows the user to manage cookies in the firefox browser by providing actions such as:

- Save the cookies list into a text, XML, or HTML file
    
- Delete unwanted cookies
    
- Backup or restore the cookies file
    

The tool is portable and doesn't require any installation. Navigate to the tools directory and double-click the executable MZCookieView.exe. The tool automatically finds the cookies database file despite multiple profiles, custom directories e.t.c, and displays cookie data as shown below:

![](https://cdn.cyberranges.com/public/user/63847067dbd982001d5cd0c5/25b6bd91_MZcookies.png)

If the MZCookiesView tool doesn't find the cookies file automatically, one can load the file manually by using the _'Select Cookies File /Folder'_ option.

### Session History Scrounger for Firefox

Firefox creates session history files during a user browsing session and after they exit, a file `sessionstore.jsonlz4` is created. The file contains JSON data that has been compressed using the Mozilla flavor algorithm LZ4 compression. This JSON data is rich in information related to the last session the user engaged in. To view this information, we need to uncompress the file and get the uncompressed JSON data. The tool session history scrounger for Firefox comes in handy for such tasks. The tool can be found by navigating to the following URL.

> https://www.jeffersonscher.com/ffu/scrounger.html

The following webpage will be displayed containing a brief explanation about session files and how the tool can be leveraged to view uncompressed json from jsonlz4

![](https://cdn.cyberranges.com/public/user/63847067dbd982001d5cd0c5/89fc104a_sessionscrounger.png)

Load your session file from the directory **_C:\Users\admin\AppData\Roaming\Mozilla\Firefox\Profiles\qy9mp6kb.default-release\_**, labeled sessionstore.jsonlz4. The tool will automatically process the file and display the results. The screenshot below serves as an example of how uncompressed JSON data will appear.

![](https://cdn.cyberranges.com/public/user/63e21b3703272a001da0da6d/7303b14d_scrounger.png)

The tool also has the option to scrounge for URLs from the session file and identify the tabs that were open when the user exited from the browsing session. Aside from that, there is also an option to save the uncompressed JSON as a sessionstore.js or text format. Below is a screenshot that shows an example of how the tool displays the open tabs and the options to save the uncompressed JSON data.

![](https://cdn.cyberranges.com/public/user/63e21b3703272a001da0da6d/040c2610_extract-url.png)

### DUMPZILLA

Dumpzilla is a python script whose purpose is to extract all forensically important information, from Firefox, Iceweasel, and Seamonkey browsers. The script runs specifically with Python 3. x syntax, thus, it might not work correctly in old Python versions, due to differences in certain characters. The script can run under Unix and Windows 32/64 bits systems on a command line interface. This is important since results can be redirected by pipes for processing with tools such as grep, awk, cut, sed, etc. Dumpzilla also allows the visualization of search customization and extracting certain content. To run the script, navigate to the tools folder on the Desktop directory. Open a PowerShell or Cmd window and run the following command:

```
python dumpzilla.py
```

Note: In this scenario, a PowerShell CLI has been used.

The command above will display the different options provided by the tool as shown below:

![](https://cdn.cyberranges.com/public/user/63e21b3703272a001da0da6d/f29edb27_dumpzilla.png)

To use it to parse Mozilla firefox data, locate the profile directory of Mozilla firefox on your windows installation. The default directory can be found in

```
C:\Users\admin\AppData\Roaming\Mozilla\Firefox\Profiles\
```

Select the active profile and run dumpzilla in the following command syntax:

```
python dumpzilla.py C:\Users\admin\AppData\Roaming\Mozilla\Firefox\Profiles\xxx.default --All
```

The command above will parse the profile directory contents and display the results as shown below:

![](https://cdn.cyberranges.com/public/user/63e21b3703272a001da0da6d/03041aac_dumpzilla-results.png)

The tools display a summary of all the collected artifacts as shown above. This information is last after each artifact result is displayed.

## CONCLUSION

Browser forensic tools play a critical role in the digital forensics industry as they allow experts to retrieve and analyze valuable evidence from a suspect's browser history. The tools discussed above can recover a wide range of information, including browser history, bookmarks, cookies, and even deleted data, thus, providing valuable insights into a user's or suspect's online activities. It is, therefore, crucial to choose a reliable and user-friendly browser forensic tool that suits your forensic environment.