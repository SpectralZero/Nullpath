## **INTRODUCTION**

John the Ripper is an open-source password security auditing and recovery tool. This scenario will focus on the widely used free version; it, however, has a paid version called John The Ripper Pro. John is available for multiple operating systems, including Windows, Linux, MacOS, BeOS and OpenVMS. You can find the official tool page at https://www.openwall.com/john/ and the source repository on GitHub: https://github.com/openwall/john.

It supports hash types from various sources, including :

- Unix flavors
    
- MacOS
    
- Windows
    
- Web apps
    
- Database servers
    
- Network traffic captures
    
- Encrypted keys
    
- Filesystems and disks
    
- Document files
    

You will gain practical experience using Single, Wordlist, Incremental, and Mask modes to build foundational skills in applying these different techniques. The objective is to successfully audit password strength and identify weak passwords in various security contexts.

## LAB ACCESS GUIDELINES

To support completion of this scenario, you are provided with a Kali VM that can be used for receiving reverse connections.

Browser based access is provided via the web service for GUI and ssh service for webshell.

|   |   |   |   |
|---|---|---|---|
|**VM**|**IP**|**Username**|**Password**|
|Kali|192.168.125.200|kali|password|

For VPN access steps see the Rules section.

## **JOHN THE RIPPER - USAGE**

Kali Linux has John the Ripper pre-installed. Log in to the Kali VM with the SSH service, and let's check the version and review the help options.

Below are some of the basic John commands, grouped by function:

### 1. Initial Inspection & Discovery

These commands are used to understand the tool's capabilities and the target environment before launching an attack.

```
john #prints what version is installed
```

```
john --help #prints help options
```

```
john --list=formats #prints all encryption methods the tool supports
```

### 2. Session Management

Use these commands to control the state of a cracking session.

```
john --restore #restore the process that you paused
```

### 3. Viewing Results

Once passwords have been cracked, these commands are used to retrieve them.

```
john --show --format=raw-hashType filename.txt #will show you the cracked password
```

```
cat ~/.john/john.pot #print the craacked passwords inside the potfile
```

> |   |   |
> |---|---|
> ||**Key Point: The John Potfile**|
> 
> The `john.pot` file acts as a database of success. Once a hash has been cracked, its plaintext password is saved here. John will check this file before starting a new session and will not re-crack any hash it has already solved. This prevents wasting time and is crucial for managing long-term cracking efforts.

The tool primarily uses three password-cracking modes:

- Single Crack Mode
    
- Wordlist Crack Mode
    
- Incremental Crack Mode
    

We’ll examine each mode to determine the best use cases and demonstrate how to apply both John’s built-in and custom rules. Having reviewed the tool's basic syntax and commands, we will now explore the first of its primary cracking techniques.

## **SINGLE CRACK MODE**

This mode uses the username portion of the hash entry as a mini-wordlist. John applies a series of mangling rules (e.g., case changes, number appending) to the username to generate password candidates. It is highly effective and fast for identifying weak passwords that are derived directly from the username (e.g., user `admin` with password `Admin123`). It should be one of the first modes run against a hash list to find low-hanging fruit.

Just add a hash.txt file or any file name you create and put the hash inside this file. You can create hash.txt with nano editor and then paste the hash as below.

`odin:7BFA89E41DC840D184293477F9530766BD4BFD78`

The syntax to crack in this mode is :

```
john --single --format=raw-sha1 hash.txt
```

**--single** option for the mode single, **--format** option will let you input any type of hash you think that will help you crack the hash and get the password.

Let's try and do the first crack.

Cracked successfully. The output of john is as the image below:

