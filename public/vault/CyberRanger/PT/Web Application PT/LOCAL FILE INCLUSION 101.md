## **INTRODUCTION**

File inclusion vulnerabilities allow an attacker to include a file, usually by exploiting a "dynamic file inclusion" functionality that is implemented in the target application. The vulnerability occurs due to the use of user-supplied input without proper validation. File inclusion vulnerabilities appear in two forms, Local File Inclusion (LFI) and Remote File Inclusion (RFI).

We will be focusing on Local File Inclusion. Local File Inclusion refers to a weakness where attackers trick the web application into including files (that should not be accessible via the web application) hosted on the system, as part of the web application. LFI vulnerabilities could allow an attacker to read files on the victim machine and in some cases execute arbitrary code. For instance, if the attacker manages to place code on the web server through other means (such as File Upload functionality), then they may be able to execute arbitrary commands.

## **LAB ACCESS GUIDELINES**

To support the completion of this scenario, you are provided with a Kali VM.

Browser-based access is provided via the web service for GUI.

|**VM**|**IP/URL**|**Username**|**Password**|
|---|---|---|---|
|Kali|192.168.125.100|kali|hacker|
|DVWA|http://192.168.125.150/|admin|password|

For VPN access steps, see the Rules section.

## **OBJECTIVE**

The objective of this lab is to access the information stored on 'hackable/flags/fi.php' file by exploiting an LFI vulnerability and accessing /etc/passwd.

## **SECTION 1: Low**

### **UNDERSTANDING YOUR WEB APPLICATION**

The first step we need to take when identifying web application vulnerabilities is understanding the basic web application functionality. This involves discovering user input points and understanding the way the application responds to user input.

Since this tutorial uses the DVWA vulnerable web app to showcase this vulnerability, we need to do the following:

1. Log in to the application via the login page - http://192.168.125.150/login.php (you can do this via the provided Kali VM or with your own VM)
    
2. Select the DVWA Security Level to **Low**.
    
3. Switch to the File Inclusion page.
    

Now that we are all set, we can start getting the hang of the present functionality.

The **File Inclusion** web page contains references to three (3) links; **file1.php**, **file2.php**, and **file3.php**. By visiting those links, we see there's only simple output with not much additional functionality.

After looking at the simple functionality of this page the only thing that stands out is the way the application is loading the different pages on the URL. Instead of loading the files directly in the path, they are loaded as GET parameters.

