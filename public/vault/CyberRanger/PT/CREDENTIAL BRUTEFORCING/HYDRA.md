### INTRODUCTION

Hydra is a parallelized login cracker which supports numerous protocols to attack. It is designed to be fast and flexible, allowing security researchers to demonstrate the ease of gaining unauthorized access to remote systems. This tool is essential for assessing password strength and identifying weak credentials across network infrastructure, which remains a primary vector for data breaches.

In this scenario, you will utilize Hydra on a Kali Linux environment to brute force credentials across different services, moving from basic usage to protocol-specific attacks.

### LAB ACCESS GUIDELINES

To support the completion of this scenario, you are provided with a Kali VM that can be used for receiving reverse connections. Browser based access is provided via the web service for GUI and ssh service for webshell.

VM Credentials:

|   |   |   |   |
|---|---|---|---|
|VM|IP|Username|Password|
|Kali|192.168.125.128|kali|hacker|
|Windows|192.168.125.135|N/A|N/A|
|Victim01|192.168.125.125|N/A|N/A|
|Victim02|192.168.125.145|N/A|N/A|

For VPN access steps see the Rules section.

### HYDRA BASIC USAGE

You can check the usage of Hydra by using the command below:

```
hydra -h
```

After this you will see all the options of Hydra, but you will only use basic options for now. For most of the protocols, there are two common command syntaxes. The first one would look like the one below:

```
hydra -l <username> -P <password_list> <protocol>://<Target IP>
```

You would use this syntax when you are already aware that a particular user exists and you are trying to brute force the password for that user, hence the need for a password list. The –l option specifies the username, the –P option specifies the password file, then finally protocol specifies the service being brute forced and the IP Address where the protocol runs is specified immediately after. The second one would look like the one below:

```
hydra –L <username> -P <password_list> <protocol>://<Target IP>
```

You would use this syntax when you aren’t aware that a particular user exists. Therefore, you end up having to brute force both the username and the password, hence the need for both a username and a password list. Notice that the only difference between this syntax and the previous one is the use of –L to specify the need for a file with a list of users.

> |   |   |
> |---|---|
> ||**Easy to Confuse: -l vs -L**|
> 
> It is easy to confuse the lowercase `-l` option, which targets a single known username, with the uppercase `-L` option, which iterates through a wordlist of usernames. Confusing these will either cause the command to fail or significantly increase the attack duration and network noise.

### BRUTEFORCING

With an understanding of the command syntax, we will now apply these techniques to specific targets. The first protocol you are going to attack will be SSH.

### SSH

Secure Shell (SSH) is a cryptographic network protocol for operating network services securely over an unsecured network. The goal is to attack the ssh service on the Victim01 server.

The command for attacking the SSH protocol is listed below:

```
hydra -l ubuntu -P wordlist.txt ssh://192.168.125.125
```

In your case, the target username is ubuntu and after executing the command, you will see that you are successful in finding the password of the ubuntu user. You will see the password highlighted same as the username in your terminal. After running the command, hydra saves a restore file on the machine, such that if you try run it again, you will have to wait 10 seconds until you see the cracking process again. If you don't want to wait, use the option -I capitalized and it will go directly to the attack process.

> |   |   |
> |---|---|
> ||**Watch out for this: Restore Files**|
> 
> Hydra creates a `hydra.restore` file if an attack is interrupted or completed. If you re-run the command immediately, Hydra starts a 10-second countdown. Use `-I` to ignore the restore file and skip the wait.

