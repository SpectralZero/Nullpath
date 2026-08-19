## **INTRODUCTION**

Password cracking is a fundamental skill in penetration testing and security auditing, used to test password strength and recover access to systems. **Hashcat** is a premier tool for this purpose, offering multiple attack modes and support for over 350 hash algorithms. By completing this lab, you will gain hands-on experience applying five of its core attack methods: Wordlist, Combinator, Brute-Force (Mask), Hybrid, and Rule-Based. The outcome will be the ability to effectively configure and execute these varied attacks to recover passwords from common hash types.

Features of Hashcat:

- Crack multiple hashes at the same time
    
- Support for over 350 hash types
    
- Utilize multiple devices (CPU, GPU, etc.) in the same system
    
- Session support for pausing and resuming cracking jobs
    
- Built-in benchmarking system
    
- Cross-platform availability (Linux, Windows, macOS)
    

> |   |   |
> |---|---|
> ||**Key Point: CPU vs. GPU Power**|
> 
> While Hashcat can run on a CPU, its true power is unlocked with GPUs. The parallel processing architecture of GPUs is ideal for the repetitive, brute-force nature of password cracking, allowing for billions of guesses per second compared to millions on a CPU.

## **LAB ACCESS GUIDELINES**

To support the completion of this scenario, you are provided with a Kali VM.

Browser-based access is provided via the ssh service for web shell.

|   |   |   |   |
|---|---|---|---|
|**VM**|**IP**|**Username**|**Password**|
|Kali|192.168.125.199|rangeadmin|password_CR1|

For VPN access steps see the Rules section.

## **HASHCAT USAGE**

Before executing complex cracking techniques, it's essential to understand the tool's fundamental commands. This initial exploration builds a foundational knowledge of Hashcat's syntax and capabilities, which is needed for configuring attacks correctly.

Log in to the kali machine and with ssh service. Make sure you are in the **/home/kali** path because here are all the wordlists that we will use for the cracking process if it's needed from the attack mode.

Let's begin with the usage of hashcat, to search for more options use the command below:

```
hashcat --help
```

The help option will give the output of the most useful options to use when you crack the hash. Then you will see hash modes help, client features help, format output help, attack modes help, charset built-in help, device types help.

Some basic options which may be helpful before you start cracking are :

|   |   |   |
|---|---|---|
|Options|Description|Hashcat Command Example|
|--version|prints the version of the tool|hashcat --version|
|--keep-guessing|keeps guessing the hash after it has been cracked|hashcat -m hash type -a attack mode hash.txt --keep-guessing|
|-m|specifies the hash type|hashcat -m 0|
|-a|specifies the attack mode|hashcat -a 1|
|-o|saves the results|hashcat -m 0 -a 1 hash.txt -o crackedHash.txt|
|--identify|identifies the has type inside the file that you put the hash|hashcat --identify hash.txt|
|--example-hash|gives examples of how different type hashes looks like|hashcat --example-hash|

While you are attacking you may see this in hashcat tool like the image below, just type **s** for status to update it manually or add **--status** option in the command so it can update it automatically.

