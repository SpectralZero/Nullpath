### **INTRODUCTION**

**Command Injection** is a web application vulnerability that allows for the execution of arbitrary commands on the host operating system. Command injection attacks are possible when an application passes unsafe user-supplied input

directly to a system shell function. In this attack, the attacker-supplied operating system commands are usually executed with the privileges of the vulnerable application. OS command injection vulnerabilities are usually very serious and may lead

to compromise of the server hosting the application, or of the application's own data and functionality.

This attack is different from Code Injection, code injection allows the attacker to add their own code that is then executed by the application. In Command Injection, the attacker extends the default functionality of the application, which run system

commands, without doing the process of injecting custom code.

## **LAB ACCESS GUIDELINES**

To support the completion of this scenario, you are provided with a Kali VM.

Browser-based access is provided via the web service for GUI.

|**VM**|**IP/URL**|**Username**|**Password**|
|---|---|---|---|
|Kali|192.168.125.100|kali|password|
|DVWA|http://192.168.125.150/|admin|password|

For VPN access steps see the Rules section.

## **OBJECTIVE**

The objective of this lab is to exploit the Command Injection vulnerability to run system shell commands such as id, whoami etc.

## **SECTION 1: Low**

### **UNDERSTANDING YOUR WEB APPLICATION**

When identifying web application vulnerabilities the first step we need to take is understanding the basic web application functionality. This involves discovering user input points and understanding the way application responds to user input.

Since this tutorial uses the DVWA vulnerable web app to showcase this vulnerability, we need to do the following:

1. Login to the application via the login page - http://192.168.125.150/login.php (you can do this via the provided Kali VM or with your own VM)
    
2. Select the DVWA Security Level to **Low**.
    
3. Switch to the Command Injection page.
    

Now that we are all set, we can start getting the hang of the present functionality. In this case the application has one input that appears to need an IP address. We can supply the IP address **192.168.125.150** to see what happens.