![](https://cdn.cyberranges.com/public/user/61728bb98e0b2b0007f6bcc4/fd3617a6_ssh.png)

> |   |   |
> |---|---|
> ||**Reflection Point:** Why would a penetration tester prefer using the `-l` option over `-L` during an initial targeted assessment?|

_Model Answer: The -l option targets a known username, significantly reducing the number of login attempts, the time required, and the network noise compared to brute-forcing both usernames and passwords using -L._

### FTP

While SSH handles secure remote administration, other protocols manage file storage. The File Transfer Protocol (FTP) is a standard communication protocol used for the transfer of computer files from a server to a client on a computer network.

The FTP username of the target in our case is ftpuser. Now type the given below command on your terminal:

```
hydra -l ftpuser -P wordlist.txt ftp://192.168.125.125
```

Now you should see the results on your terminal which include the password that you are looking to crack.

![](https://cdn.cyberranges.com/public/user/61728bb98e0b2b0007f6bcc4/1667c68c_ftp.png)

### VNC

Moving beyond command-line interfaces, we will target graphical remote access. Virtual Network Computing (VNC) is a graphical desktop-sharing system that uses the Remote Frame Buffer protocol (RFB) to remotely control another computer.

The target username is the same as on SSH protocol. Type the command provided below:

```
hydra -P ubuntu -P wordlist.txt vnc://192.168.125.125 -I -t 1 -v -s 5901
```

You can now see the password on your screen and have now used some other options in this command. The first change is -P option which in previous commands was -l for the username of the target. Remember that only this protocol (VNC) will use -P option instead of -l for the username. The next option is -t 1 which means it will only send one password at a time.

**Options Breakdown:**

- **-P:** In VNC, this often specifies the password (or username in specific module contexts).
    
- **-t 1:** Limits the attack to 1 concurrent task.
    
- **-v:** Enables verbose mode to show every login attempt.
    
- **-s 5901:** Specifies the non-standard port.
    

> |   |   |
> |---|---|
> ||**Key Point: VNC Port Allocation**|
> 
> One key feature about VNC is its ability to support multiple users connecting to the same server simultaneously. The way this works is, each additional VNC session is assigned a unique port number that is sequentially incremented from the standard port, 5900. From a mathematical perspective, the formula would be 5900+N. This essentially means that, the first user to connect would use port 5900. The second user port 5901, then the third user port 5902, and so on.

**NOTE:** By default, Hydra will utilize 16 threads if the -t option is not specified.

![](https://cdn.cyberranges.com/public/user/61728bb98e0b2b0007f6bcc4/455c51f2_vnc.png)

### TELNET

Next, we look at legacy administration protocols. Telnet is an unencrypted application protocol used on the Internet or local area network to provide a bidirectional interactive text-oriented communication facility using a virtual terminal connection.

The command will be as showed below:

```
hydra 192.168.125.125 telnet -l nick -P wordlist.txt -s 23
```

Your target username is nick and you will retrieve the password once discovered.

![](https://cdn.cyberranges.com/public/user/61728bb98e0b2b0007f6bcc4/2adaf8e5_telnet.png)

> |   |   |
> |---|---|
> ||**Reflection Point:** How does the `-s` option in the VNC or Telnet command alter the attack vector compared to the default behavior?|

_Model Answer: The -s option specifies a custom port (e.g., 5901 or 23). By default, protocols use standard ports (5900 for VNC), so failing to specify the port for specific services would result in a failed attack against the wrong service endpoint._

### SMB

Aside from remote administration, credential attacks often target network resource sharing. The Server Message Block protocol (SMB protocol) is a client-server communication protocol used for sharing access to files, printers, serial ports and other resources on a network.

The username of the SMB protocol in this case is winadmin and the target IP will be different because this protocol is installed in another machine. Run the following command:

```
hydra -l winadmin -P wordlist.txt smb://192.168.125.135
```

![](https://cdn.cyberranges.com/public/user/61728bb98e0b2b0007f6bcc4/6ef467d0_smb.png)

### HTTP

Finally, we will target web application authentication. The Hypertext Transfer Protocol (HTTP) is an application layer protocol in the Internet protocol suite model for distributed, collaborative, hypermedia information systems. In your case, a website is built up at port 80 and your objective is to crack the login password of that site.

The username it's nick1 and you should see a login page when you enter this link in the browser. Copy the link below to browser:

```
http://192.168.125.145/mutillidae/index.php?page=login.php
```

To crack this user, you can use Hydra as per the command below:

```
hydra -l nick1 -P wordlist.txt 192.168.125.145 http-post-form "/mutillidae/index.php?page=login.php:username=^USER^&password=^PASS^&login-php-submit-button=Login:Not Logged In"
```

**NOTE:** The http-post-form option is being used here to signify that the type of request being made on login is a POST request.

**Command Explanation:**

- **Host:** 192.168.125.145
    
- **Password file:** wordlist.txt
    
- **Method:** http-form-post
    
- **URL:** /mutillidae/index.php?page=login.php
    
- **Form parameters:** user=^USER^&pass=^PASS^&login-php-submit-button
    
- **Failure response:** Not Logged In
    

You can see in the below image that the attack was successful.

![](https://cdn.cyberranges.com/public/user/61728bb98e0b2b0007f6bcc4/599cad0a_http.png)

> |   |   |
> |---|---|
> ||**Reflection Point:** Why is it necessary to identify the "Failure response" string (e.g., "Not Logged In") when configuring the `http-post-form` module?|

_Model Answer: Hydra relies on the failure string to determine if a login attempt was unsuccessful. Without identifying the specific error message returned by the web application, Hydra cannot distinguish between a failed and successful login._

### CONCLUSION

You have now utilized Hydra to brute force credentials across multiple protocols, including SSH, FTP, VNC, Telnet, SMB, and HTTP. These exercises demonstrated how to identify weak credentials within a network environment using both basic and advanced command syntax. Mastering these techniques is essential for penetration testers to effectively audit authentication controls and secure infrastructure against automated attacks.