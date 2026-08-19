## **VIEW FILE CONTENTS USING CAT COMMAND**

### View Contents of a single file

cat is the short form of concatenate.

The cat command can be used to view contents of a file, redirect output to files or terminal, among others.

To best understand this, let us go over an example.

Assume you have a file called **_file1_**, if you need to display its contents, you can simply run the command:

```
cat file1
```

### View Contents of a Multiple files

If you have multiple files, and you want to view the contents of those files, simply pass the file names as the arguments to **cat** command.

For example, the command below displays the contents of both file1 and file2 on standard output and in the order they are listed.

```
cat file1 file2
```

### Show File Line numbers

If you want the content of a file to be shown with line numbers when using cat command, use the `-n` option.

For example, to number the output from the **users** file, the command below will be used:

```
cat -n users 1 James 2 Evans 3 Luciana 4 Andrea
```

### Redirecting File Contents using cat command

You can also use `cat` to copy the contents of one file to another to e.g. _file2_.

Redirection is done using the **redirect operator (>**).

For example, to enter the lines below to a file called **foo.txt** from standard output; This is my line 1 This is my line 2 This is my line 3

```
cat > foo.txt This is my line 1 This is my line 2 This is my line 3
```

Once you are done typing your lines, press **Ctlr+d** to write the contents to the file.

If the file being written doesn't exist, it will be created, otherwise it is overwritten.

> **NOTE** that the use of redirect operator (>) will cause cat command to overwrite any contents of the file being written to.

### Copy Contents From Standard Output of a File with cat command

To copy the contents of one file to another, say from file1 to file2. The command below is used:

```
cat file1 > file2
```

If you do not want to overwrite the contents of the file, use the (append) operator **>>**

The append operator (>>) will append the contents of the first file before the operator to the second file after the operator, as shown below;

```
cat file1 >> file2
```

### Show End of Line with cat

If you need to display the end of every line in a file, pass option **-E** to cat.

This will append the **dollar sign ($)** to mark the end of a line.

```
cat -E users James$ Evans$ Luciana$ Andrea$
```

You can view a wide list of other command line options for cat, by checking its man-page as shown below:

```
man cat
```

## **USING MORE COMMAND TO VIEW FILE CONTENTS**

**more** is a filter for paging through text one screenful at a time.

It takes input from a file or from another command, and displays it one page at a time.

The command line syntax for _more_ is:

`more [options] file` Some of the options include;

- **-l**: Skip pauses after lines containing a form-feed character
    
- **-f**: Count logical, rather than screen, lines (e.g., don't wrap long lines)
    
- **-p**: Skip scrolling and instead clear the screen before displaying the next page
    
- **-s**: Condense several blank lines into one
    
- **-number**: Stipulate the number of screen lines to display for each page
    
- **+number**: Display the file starting at the specified line number
    
- **+/string**: Search for string and begin displaying the file at that point
    
- **--help**: Displays the utility's help text, then exits
    

See a comprehensive list of options on: `man more`

### Using more to Read from Standard Input

To go through the list of running processes one page at a time, use the command below:

```
ps aux | more
```

### Display Lines from Specific number

To use more to display a line from the file from a specific number, for example from line 1000;

```
more +1000 access.log
```

### Display Lines after Specific string

To search for a specific string and begin displaying the file at the point where the string is found, use the option, **+/string**.

For example, to display lines from the string "Security Configuration"

```
more +/"Security Configuration" file.conf
```

To show a specific number of lines per page, say 7 lines `more -7 access.log`

## **VIEW FILE CONTENTS WITH LESS COMMAND**

The **less** command is similar to the **more** command except that it doesn't display the entire file content at once and hence memory efficient.

It is also considered to be more powerful than the _more_ command, and gives more options.

The syntax of _less_ is similar to that of _more_, and it accepts all the options that _more_ accepts (as shown above), with additional options.

```
less [options] file
```

When viewing file contents with less, a colon(:) will be shown at the bottom of the screen. If there is more content that has not been viewed yet.

To scroll through the contents, press the space bar, or type letter `f`. You can also use the `Enter` key to scroll one line at a time. It also allows navigation through the file using page up/down keys

By default, _less_ scrolls through one line at a time.

To scroll with, say 5 lines, type 5 at the colon prompt at the bottom of the screen followed by space or a letter `f`. This applies only just once.

To make this the default behavior, you can enter the number of lines, followed by `z` or a space. This will make _less_ scroll with `more` lines any time you press `f` or press the space bar.

To pipe the output of a command to less, just use the **pipe (|)**. For example;

```
dmesg | less
```

If you need to view the lines from the first occurrence of a specific keyword, use option `-p`.

For example, to view the contents of **/var/log/apache2/access.log** file from where the lines with 200 begins;

```
cat access.log | less -p "200"
```

To display line numbers, use option `-N`.

```
cat access.log | less -N
```

To exit from less, press `q`.

To read the file in real time, just like as you would with `tail -f`, use option `+F`.

```
less +F filename
```

To exit from real time view, press `Ctrl+c` then `q`.

To move about with in less page use; -

- **Up arrow** to move one line up
    
- **Down arrow** to move one line down
    
- **Space or PgDn** to move one page down
    
- **b or PgUp** to move one page up
    
- **g** to move to the beginning of the file
    
- **G** to move to the end of the file
    
- **ng** to Move to the nth line
    

There are more usage of less command. For a comprehensive description and usage, check the man page for less. `man less`

> **Note** that man pages use pager just like less and more commands.

## **VIEW FILE CONTENTS WITH HEAD COMMAND**

`head` command is used to output the first part of files. By default, it prints the first 10 lines of each FILE to standard output.

The `head` command line syntax is; `head [OPTION]... [FILE]...`

To learn how view contents of a file using head command, let us go over a few examples.

As stated above, it prints the first 10 lines of a file by default when you pass a file name as shown below:

```
head filename
```

To print specific number of files, pass the option `-n`

`head -n NUMBEROFLINES filename` where `NUMBEROFLINES` is the number of lines to view.

For example, to print the first 2 lines from the file, **/var/log/syslog** either of the 2 commands shown below can be used:

```
head -n 2 /var/log/syslog  
```

or

```
head -2 /var/log/syslog
```

To pass output of another command to `head` command, use pipe to pass the output. For example,

```
cat /etc/passwd | head
```

Read head man pages, `man head`, for a comprehensive description and command line options.

## **VIEW FILE CONTENTS WITH TAIL COMMAND**

Just like head, **tail** command outputs the last part of a file. It prints the last 10 lines of each FILE to standard output by default.

The `tail` command line syntax is;

```
tail [OPTION]... [FILE]...
```

To learn how to view contents of a file using tail command, let us go over a few examples.

As mentioned above, it prints the last 10 lines of a file by default when you pass a file name as shown:

```
tail filename
```

To print a specific number of files, pass option `-n`

```
tail -n NUMBEROFLINES filename 
```

where `NUMBEROFLINES` is the number of lines to view.

For example, to print the last 2 lines from the file, **/var/log/syslog** either of the 2 commands shown below can be used:

```
tail -n 2 /var/log/syslog 
```

or

```
tail -2 /var/log/syslog
```

To pass output of another command to `tail` command, use pipe (|) to pass the output

```
cat /var/log/dmesg | tail -n 50
```

To output appended data in real time as the file being viewed is written to, pass option `-f` to tail command or simply us `tailf` command.

```
tail -f /var/log/auth.log 
```

or

```
 tailf /var/log/auth.log
```

Read the tail man page for a comprehensive description and command line options using the following command

```
man tail
```