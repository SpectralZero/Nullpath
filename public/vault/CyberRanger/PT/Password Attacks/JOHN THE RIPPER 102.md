## INTRODUCTION

John the Ripper is a password cracking/recovery tool. Building on the foundational knowledge from John the Ripper 101, this scenario provides the practical skills to apply John the Ripper's password recovery capabilities against various protected file formats.

This scenario focuses on the `*2john` helper scripts located in `/usr/share/john`, which are essential for extracting password hashes from various file formats. The core methodology involves using a script to extract a hash, then using `john` to crack it. While numerous scripts are available, this lab will cover the following selection:

|   |   |   |
|---|---|---|
|File Category|Target Format(s)|Helper Script|
|Archives|.rar|rar2john|
|.zip|zip2john||
|.7z|7z2john.pl||
|Documents|.pdf|pdf2john.pl|
|.doc, .docx, etc.|office2john.py||
|.odt|libreoffice2john.py||
|Credentials|SSH Private Keys|ssh2john.py|
|Mozilla DB (key3.db)|mozilla2john.py||

By the end of this module, you will be able to apply a consistent two-step methodology to gain access to password-protected data, a necessary capability in penetration testing and digital forensics. This process involves using the specific `*2john` helper scripts located in `/usr/share/john`, such as `pdf2john.pl` and `rar2john`, to first extract the password hash from a target file and then use the core `john` tool with a wordlist to crack it.

## Lab Access Guidelines

To support the completion of this scenario, you are provided with a Kali VM.

Browser-based access is provided via the web service for GUI and ssh service for web shell.

|   |   |   |   |
|---|---|---|---|
|**VM**|**IP**|**Username**|**Password**|
|Kali|192.168.125.200|kali|password|

For VPN access steps see the Rules section.

## **PASSWORD-PROTECTED PDF FILE**

Password-protected PDF files are common, and gaining access often requires cracking the password. We will start with a password-protected PDF file named **sample_pdf.pdf** located on the Desktop. When you try to open it, it will prompt for a password; our objective is to recover it.