![](https://cdn.cyberranges.com/public/user/62c453d624b42e0007466a8c/74ca8b9d_pingipdvwa.png)

We get an output similar to the **ping** command-line utility. We can interpret that the application takes in an IP address and then runs ping command line utility with the input then displays the output back to us. Now that we understand the basic

functionality we can do basic checks to see if there is any input validation as from our introduction, we know command injection arises where there is no validation and sanitization of user input.

We can ask ourselves a few things and try them out:

- What happens if I submit input that is not an IP address such as a word?
    
- What happens if I include special characters in my input such as commas and exclamation points?
    

Try these out before moving on to the next section.

### **EXPLOITATION & MEETING OUR OBJECTIVE**

Now that we see how the application responds to our input, we can begin exploitation. Since the DVWA app allows us to view the php source code of the page we can read it to see how this functionality is vulnerable to command injection.

You can review the source code of the application to understand what's happening behind the scenes by clicking on the button **View Source**.

```

 1) <?php 
 2) 
 3) if( isset( $_POST[ 'Submit' ] ) ) { 
 4)     // Get input 
 5)     $target = $_REQUEST[ 'ip' ]; 
 6) 
 7)     // Determine OS and execute the ping command. 
 8)     if( stristr( php_uname( 's' ), 'Windows NT' ) ) { 
 9)         // Windows 
10)         $cmd = shell_exec( 'ping ' . $target ); 
11)     } 
12)     else { 
13)         // *nix 
14)         $cmd = shell_exec( 'ping -c 4 ' . $target ); 
15)     } 
16) 
17)     // Feedback for the end user 
18)     echo "<pre>{$cmd}</pre>"; 
19) } 
20) 
21) ?>
```

When a user clicks the "Submit" button, the application performs the following:

1. **[Line 1-5]** When the form is submitted, the application assigns the value of the HTTP POST **ip** parameter to the **$target** variable.
    
2. **[Line 7-15]** Further, it uses an IF statement to determine whether the underlying Operating System (OS) is Windows or Unix-based. But why does the application needs to know the type of the
    
    underlying OS? DVWA can be installed on both Windows and Unix-based systems. By default, the **ping** command on Windows systems sends four (4) ICMP Echo requests and stops.
    
    On Unix-based systems, the **ping** command stops only when the user terminates the process or when the **-c** flag is used. The **-c** can be used to specify how many ICMP Echo requests should be sent before terminating.
    
    So, the application needs to know whether the underlying OS is Unix-based to use a command similar to **ping -c 4 <target>** to prevent the ping process from running forever.
    
3. **[Line 17-18]** The application returns the response of the command to the user.
    

Additionally, from the source code above, we can see that the application does not perform any kind of input validation. It just takes the user's input and passes that along with the **ping** command to the **shell_exec** function. This indicates that the application is vulnerable to Command Injection.

Due to the lack of input validation and sanitization we can inject our own OS commands in the input. Borrowing from our knowledge of unix commandline we can terminate the first command using a semi-colon (**;**) then add our command we want to execute.

By supplying `127.0.0.1; id` the resulting command passed to shell_exec function will be as below, effectively running **id** after the ping command has completed execution**.**

`ping -c 4 127.0.0.1; id`

As shown below we have successfully achieved command injection.

![](https://cdn.cyberranges.com/public/user/62c453d624b42e0007466a8c/b702d6fb_2022-07-12_08-57.png)

We can now perform commands such as directory listing as well as reading the passwd as demonstrated below with the different inputs.

- `127.0.0.1;ls -l`
    

![](https://cdn.cyberranges.com/public/user/62c453d624b42e0007466a8c/6a753c26_2022-07-12_09-04.png)

- `127.0.0.1;cat /etc/passwd`
    

![](https://cdn.cyberranges.com/public/user/62c453d624b42e0007466a8c/1661ed04_2022-07-12_09-05.png)

## **SECTION 2: Medium**

In this section we will be using the very same page but only changing the DVWA Security Level to **Medium**.

Since we are already familiar with the application functionality we will jump to exploitation.

### **EXPLOITATION & MEETING OUR OBJECTIVE**

Since we have access to the source code, we can view what is done differently on this Medium security level. Simply click on the **View Source** button.

```

 1) <?php 
 2) 
 3) if( isset( $_POST[ 'Submit' ] ) ) { 
 4)     // Get input 
 5)     $target = $_REQUEST[ 'ip' ]; 
 6) 
 7)     // Set blacklist 
 8)     $substitutions = array( 
 9)         '&&' => '', 
10)         ';' => '', 
11)     ); 
12) 
13)     // Remove any of the charactars in the array (blacklist). 
14)     $target = str_replace( array_keys( $substitutions ), $substitutions, $target ); 
15) 
16)     // Determine OS and execute the ping command. 
17)     if( stristr( php_uname( 's' ), 'Windows NT' ) ) { 
18)         // Windows 
19)         $cmd = shell_exec( 'ping ' . $target ); 
20)     } 
21)     else { 
22)         // *nix 
23)         $cmd = shell_exec( 'ping -c 4 ' . $target ); 
24)     } 
25) 
26)     // Feedback for the end user 
27)     echo "<pre>{$cmd}</pre>"; 
28) } 
29) 
30) ?> 
```

When a user clicks the "Submit" button, the application performs the following:

1. **[Line 1-5]** When the form is submitted, the application assigns the value of the HTTP POST **ip** parameter to the **$target** variable.
    
2. **[Line 7-14]** It removes any **&&** and **;** characters found in user input in an attempt to prevent Command Injection attacks. The semicolon (**;**) character is generally used as a command separator as we've seen in Section 1.
    
    When the **&&** operator is used, this means that the command on the right will be run only if the command on the left was successful (returned 0 exit status).
    
    For instance, the **whoami** command `ping -c 4 127.0.0.1 && whoami` will be executed only if the **ping** command on the left was successful.
    
3. **[Line 13-24]** Determines the underlying OS to run the ping command appropriately, as explained in **Section 1**
    
4. **[Line 26-27]** The application returns the response of the command to the user.
    

To summarize the key points, the application does the following:

1. Gets our input.
    
2. Removes any "**;**",and "**&&"** characters found in the input.
    
3. Passes the sanitized input along with the **ping** command to the **shell_exec** function.
    

So, in order to successfully exploit this functionality, we need to find a way to trick the application to execute unintended commands without using the command separator **";",** and logical AND operator **"&&"**.

Borrowing from our unix commandline knowledge, there are more operators that allow us to concatenate two commands. The OR shell operator **(| |)** can be used. This means that we can supply the command as below.

`127.0.0.1 || whoami`

However, the OR operator works in such a way that the second command will only execute if the first one fails. Therefore we need to make sure that the first command fails by supplying an IP that is not reachable or giving

wrong input. The below input will execute the whoami command since the IP 10.10.10.10 is not reachable therefore ping will end in a failed state.

`10.10.10.10 || whoami`

![](https://cdn.cyberranges.com/public/user/62c453d624b42e0007466a8c/a2b9da98_2022-07-12_09-39.png)

Using the above operator results in a successful bypass of the simple filter applied to try and add security to the application and we get the output of the whoami command.

## **SECTION 3: High**

Similar to Section 2, we will modify the security level to **High** then read the source code to understand what additional security has been added.

```

 1) <?php 
 2) 
 3) if( isset( $_POST[ 'Submit' ] ) ) { 
 4)     // Get input 
 5)     $target = trim($_REQUEST[ 'ip' ]); 
 6) 
 7)     // Set blacklist 
 8)     $substitutions = array( 
 9)         '&'  => '', 
10)         ';'  => '', 
11)         '| ' => '', 
12)         '-'  => '', 
13)         '$'  => '', 
14)         '('  => '', 
15)         ')'  => '', 
16)         '`'  => '', 
17)         '||' => '', 
18)     ); 
19) 
20)     // Remove any of the charactars in the array (blacklist). 
21)     $target = str_replace( array_keys( $substitutions ), $substitutions, $target ); 
22) 
23)     // Determine OS and execute the ping command. 
24)     if( stristr( php_uname( 's' ), 'Windows NT' ) ) { 
25)         // Windows 
26)         $cmd = shell_exec( 'ping ' . $target ); 
27)     } 
28)     else { 
29)         // *nix 
30)         $cmd = shell_exec( 'ping -c 4 ' . $target ); 
31)     } 
32) 
33)     // Feedback for the end user 
34)     echo "<pre>{$cmd}</pre>"; 
35) } 
36) 
37) ?> 
```

After covering Section 1 and 2 the code should be easy to understand. To summarize, the application does the following:

1. Gets our input.
    
2. Removes any of the following characters found in the input: **'&' ';' '| ' '-' '$' '(' ')' '`' '||'**
    