![](https://cdn.cyberranges.com/public/user/625e60b5574e500007c934e8/5b8e8eb9_singlemode.png)

The word inside the brackets is the username and the word on the left side is the cracked password. Note: I have blurred the image with green color so you can run it by yourself in the kali machine and answer provided question.

To show again that cracked password you can type :

```
john --show --format=raw-sha1 hash.txt 
```

![](https://cdn.cyberranges.com/public/user/625e60b5574e500007c934e8/07ce5cc1_showpass.png)

> |   |   |
> |---|---|
> ||**Reflection Point:** Why is Single Crack Mode such a valuable first step in a password audit, even before attempting a large wordlist attack?|

_Model Answer: It targets the most common and weakest password habits—creating passwords directly from usernames. This allows an auditor to quickly identify and report "low-hanging fruit" with minimal time and computational resources, demonstrating immediate risk without launching a lengthy, resource-intensive attack._

Having successfully cracked the first hash using variations of the username, we will now explore Wordlist Mode, which uses a predefined list of potential passwords.

## **WORDLIST CRACK MODE**

This mode iterates through a provided file (a "wordlist" or "dictionary"), testing each word against the target hashes. It is one of the most common and effective password cracking techniques. This section covers three levels of wordlist attacks: basic, rule-based, and custom-ruled.

Basic attacks like this are not difficult so we are going to use the default wordlist of john's password.lst and we are going to crack the hash.The location of this wordlist is /usr/share/john/password.lst.

The hash for this mode : `73D94CA09DE7D23B853273B035CBC752`

The command for this mode is as below:

```
john --wordlist=/usr/share/john/password.lst --format=raw-md5 hash.txt
```

Option **--wordlist** will define the location of the wordlist you will use, in this case, we are using john's default password wordlist. We have changed the raw-sha1 to raw-md5 because the hash type is md5 format.

The output :

![](https://cdn.cyberranges.com/public/user/625e60b5574e500007c934e8/7edfb896_wordlistmode.png)

Building on the basic wordlist attack, we will now incorporate rules to manipulate the words in our list, making the cracking process more comprehensive.

### **Wordlist Crack Mode With Rules**

To significantly increase the effectiveness of a wordlist attack, John can apply a set of "mangling" rules to each word. These rules generate variations (e.g., appending numbers, changing case, adding symbols), turning a simple wordlist into millions of potential password candidates.

A command for making a custom wordlist using rules is as below :

```
john --wordlist=wordlist.txt --rules --stdout | uniq > wordlist.lst
```

If you see now the new wordlist.lst file you will notice that we have more passwords compared with the wordlist.txt file. That's because of the **--rules** option we have used and all the rule types of john are combined with the wordlist to give these results in the new file.

![](https://cdn.cyberranges.com/public/user/625e60b5574e500007c934e8/333ce892_wordlistwithrules.png)

The hash you will use inside hash.txt : `be028a263690e51aef8b8dccb1e4aaef`

Then we attack with the new wordlist created from the rule file :

```
john --wordlist=wordlist.lst --format=raw-md5 hash.txt
```

From the image above we see that we have found the password successfully! Good!

Let's see the rules default from john. See the table below for more information.

|   |   |   |   |
|---|---|---|---|
|Rule Name|Rule Description|Rule Usage|Command|
|None|no rules are applied|-rules:None|./john -wordlist:/root/codes/john/oneword.lst -rules:None -stdout > words|
|Single|Use for exhaustive password searches or large password files.|-rules:Single|./john -wordlist:/root/codes/john/oneword.lst -rules:Single -stdout > words|
|Wordlist|Tries upper and camel case, pluralization, duplicate words, digit appending, reversal, capitalization, and splitting passwords in half.|-rules:Wordlist|./john -wordlist:/root/codes/john/oneword.lst -rules:Wordlist -stdout > words|
|Hash Runner 2014 o1|Tries every password, but substituting every single possible character/number/symbol into the password, one character at a time, in every position.|-rules:o1|./john -wordlist:/root/codes/john/oneword.lst -rules:o1 -stdout > words|
|Hash Runner 2014 o2|Tries every password, but substituting every single possible character/number/symbol into the password, two characters at a time, in every position.|-rules:o2|./john -wordlist:/root/codes/john/oneword.lst -rules:o2 -stdout > words|
|Hash Runner 2014 o3|**Watch out for this:** Some rules, particularly the "Hash _Runner" series, are extremely CPU/GPU intensive. Running them on a large wordlist without powerful hardware can take an exceptionally long time. It is often more efficient to start with the default `Wordlist` rules or create custom rules first._<br><br>_Do not try it unless you have a GPU._<br><br>This will loop in every possible iteration of every character. password will become #assword|-rules:o3|john -wordlist:/root/codes/john/oneword.lst -rules:o3 -stdout > words|
|Hash Runner 2014 i1|This inserts a letter into the wordlist, instead of replacing a letter, as the o rules do. password becomes #password.|-rules:i1|./john -wordlist:/root/codes/john/oneword.lst -rules:i1 -stdout > words|
|Hash Runner 2014 i2|Insert two symbols everywhere. password becomes *#password|-rules:i2|./john -wordlist:/root/codes/john/oneword.lst -rules:i2 -stdout > words|
|Hash Runner 2014 i3|It requires a GPU.<br><br>This inserts 0-3 symbols/characters/numbers at every possible combination of positions of every word in the wordlist.|-rules:i3|./john -wordlist:/root/codes/john/oneword.lst -rules:i2 -stdout > words|

You can use one of the rules from the above table in case you want to combine something specifically. It might not work with the hash we cracked.

The default rules provide a wide range of transformations. To gain more control over the attack, we will now create our own custom rule set tailored to a specific pattern.

## **Wordlist Crack Mode With Custom Rules**

You can do custom rules if you don't want to use the rules that have john by default. This is called also word mangling because it transforms every word that is inside a wordlist.

Let's try and build a custom rule.

Below you have the custom rule I built:

```
[List.Rules:Toggle]
T0T1
T1T2
[List.Rules:Double]
d
p3
[List.Rules:Reverse]
r
```

> |   |   |
> |---|---|
> ||**Easy to Confuse: Rules vs. Masks**|
> 
> It's easy to mix up rules and masks. **Rules** are used with `--wordlist` mode; they take an existing word (like "password") and change it (e.g., to "Password123"). **Masks**, which we will cover later, are for pure brute-force attacks where you define a pattern from scratch (e.g., `?u?l?l?l?d?d?d?d` for a capital letter, three lowercase, and four digits).

We have done 3 sets of rules. Toggle is the name that we will use on john to modify the wordlist. Copy that and paste it at the end of the file john.conf.

The location of the config is at **/etc/john/john.conf** , open it with sudo command and nano editor.

```
sudo nano /etc/john/john.conf
```

The hash for this attack will be : `a87ec84ed190089d169e7146e8b6683a`

Ok so on the list rules, the option **T0T1** changes the case of two first letters, then the raw with **T1T2** will change again the case of the second and third character of the word in the wordlist. If you want to add more you can add T0T1T2T3 and so on it will change the word and make it with Uppercase letters.

On the Double List Rule, d is for duplicating the word and p3 is for appending duplicated word 3 times. The rule reverse is for reversing the word.

We want only the first rule in this case and the command to modify that wordlist with the custom rule that we created is :

```
john --rules=Toggle --wordlist=wordlist.txt --stdout
```

![](https://cdn.cyberranges.com/public/user/625e60b5574e500007c934e8/8d9ae719_wordlistoutputwithcustomrules.png)

Option **--rules** is for specifying the rule you want to use and **--stdout** is for outputting candidate passwords on the screen.

Then you can just use the attack with the one below:

```
 john --format=raw-md4 hash.txt --rules=Toggle --wordlist=wordlist.txt 
```

Good it cracked as in the image

![](https://cdn.cyberranges.com/public/user/625e60b5574e500007c934e8/fcf306e2_wordlistmodewithcustomrule.png)

> |   |   |
> |---|---|
> ||**Reflection Point:** Based on a known password policy (e.g., "must end with a 4-digit year"), how would you construct a new custom rule in `john.conf` to target it?|

_Model Answer: I would create a new rule section, for example, `[List.Rules:AppendYear]`. Inside it, I would define rules that append common years, like `$[1]$[9]$[9]$[0-9]` to append years from 1990-1999 and `$[2]$[0]$[0-2]$[0-9]` for years 2000-2029. This creates a targeted and efficient rule for that specific policy._

Having explored attacks based on manipulating word lists, we now turn to a more comprehensive method. Incremental Mode operates as a brute-force attack, systematically trying all possible character combinations instead of relying on a predefined list.

## **INCREMENTAL CRACK MODE**

This is the most powerful crack mode in John and is also called a brute-force attack. It tries all possible character combinations, but this can take a very long time. To make it faster, we need to tell John what kind of characters to try.

We can use a pre-defined mode or a custom mode. So if we run the attack like the command below, john will use incremental mode from john.conf file which is located in **/etc/john/john.conf.**

```
john --incremental --format=raw-sha256 hash.txt
```

The table below will give information for the options we should use in incremental mode.

|   |   |   |   |
|---|---|---|---|
|Option|Command usage|Password length|Description|
|ASCII|john --incremental=ascii|0 - 13|all 95 printable ASCII characters|
|ALPHA|john --incremental=alpha|1 - 13|all alpha characters|
|DIGITS|john --incremental=digits|1 - 20|all numerical digits|
|ALNUM|john --incremental=alnum|1 - 13|all 62 alphanumeric characters|
|LANMAN|john --incremental=lanman|0 - 7|all LM characters for all encoding|

if we specify one of these options in the attack we can get the right password cracked. Let's guess the password may be only numerical digits.

We should use the option **john --incremental=digits** because it will be the best option for a numerical password.

The hash for this mode will be : `0DF46BA33070A10203189C4C22AF8EBE126DA90FC2191C23510F4C9ACEDCDAF3`

So the final command we will use to see the power of this mode is as below:

```
john --incremental=digits --format=raw-sha256 hash.txt
```

Alright it's cracked and we see that the password has only numbers, if we would have used other options like ascii/alpha it will not work and the attack will not be successful. We should be very precise with the option we use to attack if we want to be successful.

![](https://cdn.cyberranges.com/public/user/625e60b5574e500007c934e8/c3571d94_incrementalmode.png)

The pre-defined incremental modes are effective for common character sets. To handle more specific password patterns, we will now learn how to create and apply a custom charset.

### **INCREMENTAL CRACK MODE WITH CUSTOM CHARSET**

In other cases, we can use a custom charset instead of the built-in charset from the table above. We should create it and give the characters we think to make the charset very powerful.

First, the command we will use is giving the range of characters we want to use :

```
echo ":abcdefghijklmnopqrstuvwxyz0123456789" > ~/.john/john.pot
```

So we are putting all lowercase characters and numbers. This means that the custom charset range for crack will be only for the passwords that are lowercase and numbers.

![](https://cdn.cyberranges.com/public/user/625e60b5574e500007c934e8/b1a008d2_putcharsetinjohnpotfile.png)

Put the hash for this type of the attack in the hash.txt: `f16b9bf85748fdf2f8aea1c789b4cb5e39d54581d9619c4b78d55cdc721e490d9f46be2f1e992b5a9180ed3c357e5563e79360f081b7e93dd7dc8806fd896452`

For generating the charset we will use the command below :

```
john -make-charset:~/customCharset.chr
```

So john takes the file we did with the echo command and generates a charset.

After you do this, list the content with the ls command and you will see a file named customCharset.chr like we gave in the command above.

![](https://cdn.cyberranges.com/public/user/625e60b5574e500007c934e8/b99e97dc_generatecharset.png)

We should put this filename inside john.conf file. Let's go and open with editor nano like this :

```
sudo nano /etc/john/john.conf
```

Scroll down until you see the incremental mode written there.

![](https://cdn.cyberranges.com/public/user/625e60b5574e500007c934e8/6064a1f8_incrementalcustom.png)

Now you should paste the following format for the charset in john.conf file.

```
[Incremental:Custom1]
File = /home/kali/customCharset.chr
Minlen = 0
Maxlen = 10
CharCount = 36
```

Make sure you remember the name you are putting after the part Incremental: so Custom1 will be the name we will use now with john's command. Incremental is the mode and :Custom1 is the name we will use in the attack command, File = path/of Charset should be filled with custom charset path and name.

Minlen is the minimum length of the password and Maxlen is the maximum length of a password, in this case, is 10.CharCount is the number of all the letters we will use for cracking. If you see in the above image when generating a custom charset it says 36 characters are written in the charset file.

Save the nano editor and go now with the attack command :

```
john --incremental:Custom1 --format=raw-sha512 hash.txt
```

You see the difference in the option --incremental:Custom1, Custom1 is the name we have saved in john config file. So the attack is going to be from the charset file we have created in directory **/home/kali/customCharset.chr**.

This attack may take 3 minutes, it depends really on how long is the password.

![](https://cdn.cyberranges.com/public/user/625e60b5574e500007c934e8/dc2882d1_customcharsetincremental.png)

> |   |   |
> |---|---|
> ||**Reflection Point:** How does creating a custom charset provide a significant advantage over using one of the default incremental modes like `Alnum` or `ASCII`?|

_Model Answer: A custom charset drastically reduces the keyspace that John has to test. Instead of trying all 95 printable ASCII characters for every position, a targeted charset (e.g., lowercase and numbers only) eliminates millions or billions of unnecessary combinations. This dramatically speeds up the cracking process, making it feasible to crack longer passwords in a reasonable amount of time._

While the brute-force approach of Incremental Mode is thorough, it can be time-consuming. We will now shift to Mask Mode, a faster method that is highly effective when you can define a specific pattern for the password.

## **MASK CRACK MODE**

Mask attack mode is replacing somehow the brute force and is fast enough if you guess it right.

A mask contains :

-**Static letters**

-**Placeholders ->** means the range ( ? sign )

Let's say we have a mask like this **: ?l** , this means only lower-case ASCII letters. If is ?d means only digit numbers.Information below can let use understand better :

- **?l ->** lower-case ASCII letters
    
- **?u** -> upper-case ASCII letters
    
- **?d** -> digits
    
- **?s** -> specials (all printable ASCII characters not in **?l**, **?u** or **?d**)
    
- **?B** -> all 8-bit (0x80-0xff)
    
- **?b** -> all (0x01-0xff) (the NULL character is currently not supported by core).
    
- **?h** -> lower-case HEX digits (0-9, a-f)
    
- **?H** -> upper-case HEX digits (0-9, A-F)
    
- **?L** -> lower-case non-ASCII letters
    
- **?U** -> upper-case non-ASCII letters
    

We can form a mask with this information and if we guess that the password is only digits we know that the mask we should use is ?d.

So if we have a password of 10 characters we should make a mask as follows: ?d?d?d?d?d?d?d?d?d?d means 10 placeholders and **d** for digits. Every character of the password will be brute-forced from the ?d mask until it finds the right number.

The hash we will use in this mode : `b72d65e108a6027d60c70a41e111d910`

To attack with the mask the following command is useful:

```
john --mask='?d?d?d?d?d?d?d?d?d?d' --format=ripemd-128 hash.txt 
```

We have used **--mask** option for specifying the mask mode to be launched. Paste the command above and wait for a few seconds until it cracks.

![](https://cdn.cyberranges.com/public/user/625e60b5574e500007c934e8/31f644fb_maskattack.png)

## **CRACK USER HASH**

To crack a hash of a user in Linux systems, we should just copy the hash that can be found to /etc/shadow file. In this case, I have already put a file on the location /home/kali named **user.txt.**Mostly the format of users in Linux are in bcrypt format.

The command we will use for this is :

```
john --wordlist=rockyou.txt --format=bcrypt user.txt
```

![](https://cdn.cyberranges.com/public/user/625e60b5574e500007c934e8/8c7bb137_usercrack.png)

Press **q** to pause the cracking process and stop it. If you want to go where you were just type the following command :

```
john --restore
```

Just wait until it cracks it, it might take 2 minutes because we are using a rockyou.txt file which is a large file and has many passwords inside.

![](https://cdn.cyberranges.com/public/user/625e60b5574e500007c934e8/e9e2a96e_johnrestore.png)

### **CRACKING MULTIPLE FILES**

To crack multiple files john has syntax as follows: **john [File1] [File2]**

In case you have two files and want to crack them together at the same time we should use the syntax above.

I'm giving 2 hashes which are both md5 format.

hash 1 : `361519f98f2c121f3abd457adc415ad9`

hash 2 : `ad92694923612da0600d7be498cc2e08`

Put hash 1 in a file hash1.txt and put hash 2 in a file hash2.txt.The command to crack both files is simple:

```
john --wordlist=rockyou.txt --format=raw-md5 hash1.txt hash2.txt
```

In the results, you will see the first hash cracked which is above the second hash cracked. You can verify also with the show option.

```
john --show --format=raw-md5 hash1.txt hash2.txt
```

Good both hashes are cracked as shown in the image.

![](https://cdn.cyberranges.com/public/user/625e60b5574e500007c934e8/3500d09c_johnmulticrack.png)

## **CONCLUSION**

In this scenario, you got hands-on with the core features of John the Ripper. You started with the basics by using Single Mode to quickly crack passwords based on usernames, then moved up to Wordlist Mode, where you learned to make your guesses smarter with both built-in and custom rules. Finally, you explored the brute-force options, seeing how to go from a broad Incremental attack to a much faster, targeted Mask attack. The main takeaway is that password cracking is more about strategy than just raw power. Knowing a little about your target helps you choose the right mode, which can save you a massive amount of time. This is a crucial skill for testing how strong an organization's passwords really are and proving why weak password habits are a major security risk.