![Password prompt for PDF file](https://cdn.cyberranges.com/public/user/6268f09f574e500007cba9cf/b7e6ed38_popupmessage.png)

### Methodology

The process includes two primary steps:

1. **Hash Extraction:** Use the `pdf2john.pl` helper script to extract a crackable hash from the PDF file.
    
2. **Password Cracking:** Use the core `john` tool to crack the extracted hash.
    

### Hash Extraction

Let's put the methodology to use. Use the Perl script `pdf2john.pl` to process the target file and redirect the output hash into a text file.

```
perl /usr/share/john/pdf2john.pl sample_pdf.pdf > pdf_crack.txt
```

We’re using Perl since the script has a .pl extension, which means it’s written in Perl.

![Generating PDF hash with pdf2john](https://cdn.cyberranges.com/public/user/6268f09f574e500007cba9cf/240b4d7c_pdfhash.png)

### Password Cracking

Feed the generated hash file directly into `john`. The tool will cycle through its default modes (single, wordlist, incremental) to find the password.

```
john pdf_crack.txt
```

![Cracked PDF password with John the Ripper](https://cdn.cyberranges.com/public/user/6268f09f574e500007cba9cf/2055ec21_pdfcracked.png)

As shown in the above screenshot, the hash is cracked successfully, and we recover the password.

**Note: I have blurred the password so you can do it by yourself and submit the answer in the questions section.**

Once John successfully recovers the password, use it to open `sample_pdf.pdf` and verify access. The flag for this exercise is located within the document.

![Flag inside the unlocked PDF file](https://cdn.cyberranges.com/public/user/6268f09f574e500007cba9cf/5760aa83_flagpdf.png)

With the PDF's password recovered, we will now apply the same methodology to a password-protected RAR archive.

## **PASSWORD-PROTECTED RAR ARCHIVE FILE**

RAR archives are a common way to compress and protect files. Our next task is to crack a password-protected RAR file named **file.rar**, located on the Desktop. The methodology remains a two-step process: hash extraction followed by cracking. The `rar2john` script is designed for this purpose.

Use the `rar2john` script to process the archive and save the resulting hash to a file.

```
rar2john file.rar > crack_rar.txt
```

After we get the hash saved to `crack_rar.txt`, make sure the hash is inside the text file always.

For this exercise, crack the hash using the provided `wordlist.txt`. The `--wordlist` flag directs John to use a specific wordlist file for its attack. The location of the `wordlist.txt` is in the same Desktop folder.

![Generating RAR hash with rar2john](https://cdn.cyberranges.com/public/user/6268f09f574e500007cba9cf/51b52be1_rarhash.png)

The command for cracking will be as below:

```
john --wordlist=wordlist.txt crack_rar.txt
```

Once cracked, the password can be used to extract the contents of `file.rar`.

![Cracked RAR password with John the Ripper](https://cdn.cyberranges.com/public/user/6268f09f574e500007cba9cf/1a7e31a9_rarcrack.png)

Now that we have cracked the RAR file, let's apply the same process to a ZIP archive.

## **PASSWORD-PROTECTED ZIP ARCHIVE FILE**

Similar to RAR, ZIP is a widely used archive format that supports password protection. The file we will crack is **file.zip**, located on the Desktop. The methodology stays consistent; we will be using the `zip2john` script for this format.

Generate the hash of the file using `zip2john` and save the output.

```
zip2john file.zip > zip_crack.txt
```

Use John with the provided wordlist, `wordlist.txt`, to recover the password.

```
john --wordlist=wordlist.txt zip_crack.txt
```

The hash is cracked and we get the password.

![Cracked ZIP password with John the Ripper](https://cdn.cyberranges.com/public/user/6268f09f574e500007cba9cf/ef9994af_zipcracked.png)

> |   |   |
> |---|---|
> ||**Reflection Point:** What is the common pattern in the commands used to crack the PDF, RAR, and ZIP files?|
> 
> _Model Answer: All three follow a two-step process: first, use a specific `*2john` script (like `pdf2john.pl` or `zip2john`) to extract the hash and save it to a file. Second, use the main `john` command with a wordlist to crack the hash file. The only thing that changes is the name of the helper script._

We've seen how to crack archive files. Now let's apply this process to a different kind of target: a password-protected SSH key.

## **SSH KEY - PASSPHRASE CRACKING**

When generating SSH keys, it’s common to add a passphrase for an extra layer of protection in case the private key is ever compromised. Our goal is to crack the passphrase for the private SSH key, **id_rsa**, located in the default **/home/kali/.ssh/** directory.

![Location of the id_rsa SSH key](https://cdn.cyberranges.com/public/user/6268f09f574e500007cba9cf/c4e2c9bd_sshlocation.png)

Use the `ssh2john.py` script to generate the hash. Note the use of `python3`.

```
python3 /usr/share/john/ssh2john.py /home/kali/.ssh/id_rsa > sshkey_crack.txt
```

Now, use `john` with the specified wordlist (`wordlist2.txt`) to recover the passphrase.

```
john --wordlist=wordlist2.txt sshkey_crack.txt
```

> |   |   |
> |---|---|
> ||**Key Point: Wordlist Selection is Crucial**|
> 
> The success of a wordlist attack depends entirely on whether the password exists in the list you provide. In this case, using `wordlist2.txt` is required because the correct password is in that specific file. In a real engagement, you would choose or create wordlists based on intelligence gathered about the target.

![Cracked SSH key passphrase with John the Ripper](https://cdn.cyberranges.com/public/user/6268f09f574e500007cba9cf/73d84d1c_sshkeycrack.png)

Once the passphrase is recovered, it can be used to authenticate with the key.

```
ssh -i ~/.ssh/id_rsa kali@127.0.0.1
```

Now that the SSH key has been cracked, let's look at another common file type: a password-protected Word document.

## **PASSWORD-PROTECTED WORD DOCUMENT**

Microsoft Word documents (.doc) can also be password-protected. We have a protected Word document named **document.doc** in the desktop directory. The script needed for this format is `office2john.py`.

Use the `python3` interpreter to run `office2john.py` against the target document and save the hash.

```
python3 /usr/share/john/office2john.py document.doc > document_crack.txt
```

Use John and the appropriate wordlist, `wordlist2.txt`, to crack the extracted hash.

```
john --wordlist=wordlist2.txt document_crack.txt
```

![Cracked Word document password with John the Ripper](https://cdn.cyberranges.com/public/user/6268f09f574e500007cba9cf/fa38e885_doccracked.png)

We have successfully cracked it! The recovered password can be used to open the `document.doc`.

Cracking a Microsoft Word document was successful. Now, let's see how to handle a similar file from LibreOffice, which requires a different script.

## **PASSWORD-PROTECTED LIBRE OFFICE DOCUMENT**

LibreOffice documents use the .odt extension and require their own script for hash extraction. There’s a file named **document.odt** on the desktop that is password-protected. The script we must use for this file is `libreoffice2john.py`.

> |   |   |
> |---|---|
> ||**Easy to Confuse: `office2john` vs. `libreoffice2john`**|
> 
> It's common to think that one script might handle all "office" documents. However, Microsoft Office (.doc, .docx) and LibreOffice (.odt) use different encryption schemes. Always match the script to the specific file format; using `office2john.py` on an `.odt` file will fail.

Generate the hash using the correct script.

```
python3 /usr/share/john/libreoffice2john.py document.odt > libreoffice_crack.txt
```

Now just crack it with the `wordlist2.txt` file.

```
john --wordlist=wordlist2.txt libreoffice_crack.txt
```

Good, now we have the password. Use the recovered password to successfully open the `document.odt` file.

![Cracked LibreOffice document password with John the Ripper](https://cdn.cyberranges.com/public/user/6268f09f574e500007cba9cf/e3dfc220_libredofficecracked.png)

> |   |   |
> |---|---|
> ||**Reflection Point:** Why is it important to identify the exact file format before selecting a `*2john` script?|
> 
> _Model Answer: Different file formats, even if they seem similar (like .doc and .odt), use unique encryption methods. The `*2john` scripts are specifically coded to understand and extract the hash from one particular format. Using the wrong script will result in an error or an invalid hash, causing the cracking attempt to fail._

After cracking two office documents, let's go back to archive files and crack a 7-Zip file.

## **PASSWORD-PROTECTED 7-ZIP**

7z extension files are compressed archives, similar to ZIP and RAR files. We have an encrypted file named **file.7z** on our desktop. The objective is to recover the password for this archive. Cracking .7z archives requires the `7z2john.pl` Perl script to extract the hash.

Use the script to extract the hash.

```
perl /usr/share/john/7z2john.pl file.7z > 7Zip_crack.txt 
```

Use John with the specified wordlist, `wordlist2.txt`, to crack the hash.

```
john --wordlist=wordlist2.txt 7Zip_crack.txt 
```

![Cracked 7-Zip password with John the Ripper](https://cdn.cyberranges.com/public/user/6268f09f574e500007cba9cf/0fd86e3e_7zipcrack.png)

So far, we've cracked files and archives on the file system. Now let's use the same skills to crack something different: a master password from a Mozilla browser database.

## **MOZILLA BROWSER DATABASE CRACKING**

Mozilla Firefox can save usernames and passwords, which can be protected with a master password. This master password hash is stored in a database file named **key3.db** in older versions of Firefox. Our final task is to find this file and crack the master password.

**NOTE:** This technique is only effective on older Firefox versions (55.0 and earlier). Modern versions of Firefox do not use the `key3.db` file in the same way.

A master password has already been set; you just need to find the database file. The database is typically located within the user's Firefox profile directory. Use the `find` command to search the home directory.

```
find ~ -ls 2>/dev/null | grep -i mozilla | grep key 
```

![Finding Mozilla key3.db file](https://cdn.cyberranges.com/public/user/6268f09f574e500007cba9cf/c01eb2f0_mozillakeysfound.png)

The image above shows two files, `key3.db` and `key4.db`. We are interested in `key3.db`. For ease of use, copy the `key3.db` file to your working directory on the desktop.

```
cp ./.mozilla/firefox/c6dh0c9u.default/key3.db /home/kali/Desktop
```

After you have transferred the file to the desktop, list all the contents to confirm that the file was copied.

```
cd Desktop
ls -la
```

You will see `key3.db` is now in this directory, as shown in the image below.

![key3.db file copied to desktop](https://cdn.cyberranges.com/public/user/6268f09f574e500007cba9cf/499962d9_copiedtodesktop.png)

Use the `mozilla2john.py` script to generate the hash.

> |   |   |
> |---|---|
> ||**Watch Out for This: Python Version Incompatibility**|
> 
> The `mozilla2john.py` script is legacy code and is only compatible with Python 2. You must execute it using the `python2` command. Running it with `python3` will result in a syntax error, and the hash will not be generated correctly.

```
python2 /usr/share/john/mozilla2john.py key3.db > mozilla_crack.txt
```

Use John with the appropriate wordlist, `wordlist2.txt`, to recover the Master Password.

```
john --wordlist=wordlist2.txt mozilla_crack.txt 
```

![Cracked Mozilla master password with John the Ripper](https://cdn.cyberranges.com/public/user/6268f09f574e500007cba9cf/893b216e_mozillacrack.png)

## **CONCLUSION**

In this scenario, we saw that cracking different types of password-protected files follows the same simple, two-step pattern. First, we used a specific *2john helper script to rip the password hash out of the target file, whether it was a PDF, a ZIP archive, or even an SSH key. After that, we just fed that hash to John the Ripper and pointed it at a wordlist to find the password. The main takeaway is that this "extract and crack" method is a versatile and repeatable game plan. Once you nail this process, you have a reliable way to tackle almost any locked file you encounter, which is an incredibly practical skill for penetration testing and digital forensics.

There are very many supporting john's supporting scripts that we have not covered but the approach is relatively the same.