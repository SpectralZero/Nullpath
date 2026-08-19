## **INTRODUCTION**

In many penetration testing engagements, obtaining and cracking *NIX password hashes is a critical step for achieving objectives such as privilege escalation or lateral movement. This module covers the fundamentals of how modern *NIX systems store hashed passwords, focusing on the /etc/shadow file. Upon completion, you will be able to locate, extract, and identify these hashes from a target system. You will then apply this knowledge in a hands-on exercise using tools like John the Ripper and a provided wordlist to recover the original passwords.

## Lab Access Guidelines

To support the completion of this scenario, you are provided with a Unix VM.

Browser-based access is provided via the ssh service for web shell.

|   |   |   |   |
|---|---|---|---|
|**VM**|**IP**|**Username**|**Password**|
|unix_passwords|192.168.125.10|hacker|hacker|

## **WHERE ARE PASSWORDS STORED?**

To crack passwords, you first need to find where the system keeps them. Knowing the standard storage locations allows you to target your extraction efforts efficiently on a compromised machine. Most *nix operating systems store their hashed passwords in files, and modern Linux distributions store them in the /etc/shadow file, which is only accessible by the root user.

### **/etc/shadow**

Simply submitting a raw file to a cracking tool often fails; you need to understand exactly which data to extract. Recognizing the structure of /etc/shadow ensures you gather only the necessary hash information for the correct users. The `/etc/shadow` file is the text file that holds the information about the user's password, the hash algorithm used to create it, the salt value, and details related to password expiry.

Each line in this file stores information for one user, delimited with a colon (:), and looks like this:

```

root:$6$Ke02nYgo.9v0SF4p$hjztYvo/M4buqO4oBX8KZTftjCn6fE4cV5o/I95QPekeQpITwFTRbDUBYBLIUx2mhorQoj9bLN8v.w6btE9xy1:16431:0:99999:7:::
pwnme:$6$5H0QpwprRiJQR19Y$bXGOh7dIfOWpUb/Tuqr7yQVCqL3UkrJns9.7msfvMg4ZO/PsFC5Tbt32PXAw9qRFEBs1254aLimFeNM8YsYOv.:16431:0:99999:7::: 
postgres:!!:16550:::::: 
www-data:$6$P9zn0KwR$tgfvvFWJJ5FKmoXiP5rXWOjwoEBOEoAuBi3EphRbJqqjWYvhEM2wa67L9XgQ7W591FxUNklkDIQsk4kijuhE50:16632:0:99999:7:::
```

> |   |   |
> |---|---|
> ||**Easy to Confuse: /etc/shadow vs. /etc/passwd**|
> 
> On modern systems, the `/etc/passwd` file, which is readable by all users, stores general account information like the username and home directory. The actual password hashes are stored in the separate `/etc/shadow` file, which is only readable by the root user. This separation prevents unprivileged users from accessing the password hashes.

To study the file in more detail, let's examine the entry for the user `pwnme`:

```

pwnme :$6$5H0QpwprRiJQR19Y$bXGOh7dIfOWpUb/Tuqr7yQVCqL3UkrJns9.7msfvMg4ZO/PsFC5Tbt32PXAw9qRFEBs1254aLimFeNM8YsYOv.: 16431 : 0 : 99999 : 7 :   :   : 
|--1--|---------------------------------------------------2------------------------------------------------------|---3---|-4-|---5---|-6-|-7-|-8-|
```

For better understanding, the line entry is divided across each colon (:) into eight fields:

1. **Username field:** This field denotes the username (or the user account name), that should be used while logging in to the system.
    
2. **Password field:** This field stores the password in hashed format, which we will examine in detail shortly.
    
3. **Last Password Change:** This field denotes the number of days, since UNIX time (1-Jan-1970), the last password change happened.
    
4. **Minimum days between password changes:** This field denotes the minimum number of days after which a user can change his password.
    
5. **Password validity:** This field denotes the maximum number of days for which the password is valid. After that, the password will expire and the user will have to change the password.
    
6. **Warning threshold:** This field denotes the number of days before which the user will receive a warning notification about the password expiry.
    
7. **Account inactive:** This field denotes the number of days after which the account will be disabled when the password is expired.
    
8. **Time since account is disabled:** This field denotes the number of days, from UNIX time, since which the account is disabled.
    

> |   |   |
> |---|---|
> ||**Reflection Point:** Why is separating password hashes into a root-restricted `/etc/shadow` file a critical security improvement over older methods?|

_Model Answer: This separation applies the principle of least privilege. By ensuring that only the root user can read the hashes, it prevents regular users or compromised services from accessing the entire system's password hashes, significantly reducing the attack surface for offline cracking and privilege escalation._

