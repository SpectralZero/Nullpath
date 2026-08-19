## **INTRODUCTION**

Firmware images for devices like routers and IoT sensors can seem like a black box, but they often contain entire filesystems, configurations, and executable code. Being able to unpack and analyze these images is a key skill for finding vulnerabilities or hidden data. This scenario introduces Binwalk, the standard tool for automatically analyzing and extracting embedded files from a single binary. You will practice using it to look inside a firmware image, identify its components, and pull them out for further inspection.

## **LAB ACCESS GUIDELINES**

To support completion of this scenario, you are provided with an analyst VM.

Browser based access is provided ssh service for webshell.

|   |   |   |   |
|---|---|---|---|
|**VM**|**IP**|**Username**|**Password**|
|Ubuntu|192.168.125.115|silensec|password|

For VPN access steps, see the Rules section.

## **What is Binwalk?**

Binwalk is an open-source tool for analyzing, reverse engineering and extracting firmware images.

Created in 2010 by Craig Heffner, binwalk is able to scan a firmware image and search for file signatures to identify and extract filesystem images, executable code, compressed archives, bootloader and kernel images, file formats like JPEGs and PDFs, and many more!

You can use binwalk to reverse engineer a firmware image to understand how it works. You can reverse engineer binaries inside filesystem images to look for vulnerabilities. You can extract files from the image for forensics analysis when looking for backdoor passwords or digital certificates. You can identify opcodes for a variety of CPU architectures.

Furthermore, you can decompress filesystem images to search for specific password files (passwd, shadow, etc) and try to break password hashes. You can perform a binary diff between two or more files. You can perform data entropy analysis to search for compressed data or hardcoded crypto keys. All of this without needing access to source code!.

> |   |   |
> |---|---|
> ||**Key Point: A Multi-Purpose Firmware Tool**|
> 
> Remember that Binwalk is not just an extractor. It is a comprehensive analysis tool that combines signature scanning, entropy analysis, and binary diffing to give you a full picture of a firmware image's contents and structure.

These powerful capabilities are made possible by Binwalk's core scanning mechanism.

## **How does Binwalk work?**

The main feature of binwalk is its signature scanning. Binwalk can scan a firmware image to search for different embedded file types and file systems. Similar to the Linux utility file that uses the libmagic library to identify file signatures

Binwalkj also additionally supports a list of custom magic signatures to find compressed/archived files, firmware headers, Linux Kernels, embedded payloads etc, however unlike file binwalk scans the entire file.

> |   |   |
> |---|---|
> ||**Easy to Confuse: `binwalk` vs. `file` command**|
> 
> The `file` command and `binwalk` both use magic signatures to identify file types. However, `file` is designed to identify a *single* file type by checking its header. `Binwalk` is designed for firmware analysis and scans the *entire* binary from beginning to end, identifying multiple embedded files and data structures at different offsets.

Now that you understand how Binwalk identifies files, the next step is to get the tool set up on your system.

## **Installing Binwalk**

Binwalk is a cross-platform tool i.e. it supports Linux, OSX, FreeBSD, Windows etc

on Ubuntu, one can install it by running the following command;

```
$ sudo apt install binwalk
```

If not supported, one can install it from the GitHub Repository https://github.com/ReFirmLabs/binwalk/releases.

After a successful installation, typing binwalk to the console/terminal should list the various options supported by it

```
silensec@analyst:~$ binwalk


Binwalk v2.2.0
Craig Heffner, ReFirmLabs
https://github.com/ReFirmLabs/binwalk

Usage: binwalk [OPTIONS] [FILE1] [FILE2] [FILE3] ...

Signature Scan Options:
-B, --signature Scan target file(s) for common file signatures
-R, --raw= Scan target file(s) for the specified sequence of bytes
-A, --opcodes Scan target file(s) for common executable opcode signatures
-m, --magic= Specify a custom magic file to use
-b, --dumb Disable smart signature keywords
-I, --invalid Show results marked as invalid
-x, --exclude= Exclude results that match 
-y, --include= Only show results that match 

Extraction Options:
-e, --extract Automatically extract known file types
-D, --dd= Extract  signatures, give the files an extension of , and execute 
-M, --matryoshka Recursively scan extracted files
-d, --depth= Limit matryoshka recursion depth (default: 8 levels deep)
-C, --directory= Extract files/folders to a custom directory (default: current working directory)
-j, --size= Limit the size of each extracted file
-n, --count= Limit the number of extracted files
-r, --rm Delete carved files after extraction
-z, --carve Carve data from files, but don't execute extraction utilities
-V, --subdirs Extract into sub-directories named by the offset

Entropy Options:
-E, --entropy Calculate file entropy
-F, --fast Use faster, but less detailed, entropy analysis
-J, --save Save plot as a PNG
-Q, --nlegend Omit the legend from the entropy plot graph
-N, --nplot Do not generate an entropy plot graph
-H, --high= Set the rising edge entropy trigger threshold (default: 0.95)
-L, --low= Set the falling edge entropy trigger threshold (default: 0.85)

Binary Diffing Options:
-W, --hexdump Perform a hexdump / diff of a file or files
-G, --green Only show lines containing bytes that are the same among all files
-i, --red Only show lines containing bytes that are different among all files
-U, --blue Only show lines containing bytes that are different among some files
-u, --similar Only display lines that are the same between all files
-w, --terse Diff all files, but only display a hex dump of the first file

Raw Compression Options:
-X, --deflate Scan for raw deflate compression streams
-Z, --lzma Scan for raw LZMA compression streams
-P, --partial Perform a superficial, but faster, scan
-S, --stop Stop after the first result

General Options:
-l, --length= Number of bytes to scan
-o, --offset= Start scan at this file offset
-O, --base= Add a base address to all printed offsets
-K, --block= Set file block size
-g, --swap= Reverse every n bytes before scanning
-f, --log= Log results to file
-c, --csv Log results to file in CSV format
-t, --term Format output to fit the terminal window
-q, --quiet Suppress output to stdout
-v, --verbose Enable verbose output
-h, --help Show help output
-a, --finclude= Only scan files whose names match this regex
-p, --fexclude= Do not scan files whose names match this regex
-s, --status= Enable the status server on the specified port
```

