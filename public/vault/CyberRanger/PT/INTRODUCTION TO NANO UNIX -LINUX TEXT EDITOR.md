**Nano** is one of the most common Linux/Unix text editors. It is a clone and an improved version of Pico text editor.

Nano implements several features that Pico lacks, such as: opening multiple files, scrolling per line, undo/redo, syntax coloring, line numbering, and soft-wrapping overlong lines.

**So what is the difference between nano and vi?**

Well, both vi and nano are specialized text editors. However, nano is a simple and easy to use text editor, while vi is a powerful and tough to master text editor.

- One of the most noticeable difference between nano and vi is that nano requires a combination of CTRL+ another key to run its functionality, which is not the case on vi.
    
- Also, nano has a single mode, which is insert mode. vi on the other hand has three modes, the insert mode, command mode, ex mode.
    
- nano automatically enters insert mode when launched, while vi automatically opens in a Command mode. You can only enter insert mode on vi by pressing either i, o, a etc.
    

In this tutorial, we are going to quickly go over the basic usage and operations of nano text editor inside the Ubuntu_Server VM.

## **OBTAIN NANO HELP**

To see the usage of various nano command line options, pass option, -h, to nano on command line.

`nano -h` or `nano --help`

And of-course, you can always use the Linux man pages for more description and usage of nano; `man nano`

To obtain help on how to navigate through nano, press **Ctrl+g** while inside nano.

## **OPENING A FILE WITH NANO**

With nano, a file is opened with the command;

```
nano filename
```

Where filename is the name of the file to open. If the filename does exist, nano will open it, otherwise it will create it.

It is also possible to run nano without specifying the filename. In this case, nano opens a blank file. If any changes are made and saved to the file, you will be prompted to provide the filename otherwise, if no changes are made to the file, nano will exit without prompting for filename.

### Line Number

If you need to get to a specific line number on a file with nano:

```
nano +LINENUMBER filename
```

Where LINENUMBER is the line number you want to get to on a file.

For example; **nano +3 test-one** will drop you on the 3rd line of the test-one file.

### Column Number

You can also specify the column number (specific character position) of the line using the command;

```
nano +LINENUMBER,COLUMNNUMBER filename
```

For example, to get to the second column (second character) of the second on test-one file; **nano +2,2 test-one**

### Read-Only Mode

It is also possible to open a file in read-only (view) mode with nano by passing option `-v`.

For example, to open test-one file in read-only mode;

```
nano -v test-one
```

In such a case, you can only view the contents of the file.

### Insert text to a file with nano

By default, nano opens a file on insert mode, and you can start entering text immediately you open a file.

## **COPY, CUT AND PASTE ON NANO**

### Copy

To copy a text on nano:

Position the cursor on the first character of the text you need to copy and **press Alt+Shift+a** or **Ctrl+6** to set the mark.

Next, use the arrow keys to highlight the text to copy. You can now copy the highlighted text by pressing **Alt+Shift+6** or **Alt+6**

Once you have copied the text, move the cursor to where you want to paste it and press **Ctrl+u** to paste.

### Cut

To cut the text:

Set the mark using **Alt+Shift+a** or **Ctrl+6**, highlight the text using arrow keys and cut it using **Ctrl+k**

Once you have cut the text, move the cursor to where you want to paste it and press **Ctrl+u** to paste.

### Search and replace text on nano

Just like any other text editor, it is also possible to search for a pattern and replace.

You can use **Ctrl+w** which means Where is, to search for pattern. Press **Ctrl+w** and **enter your search pattern**

To replace a text, press **Ctrl+r** or **Ctrl+\, enter the text you want to replace** and **press enter**, and then **enter the replacement text**, **press enter** and **confirm the replacement**.

### Jump to line Number

To go to a specific line on a text opened with nano: Press **Ctrl+_** **(Ctrl+Shift+-)** and **enter the line number to jump to** and **press ENTER.**

### Go to the end of the Line

While on nano, you can jump to the end of the current line by pressing **Ctrl+e**

### Go to the beginning of the Line

While on nano, you can jump to the beginning of the current line by pressing **Ctrl+a**

### Save file without exiting Nano

To save the changes made to a file without exiting nano, use the write out command, **Ctrl+o**

### Exit Nano

To exit nano: **Press Ctrl+x.** If you have made any changes to a file, you are prompted on whether to save and the filename to save to, otherwise, you just exit the file.

### Check Text Spelling

Nano provides the capability to check for text spelling: **Press Ctrl+t**

For nano spell checking to work, you need to install the spell packages as shown below:

> **The following command is for reference purposes only and should not be executed in this scenario as the VM lacks internet access by design.**

You can install on Ubuntu OS by running the following command;

```
apt install spell
```

You can install on CentOS OS by running the following command;

```
yum install spell
```

For other distros, you can use the respective package manager.