![](https://cdn.cyberranges.com/public/user/62d9309c24b42e0007491524/c0e4d820_2022-07-25_20-49.png)

### **EXPLOITATION & MEETING OUR OBJECTIVE**

Let's review the source code of the application to understand what's happening behind the scenes by clicking on the button **View Source**.

We can see that the application assigns the value of the HTTP GET **page** parameter to the **$file** variable. This value is probably used later by the application to include the relevant file.

```
<?php

// The page we wish to display $file = $_GET[ 'page' ];

?> 
```

By examining the server's HTTP response headers, we can see that the target system is Ubuntu.

So let's try to access known files stored on our target. Since this is a Linux box. let's access **/etc/passwd**.

![](https://cdn.cyberranges.com/public/user/62d9309c24b42e0007491524/cf1edb91_etcpasswd.png)

We can see that the contents of **/etc/passwd** file are returned by the server. This indicates that the application is affected by an LFI vulnerability where any file given as input is accessible.

As an attacker, we can exploit this issue to retrieve a lot of helpful information about our target such as kernel information and more stored in **/proc/version.** We simply supply the filenames as input.

`http://192.168.125.150/vulnerabilities/fi/?page=/proc/version`

![](https://cdn.cyberranges.com/public/user/62d9309c24b42e0007491524/e554edb8_procversion.png)

In the above examples we used absolute paths to access files, we can also use relative paths by traversing the file system using **../** which allows us to move up directories. We can traverse up the file system until the root folder using multiple **../** entries then append the path of our target file.

To access the passwd file using relative path we can supply the following input.

`http://192.168.125.150/vulnerabilities/fi/?page=../../../../../../../../../etc/passwd`

The amount of **../** characters to use doesn't matter, we can add as many at the beginning to ensure we land at the root directory since we don't know for sure how many directories down from the root we are.

As you may have also noticed, this vulnerability allows for Remote File Inclusion. However, that is not in scope for this scenario.

### **SECTION 2: Medium**

In this section, we will be using the very same page but only changing the DVWA Security Level to **Medium**.

Since we are already familiar with the application functionality we will jump to exploitation.

Let's view the source code, to see what is done differently on this Medium security level. Simply click on the **View Source** button.

```

<?php

// The page we wish to display $file = $_GET[ 'page' ];

// Input validation 
$file = str_replace( array( "http://", "https://" ), "", $file ); 
$file = str_replace( array( "../", "..\"" ), "", $file ); 

?>
```

- We see that the application has added the **str_replace** function to replace some strings in the input provided.
    
- If there is any presence of the following strings **" http:// ", " https:// ", " ../ ", " .." "** in the **$file** variable they will be removed.
    

### **EXPLOITATION**

From the added security measures, It seems the developer is trying to prevent users from supplying `../` in an attempt to mitigate Directory Traversal attacks. This however does not stop the use of absolute paths. Therefore, files such as /etc/passwd and /etc/issue can be accessed.

When using relative paths, we need to perform directory traversal using `../`. However, this is filtered out. The mistake the developer made is to use str_replace for filtering since str_replace only performs a one-time replacement and is not recursive.

What this means is that, if I have a string `../../etc/passwd` str_replace will properly replace all occurrences of `../` but if I have string `....//....//etc/passwd` str_replace will perform the same action but act only once which leaves the following output `../../etc/passwd`**.**

Correct mitigation would be to iteratively remove the characters until none is left before continuing with execution.

Now that we have discovered this bypass, we can access the flags page by supplying this input `....//....//hackable/flags/fi.php` or this input `...."/...."/hackable/flags/fi.php`.

Make sure to view the source code of the response since the flag is within HTML comments and would not be visible in the rendered page.

![](https://cdn.cyberranges.com/public/user/62d9309c24b42e0007491524/6f5d5a0b_flaggotteninmediumsecurity.png)

## **SECTION 3: High**

Similar to Section 2, we will modify the security level to **High** and then read the source code to understand what additional security has been added.

```
<?php

// The page we wish to display
$file = $_GET[ 'page' ];

// Input validation
if( !fnmatch( "file*", $file ) && $file != "include.php" ) {
    // This isn't the page we want!
    echo "ERROR: File not found!";
    exit;
}

?> 
```

In this case for High Security level, we see some input validation has been introduced for the **$file** variable. It appears that the application accepts only user-supplied values which are either **include.php** or values which start with the string **file**.

If the user provides anything else, the application returns the error **ERROR: File not found!** This means if we try accessing `/etc/passwd` we will get the response **File not found!**

If we use any input starting with `file` , we will not get any error.

### **EXPLOITATION**

**PHP Wrappers:** A wrapper is additional code which tells the stream how to handle specific protocols/encodings. PHP has various builtin wrappers for URL style protocols that PHP has for use with the filesystem functions.  
  
You can read more on wrappers here: https://www.php.net/manual/en/intro.stream.php

We can use the **file://** PHP wrapper which would allow us to access the local filesystem and starts with the string **file**. The filesystem is the default wrapper used with PHP and represents the local filesystem.

For more information about the `file://` wrapper, please refer to https://www.php.net/manual/en/wrappers.file.php.

By using this as input `file:///etc/passwd` , we now can successfully access files on the local system.

![](https://cdn.cyberranges.com/public/user/62d9309c24b42e0007491524/fcf3b155_phpwrappers.png)

We can also try to access the following `file:///proc/version` , `file:///etc/issue` , `file:///etc/shadow`

All the above are access successfully and gives us information except the /etc/shadow because is owned by root and the process running the web application does not have root privileges.

We can also use relative paths with this wrapper by use of `../` to perform directory traversal.

> The number of `../` sequences determine how many parent directories will traverse.

The final payload to use for accessing the flags is `file:/../../../hackable/flags/fi.php`

![](https://cdn.cyberranges.com/public/user/62d9309c24b42e0007491524/0a2c5766_flaggotteninhighsecurity.png)

Remember that when a relative path is specified using the **file://** PHP wrapper, the path provided will be applied against the current working directory. In many cases, this is the directory in which the script resides.

# **CONCLUSION**

We have successfully exploited a simple local file inclusion vulnerability with not-so-well setup security filters.

Go ahead and answer the questions provided.