With Binwalk installed, you can now explore its functionality. The following examples demonstrate common use cases for firmware analysis.

## **Tool Usage Examples:**

In our examples, we will be using demo.bin file. This file is located in /home/silensec/Lab directory.

#### **Basic Scanning and Extraction**

##### **(1) Scan to identify code, files, and other information**

```
$ binwalk demo.bin
```

![](https://cdn.cyberranges.com/public/user/623888807733a300071682c1/ca7dfb45_binwalk.png)

##### **(2) Extract files from firmware**

```
$ binwalk -e demo.bin
```

Running the above command scans through the whole firmware image, extracting files as it identifies them into a folder _imagename.extracted in our case it extracts the files into a folder by name _demo.bin.extracted with contents as

![](https://cdn.cyberranges.com/public/user/623888807733a300071682c1/f538e644_silensec-analyst-Lab-_demo-bin-0-extracted.png)

as you can see above, binwalk has extracted alot of files, mostly with extensions zlib and jffs as well as 7z and two folders,

![](https://cdn.cyberranges.com/public/user/623888807733a300071682c1/b9cb86c4_silensec-analyst-Lab-_demo-bin-0a-extracted.png)

##### **(3) Extract files from firmware recursively**

```
$ binwalk -Me demo.bin
```

Running this command, binwalk will recursively extract files, until there are no new embedded files left to extract.

> |   |   |
> |---|---|
> ||**Watch out for this: Disk Space Exhaustion**|
> 
> For large or complex firmware images, recursive extraction can create a very large number of files and directories, potentially exhausting all available disk space on your machine. Use this option with caution on untrusted or large binaries.

#### **Data and Firmware Analysis**

##### **(4) Generate differences between firmware images**

```
$ binwalk -W <image 1> <image2 >
```

This command will generate a difference between two images, in forensics investigations the analyst can use this feature to determine alterations in images

##### **(5) Signature Analysis**

```
$ binwalk -B demo.bin
```

![](https://cdn.cyberranges.com/public/user/623888807733a300071682c1/857c954e_BinwalkB.png)

> |   |   |
> |---|---|
> ||**Reflection Point:** Why would running a signature scan with `-B` be a useful first step before a full extraction (`-e`)?|

_Running a signature scan first provides a quick, high-level overview of the firmware's contents without writing any files to disk. It helps you anticipate what you will find—such as filesystems, kernels, or archives—and decide if a full extraction is necessary or if a more targeted approach is better._

##### **(6) Entropy Analysis**

```
$ binwalk -E demo.bin
```

> |   |   |
> |---|---|
> ||**Key Point: Interpreting Entropy**|
> 
> Low entropy (closer to 0.0) signifies structured, uncompressed data like executable code or text. High entropy (closer to 1.0) signifies random-looking data, which is a strong indicator of either compression (like zlib) or encryption (like an AES key block). An entropy analysis helps you quickly find potentially interesting regions of a binary.

##### **(11) To display filesystem of binary**

```
$ binwalk -y 'filesystem' demo.bin
```

![](https://cdn.cyberranges.com/public/user/623888807733a300071682c1/1c4525ef_filesystem.png)

##### **(12) To display CPU architecture of binary**

```
binwalk --disasm demo.bin
```

##### **(13) To display Endianness of binary**

```
$ binwalk -y "endian" demo.bin
```

#### **Managing Output and Logs**

##### **(8) Verbose Output**

```
$ binwalk --verbose demo.bin
```

![](https://cdn.cyberranges.com/public/user/623888807733a300071682c1/0492cede_silensec-analyst-Lab.png)

##### **(9) Capture log files**

```
$ binwalk -f file.log demo.bin
```

![](https://cdn.cyberranges.com/public/user/623888807733a300071682c1/6d1dd1f4_fileout.png)

##### **(10) Format output to a current terminal**

```
$ binwalk -t demo.bin
```

#### **Advanced Operations and Extensibility**

##### **(14) To extract the firmware recursively and decompress the file**

```
$ binwalk -reM demo.bin
```

##### **(15) Extending binwalk**

There is a binwalk API implemented as a Python module that can be used by any Python script to programmatically perform binwalk scans, and the binwalk command line utility can be duplicated nearly entirely with just two lines of Python code!

```
#!/usr/bin/python3
import binwalk
binwalk.scan()
```

With the Python API, you can also create Python plugins to customize and extend binwalk.

> |   |   |
> |---|---|
> ||**Reflection Point:** How could using the Binwalk Python API be more powerful than just using the command-line tool for a complex investigation?|

_The API allows for automation and integration. You could write a script that not only runs a scan but also automatically searches extracted files for specific keywords (like "password" or "private_key"), performs additional analysis on certain file types, and generates a custom report. This level of programmatic control is impossible with the command line alone._

## **Conclusion**

In this scenario, you have learned the fundamental workflow for firmware analysis using Binwalk. You practiced scanning a binary file to identify embedded components, extracting the underlying filesystem, and exploring various command-line options for deeper analysis. These skills are critical for security professionals, enabling you to reverse-engineer firmware, discover hidden vulnerabilities, and extract critical artifacts during a forensic investigation.