Now that the overall structure of an /etc/shadow entry is clear, it is essential to look at the hashed password field more closely to understand its components before attempting to crack it.

### **The Hashed Password**

Simply having the full hash string isn't enough; you must identify how it was constructed to configure cracking tools correctly. Breaking down this field reveals the specific algorithm and salt required for the cracking process. The second field in each line entry is the hashed password. Let's rewrite it here:

`$6$5H0QpwprRiJQR19Y$bXGOh7dIfOWpUb/Tuqr7yQVCqL3UkrJns9.7msfvMg4ZO/PsFC5Tbt32PXAw9qRFEBs1254aLimFeNM8YsYOv.`  
We can break this hashed password into parts using the dollar ($) sign as a delimiter to understand it better.

```

$6$5H0QpwprRiJQR19Y$bXGOh7dIfOWpUb/Tuqr7yQVCqL3UkrJns9.7msfvMg4ZO/PsFC5Tbt32PXAw9qRFEBs1254aLimFeNM8YsYOv. 
|1|-------2--------|-----------------------------------------3--------------------------------------------|
```

The hashed password field contains three distinct components:

1. **Hash Algorithm:** A numeric code identifying the hashing algorithm used. Common IDs include:
    

```

1 - MD5 
2 - Blowfish  
2a - eksBlowfish  
5 - SHA-256  
6 - SHA-512 
```

1. **Salt Value:** Salt values are random data combined with the original password before hashing to make the resulting hash stronger and protect against pre-computed attacks like rainbow tables.
    
2. **Password:** This field stores the hashed version of the combined original password and salt value.
    

> |   |   |
> |---|---|
> ||**Key Point: The Role of the Salt**|
> 
> The salt is critical. Because it is unique for each password, it ensures that two users with the same password will have completely different hashes. This prevents an attacker from using pre-computed hash lists (like rainbow tables) to crack multiple passwords at once.

With a clear understanding of how password hashes are constructed, we can now move to the process of using this information to recover the original plaintext passwords.

## **PASSWORD CRACKING**

Once you have extracted and identified the hashes, the final step is recovering the plaintext passwords to gain access to user accounts. This process uses the information you gathered to automate testing of potential passwords against the stolen hashes. Password cracking attempts to retrieve the original password from a hashed value by trying different combinations of passwords as input to the same hash function, looking for an identical output.

To start, you need the hashed password, the hash function used, and any other input parameters such as the salt. The two most common password crackers are **hashcat** and **John the Ripper**. These tools generally employ one of two primary attack types. The first is a **dictionary attack**, which uses a wordlist of commonly used words or leaked passwords; this is often feasible, but it will not succeed if the password is not in the dictionary. The second is a **brute-force attack**, where all combinations of a particular character set are tried. For longer passwords and modern algorithms, this approach is often infeasible because it can take an extremely long time to complete.

> |   |   |
> |---|---|
> ||**Watch out for this: Correct Hash Format**|
> 
> When you copy hashes from `/etc/shadow` to crack them, you must copy the entire line for each user you are targeting. Cracking tools like John the Ripper expect the `username:hash` format and will fail if you only provide the hash string itself.

The following is an example of how to use John the Ripper to crack a Linux md5crypt hash ($1$) using the infamous rockyou wordlist:

`john hashfile --wordlist=wordlistfile`

  
When you need to crack any hashes found, use the wordlist attached. This is the same file as the one found at: https://raw.githubusercontent.com/danielmiessler/SecLists/master/Passwords/Leaked-Databases/rockyou-10.txt

> |   |   |
> |---|---|
> ||**Reflection Point:** In a real-world scenario, if your dictionary attack fails, what would be your next logical step, and what are its trade-offs?|

_Model Answer: The next step would be to apply rules or mutations to the dictionary (e.g., adding numbers, symbols, or common substitutions like 'a' for '@'). This expands the search space significantly. The trade-off is a massive increase in the time required for the cracking attempt compared to a straight dictionary attack._

## **ANSWERS AND FLAG FORMAT**

Read the questions carefully to understand what needs to be submitted. Some questions will ask for a flag. A flag looks like this: flag{th1s_is_a_Flag}

Some questions will ask for a password.

## **CONCLUSION**

In this module, you successfully navigated the essential steps of *NIX password cracking. We began by locating password hashes within the /etc/shadow file, a critical first step on any compromised system. You then learned to deconstruct the hash format itself, identifying the specific hashing algorithm and the unique salt used for each user. Finally, you applied this knowledge practically by using John the Ripper and a dictionary attack to recover the plaintext password. The main takeaway is that even salted and hashed passwords are not invincible; their security ultimately depends on the strength of the original password. This process is fundamentally important for security professionals, as it represents a primary method for escalating privileges and achieving deeper access within a target environment.