3. Passes the sanitized input along with the **ping** command to the **shell_exec** function.
    

### **EXPLOITATION & MEETING OUR OBJECTIVE**

So, in order to successfully exploit this functionality, we need to find a way to trick the application to execute unintended commands without using any of the aforementioned characters.

To successfully bypass this additional security with more operators blacklisted, we can look more keenly at the filter and notice that the third item **"| "** contains an extra space! This means that the application will remove

the pipe character **ONLY** if it's followed by a space character.

With this discovery we can simply use the pipe character and not have any space after it. Bearing in mind how the pipe on unix commandline works, for us to successfully execute commands the command after the pipe

has to explicitly have it's stdin specified as demonstrated below with the **ls -l** command or have no stdin like whoami command.

`10.10.10.10 |ls -l .`

![](https://cdn.cyberranges.com/public/user/62c453d624b42e0007466a8c/2436f14c_2022-07-12_09-57.png)

`10.10.10.10 |pwd`

![](https://cdn.cyberranges.com/public/user/62c453d624b42e0007466a8c/ec05d87c_2022-07-12_09-59.png)

## **CONCLUSION**

We have successfully exploited simple command injection vulnerabilities with not so well setup security filters that can be bypassed for successful command injection.

With the successful command injection, go ahead and answer questions provided.

**BONUS** **Challenge** - try to achieve a reverse shell.