![](https://cdn.cyberranges.com/public/user/624ffaf8574e500007c90709/80114da8_runningoptions.png)

s -> status of the attack

p -> is for pause the attack

b -> bypass means skip the current attack and go to the next attack

c -> checkpoint stop feature

f -> finish directly the attack even if it's not getting any successful attempt

q -> quit the attack

## **WORDLIST ATTACK MODE**

Starting with a straightforward method helps to understand Hashcat's basic operation. A wordlist attack is a foundational technique where the tool checks passwords from a predefined list, making it a common first step in password recovery.

We will start with the wordlist attack mode which is represented with the -a option and value 0.

The hash for the first mode is `80a19f669b02edfbc208a5386ab5036b`

Try to identify it first and put it in a file called hash.txt. We want to identify it so as to correctly configure the right hash type when trying to crack it

with hashcat.

![](https://cdn.cyberranges.com/public/user/624ffaf8574e500007c90709/105c34bc_identifiedhash.png)

Most of the time the first result will be the identified hash but not always. So in our case it is the second, the md5 hash with the index **0**.

The command for cracking the hash is as below:

```
hashcat -m 0 -a 0 hash.txt wordlist.txt
```

Option -m means the hash type and 0 represents md5 hash. In other words, we are giving orders to hashcat to crack the md5 hash that is inside of hash.txt with the wordlist.txt file that contains passwords. In option -a we have used value 0 to do this attack successfully because represents the attack mode with a wordlist.

![](https://cdn.cyberranges.com/public/user/624ffaf8574e500007c90709/b2d7b6bc_hashcracked.png)

In the output screen after the process finishes, we see the status telling us is cracked, the hash mode and the target hash, when it started, and how much time can be estimated for the process to finish, guess base defines the file wordlist we are using. Progress is also important because if it ends with success is like the image above 100% number.

**Note 1**: I have covered the password we cracked so you can do the cracking process by yourself and see the output.

**Note 2**: If you use other values like -a 3 the attack will not work because every mode has its own configuration of the syntax that should be used. If you do again the attack with the same command it will not show anything because we already have cracked it. There is a command to show the password in case you haven't output the result saved in some file or you have cleared the terminal.

Command to show the cracked hash :

```
hashcat -m 0 hash.txt --show
```

![](https://cdn.cyberranges.com/public/user/624ffaf8574e500007c90709/b0b4e0ae_showoption.png)

> |   |   |
> |---|---|
> ||**Key Point: The hashcat.potfile**|
> 
> The `hashcat.potfile` is Hashcat’s database for cracked passwords. Once a hash is cracked, the result is stored here, and Hashcat will not attempt to re-crack it unless the potfile is deleted or ignored using `--potfile-disable`. This explains why re-running a successful command shows no output.

> |   |   |
> |---|---|
> ||**Reflection Point:** Why is the `--identify` command a crucial first step before launching a cracking attack?|

_Model Answer: The_ `--identify` _command is crucial because providing the correct hash type (_`-m`_) is mandatory for Hashcat to work. Different hashing algorithms produce outputs that can look similar but are fundamentally different. Using the wrong hash mode will cause the attack to fail, as Hashcat would be comparing its generated hashes against the target using the wrong algorithm._

## **COMBINATOR ATTACK MODE**

Having successfully cracked a hash using a single wordlist, this next method explores how to combine two different wordlists to expand the search space. Passwords are often created by joining two common words or phrases. The combinator attack addresses this by systematically combining entries from two separate wordlists, expanding the potential password candidates beyond what a single list can offer.

Combinator attack mode is a combination of two wordlists/dictionaries (dictionary1.txt and dictionary2.txt) files.

The hash that will use for this mode is: `848315cad70792529a7fe975b91ace77`

Let's put this hash in **hash.txt** file.

The command for this attack is like below :

```
hashcat -m 0 -a 1 hash.txt dictionary1.txt dictionary2.txt -j '$-' -k '$!'
```

In option **-a** we have used value **1** that represents combinator attack mode.

We are using again md5 hash in this case but we are adding two dictionaries with passwords that will combine in the attack and find the password.

Option j is called the left rule and option k is called the right rule.

|   |   |   |
|---|---|---|
|Short Option|Long Option|Description|
|-j|--rule-left=Rule|Single rule applied to each word on the left dictionary|
|-k|--rule-right=Rule|Single rule applied to each word on the right dictionary|

We should understand that from rule **-j** **'$-'** the sign **'$-'** we have used in above command, the **$** means the **placeholder** and the **dash** after the dollar sign means that a **-** (dash) will be added on the left dictionary. If we have a word **black** on dictionary1.txt, the dash after the placeholder will be added and the output will be **black-**

The other option **-k '$!**', the dollar sign again is the placeholder and the exclamation will be added in the right dictionary or the second one in our case. If we have a word **bike** on dictionary2.txt it will become **bike!** in our case because the rule is **$!.**

> |   |   |
> |---|---|
> ||**Watch out for this: Shell Escaping**|
> 
> The single quotes in `'$-'` are for escaping the `$` in the Linux shell and are not part of the rule itself. The dollar sign is a special character in Bash, and without quotes, the shell would try to interpret it as a variable, breaking the command.

So the final output of those two rules j and k, will generate a word like this: **black-bike!**

Do the crack and the output should be as below:

![](https://cdn.cyberranges.com/public/user/624ffaf8574e500007c90709/3dd42494_crackedhash2.png)

## **BRUTE-FORCE ATTACK MODE**

This attack demonstrated how to join words from two lists. Now, we will shift to a method that does not rely on predefined dictionaries, but instead generates candidates based on specific character patterns. When password patterns are known but the specific characters are not, a wordlist attack is inefficient. The brute-force mask attack allows for a more targeted approach by generating candidates that conform to a specific structure, such as a set length composed only of numbers.

Usually a brute force attack is executed by trying all combinations from a given keyspace. However, the implementation in hashcat is more specific and is referred to

as mask attack which has advantages to the simple brute-force attack. The reason for choosing this is that we want to reduce the password candidate keyspace to a more efficient one. If we have an example of a password with 9 characters with a simple brute-force attack the time will be longer than with a mask attack which reduces the keyspace very much.

The hash we will use is : `5f6121bc06e18e209920d57d2f16b17cc82dfc2ade1d375d6951b99c65d1b89d`

Identify it since is longer than other hashed and don't forget to change the -m option as below because we have another type of hash in hand.

![](https://cdn.cyberranges.com/public/user/624ffaf8574e500007c90709/8a2251ea_identifiedhash2.png)

The command to do a mask attack in brute-force mode is:

```
hashcat -m 1400 -a 3 hash.txt ?d?d?d?d?d?d?d
```

In option -a we have used value 3 to do this attack successfully because it represents the brute-force attack mode.

The value 1400 is the sha256 hash type and if you see it on the help output of hashcat you can find it there also.

In the Brute-force mask attack, for each position of the generated password candidates, we need to configure a placeholder. If a password we want to crack has the length 7, our mask must consist of 7 placeholders. A placeholder can be either a custom charset variable, a built-in charset variable, or a static letter. A variable is indicated by the **?** letter followed by one of the built-in charset (l, u, d, s, a).

We have a table for built-in charset below to understand better:

|   |   |
|---|---|
|Built-in Charset|Characters Represented|
|?l|abcdefghijklmnopqrstuvwxyz|
|?u|ABCDEFGHIJKLMNOPQRSTUVWXYZ|
|?d|0123456789|
|?h|0123456789abcdef|
|?H|0123456789ABCDEF|
|?s|«space»!"#$%&'()*+,-./:;<=>?@[\]^_`{\|}~|
|?a|?l?u?d?s|
|?b|0x00 - 0xff|

So every placeholder has its own meaning. We have used the command above ?d which from the table means only numbers. The other ones are ?l only for lowercase letters, ?u for uppercase letters, ?h for numbers and lowercase letters, ?s for special symbols/signs.

We can say from the command above we have used 7 times the placeholder **?d**. This means we are giving an order to hashcat to do mask attack brute-force with only numbers and

we guess that the password may be 7 characters and only numbers. You already have cracked it and you can see that the password is successfully found in a very short time if we use mask attack and guess the characters very well.

If we have a password that consists of number + uppercase letters + lowercase letters, we should give many different placeholders combined example ?d?u?l.

![](https://cdn.cyberranges.com/public/user/624ffaf8574e500007c90709/ce87b588_maskattack.png)

> |   |   |
> |---|---|
> ||**Easy to Confuse: Mask Attack vs. Simple Brute-Force**|
> 
> A simple brute-force attack tries every possible character combination up to a certain length, which is incredibly time-consuming. A **Mask Attack** is a targeted brute-force where you define a pattern (the "mask"). For example, if you know a password is 8 characters, starts with a capital letter, and ends with two digits, your mask might be `?u?l?l?l?l?l?d?d`. This drastically reduces the keyspace compared to trying all 8-character combinations.

Let's try and see another option that will define custom charset, not built-in charset.

Hashcat has four command-line parameters to configure four custom charsets.

```
--custom-charset1=CS
--custom-charset2=CS
--custom-charset3=CS
--custom-charset4=CS
```

The following commands all define the **same** custom charset that consists of the chars “abcdefghijklmnopqrstuvwxyz0123456789”

```
-1 abcdefghijklmnopqrstuvwxyz0123456789
-1 abcdefghijklmnopqrstuvwxyz?d
-1 ?l0123456789
-1 ?l?d
-1 loweralpha_numeric.hcchr
```

The following command defines a charset that consists of the chars “0123456789abcdef”:

```
-1 ?dabcdef
```

The following command defines a full 7-bit ASCII charset (aka “mixalpha-numeric-all-space”):

```
-1 ?l?d?s?u
```

Let's guess that the password may be 5 characters and only numbers. We will use option -1 for building custom charset 1.

Since we know already that lowercase is -l and -d for numbers we can say that ?l?d can cover characters aaaaa-99999 since we are guessing 5 characters password which means we have to be right that the password should be between this range (aaaaa-99999).

So before we go to the command the hash we will use is: `90AC70CB3E4F90B3CE7999BE95BFF79E`

Identify the hash.

Let's build the command as below:

```
hashcat -m 1000 hash.txt -a 3 -1 ?l?d ?1?1?1?1?1
```

We should understand that the -1 option is for the custom charset and ?l?d is for the range of the mask in this case only lowercase and numbers, then ?1?1?1?1?1 represents the characters of password should be non more than 5. So for every character, the mask will attack and try all the lowercase letters and numbers like 5 times. If we guess that password might be longer we should change ?1 and make it 8 times meaning 8 characters long (?1?1?1?1?1?1?1?1).

Crack the hash as the image below :

![](https://cdn.cyberranges.com/public/user/624ffaf8574e500007c90709/ae8e98b9_customcharset.png)

> |   |   |
> |---|---|
> ||**Reflection Point:** How does using a custom charset (`-1 ?l?d`) in a mask attack improve efficiency compared to a broader built-in charset like `?a`?|

_Model Answer: A custom charset significantly reduces the keyspace. The mask_ `?1?1?1?1?1` _with_ `-1 ?l?d` _tells Hashcat to only try lowercase letters and digits (36 possibilities per position). Using_ `?a?a?a?a?a` _would tell it to try all lowercase, uppercase, digits, and special symbols (95+ possibilities per position). This makes the custom charset attack exponentially faster by eliminating millions of unlikely combinations._

## **HYBRID ATTACK MODE**

After using a mask to define a precise keyspace for a brute-force attack, we will now look at a hybrid method that combines the strengths of both wordlist and brute-force techniques. Many passwords consist of a common word followed by a predictable sequence, like a year or series of numbers. A hybrid attack efficiently targets these by combining a wordlist with a brute-force mask, appending patterned characters to each dictionary entry.

The hybrid mode means that we will attack with brute force and a wordlist both, it's a bit like a combinator attack. The full brute-force keyspace is dependent on the words of the dictionary. This is the reason why is called hybrid. In our case the dictionary we will use is **hybrid.txt.**

Let's take an example: we have a dictionary that contains the following words: hacker, hack, howtohack, etc... After you give the command in hashcat ?d?d?d the result will be hacker000,hacker001,hacker002 and so on hack000, hack001, hack002 ...etc because 3 placeholders ?d means 3 characters only numbers that will be added after every word that the wordlist file may have.

Let's crack this hash: `3cfb29cd6886b3357cb3a0b87392598639119ef5`

Identify and attack it.

![](https://cdn.cyberranges.com/public/user/624ffaf8574e500007c90709/5c0f1265_identified3.png)

The command to attack a hash with the hybrid mode is below :

```
hashcat -m 100 hash.txt -a 6 hybrid.txt ?d?d?d?d
```

The value 100 represents the sha1 hash type and for this mode -a 6 is used to work. Use the hybrid.txt wordlist and the other ones are placeholders that will modify the passwords in the hybrid text file.

Crack it and the result should be like below :

![](https://cdn.cyberranges.com/public/user/624ffaf8574e500007c90709/e3854128_hybridattackmode.png)

## **RULE-BASE ATTACK MODE**

The hybrid attack showed the effect of appending a simple pattern to dictionary words. This next attack expands on this by applying a set of complex manipulations to each word from a list, creating more sophisticated password candidates. Password creation often involves more than just appending characters; users might capitalize letters, substitute symbols, or reverse words. A rule-based attack provides a powerful way to simulate these common manipulations by applying a set of predefined transformations to each word in a dictionary.

The rule-base attack can be more efficient because it's more sophisticated. This mode uses a randomly generated rule file or an existed rule file from the hashcat rules folder.

I'm going to use an existed file called best64.rule for this attack. The hash we will use: `3E656422624117B8CD6BF8A5A8B8324C`

Identify the hash with --identify option of hashcat.

The command for cracking this is :

```
hashcat -m 1000 -r /usr/share/hashcat/rules/best64.rule hash.txt /usr/share/wordlists/rockyou.txt --debug-mode=1 --debug-file=matched.rule --potfile-disable --force
```

So we are using the hash type value 1000 which means is an NTLM hash and we have put rockyou file as a wordlist in this case and its full location /usr/share/wordlists/rockyou.txt.

**--potfile-disable** is an option that will order hashcat to not save the hash in the potfile. Potfile is a file that saves every hash that has been successfully cracked.

If you want to see the cracked hash of the previous attack, type: `cat ~/.hashcat/hashcat.potfile` and see the hash and password that was cracked in the format **hash:password**.

The option **--force** can ignore any warning message and force the tool to do the crack.

Option **-r** will specify the rule file we will use to attack the hash.txt file.

If you want to see more rules you can type `ls -la /usr/share/hashcat/rules/`.

An option like **--debug-file** will let you know which rule successfully cracked the hash. **--debug-mode** defines the debug mode which by default is set to 4.

![](https://cdn.cyberranges.com/public/user/624ffaf8574e500007c90709/5e096672_rulebaseattack.png)

So from the image above we see that the guess mode is set to the best64.rule file as we gave the order in the command.

After you crack the NTLM hash you can cat the file **matched.rule** like this**: cat matched.rule** and you can see that a variable $ and a number are shown which means the best64.rule has used this rule to crack the hash.

![](https://cdn.cyberranges.com/public/user/624ffaf8574e500007c90709/9b8d29c6_matchedrule.png)

From the image we see that $4 is the rule that has done the process and this means that a password from rockyou txt file was familyisimportant and the variable $ has added the number 4 to the end of the password so the final result is: familyisimportant4. That's the power of the rules.

I'm listing also some of the rules and their meaning.

|   |   |   |   |
|---|---|---|---|
|Rule [Example]|Description|Input Word  <br>[Example]|Output Word  <br>[Example]|
|l|lowercase all letters|h@cK3r|h@ck3r|
|u|uppercase all letters|h@cK3r|H@CK3R|
|c|Capitalize the first letter and  <br>lower the rest letters|h@cK3r|H@ck3r|
|C|Lowercase the first letter and  <br>capitalize the rest|h@cK3r|h@CK3R|
|r|reverse entire word|h@cK3r|r3Kc@h|
|d|duplicate entire word|h@cK3r|h@cK3rh@cK3r|
|$1|append number in the end|h@cK3r|h@cK3r1|
|^1|prepend a number to the front|h@cK3r|1h@cK3r|

You can read more about the rules here: https://hashcat.net/wiki/doku.php?id=rule_based_attack as it explains at tables the meaning of every rule.

> |   |   |
> |---|---|
> ||**Reflection Point:** How does a rule-based attack significantly expand the effectiveness of a wordlist like `rockyou.txt`?|

_Model Answer: A wordlist like `rockyou.txt` contains millions of common base passwords. A rule-based attack amplifies this by applying hundreds or thousands of transformations to each word. For example, the single word "password" can become "Password", "p@ssword", "password123", "drowssap", etc. This creates billions of likely password candidates from a single dictionary, dramatically increasing the chance of a successful crack._

### **Bonus Section**

With an understanding of several core attack modes, this final exercise will apply these skills to crack multiple hashes of a different type, demonstrating how to handle more complex scenarios.

Crack 3 hashes inside a file hash.txt.

hash 1 : `$2a$12$SGEbRO.XKiHnv4LYroGY3uAIjsKSPDYhsw51zmnDNWt6HICwYGufi`

hash 2 : `$2a$12$PFMm7DTXZ.3OisTtJJHEE.oJOzz4wNSRJYHjpvCHdzI76kVgPsNYq`

hash 3 : `$2a$12$Mw8DYuLquQsW.VvwYXA50.4VylO1tOMcP0f/Aj64b0EEm0Jg2WsLK`

If you do a quick search the above hashes are different from the hashes that we have used so this is a hash of Unix operating systems and you can understand from google results that this is bcrypt hash. How? Just search ''$2a$ hash type'' on google.

Let's do the command to understand what number is the hash type in hashcat :

`hashcat --help | grep -i bcrypt`

![](https://cdn.cyberranges.com/public/user/624ffaf8574e500007c90709/2e97d53d_helpandgrepoption.png)

Good now we know that 3200 is the right value so let's crack it.

```
hashcat -m 3200 -a 0 hash.txt /usr/share/wordlists/rockyou.txt --outfile-format=1,3 -o results.txt --status
```

I have used the **--outfile-format=1,3** option from the table below if you want to see the password in hex format. The output format has a table in the help option like below :

|   |
|---|
|Format|
|1.hash[:salt]|
|2.plain|
|3.hex_plain|
|4.crack_pos|
|5.timestamp absolute|
|6.timestamp relative|

The option **--status** will enable automatic update of the status screen.

Wait a few minutes and it will finish and will crack all of it. Find the results on the **results.txt** file.

To decode the hex format we use a command in kali :

```
echo "hexFormatHere" | xxd -p -r
```

Copy the first hex in the result.txt and paste it here like this :

```
echo "6368726973746f70686572" | xxd -p -r
```

And then replace the hex with the second hex of the second hash on results.txt and so on. You will manage to decode the hex format and find the passwords of 3 hashes as the image below.

![](https://cdn.cyberranges.com/public/user/624ffaf8574e500007c90709/ee5848c3_decodehex.png)

## **CONCLUSION**

In this lab, you have successfully used Hashcat to perform five different types of password cracking attacks: Wordlist, Combinator, Brute-Force (Mask), Hybrid, and Rule-Based. You have learned how to identify hash types, configure appropriate attack modes, and use features like wordlists, masks, and rules to efficiently recover passwords. These hands-on skills are critical for assessing password security and understanding the practical application of password recovery techniques in offensive and defensive security operations.