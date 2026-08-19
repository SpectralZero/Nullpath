Sed is a stream editor and is used to perform various text transformations such as substitution, find and replace, deleting text, insert test, search through text. With SED, regular expressions can also be used to transform texts. All these transformations can be done without having to open the file being transformed.

The basic command line syntax for sed is;

```
sed [OPTION]... [input-file] 
```

To understand how sed works, we will go over a number of examples as follows.

## **SEARCH AND REPLACE USING SED**

To search and replace a matching pattern in a file using sed, use the option, **s/regexp/replacement/**. For example, to search for a pattern, **amos**, in a file called **testfile** and replace with **john**, simply run;

```
sed 's/amos/john/' testfile 
```

When sed is run without specifying the **-i (--in-place)**, it will run a dry run on the file and send the transformed text to standard output. If you need to write the changes to the file, pass option -i as in;

```
sed 's/amos/john/' -i testfile
```

To make the global replacement of a specific pattern, use the g command. For example, to replace all the occurrences of the pattern, **amos**, with **john** in a file;

```
sed 's/amos/john/g' -i testfile
```

To replace the **nth** occurrence of the pattern,

```
sed 's/amos/john/nth' -i testfile
```

Where **nth** is the number of the occurrence in a single line. For example, to replace the second occurrence of the pattern amos with john,

```
sed 's/amos/john/2' -i testfile
```

To make the replacement on specific line number;

```
sed 'n s/amos/john' -i testfile
```

Where n is the line number. For example, to replace the word amos with john on the 5th line,

```
sed '5 s/amos/john' -i testfile 
```

To specify a range of lines on where to do replacements, for example to replace any existence of the word amos with john between line 5 and line 9, ;

```
sed '5,9 s/amos/john' testfile
```

To replace a specific line with another line without opening a file;

```
sed '/This is the old line to be replaced/c "This is the new line"' testfile 
```

This will simply replace the line, **This is the old line to be replaced** with **This is the new line**.

## **PRINTING LINES WITH SED**

Sed uses the **p (print)** command to display specific lines to stdout. To display the first line in a file;

```
sed -n '1p' testfile
```

To display a range of lines in a file, say from line 1 to 5;

```
sed -n '1,5p' testfile 
```

To display the last line in a file,

```
sed -n '$p' testfile
```

## **INSERT NEW LINES TO A FILE USING SED**

With sed, you can insert lines after or before a specific pattern. For example, to insert a line "**This is a line inserted after keyword amos"** after a line with a pattern, **amos**, run the command;

```
sed '/amos/a "This is a line inserted after keyword amos"' testfile 
```

To insert a line "**This is a line inserted before keyword amos"** before a line with a keyword/pattern, **amos**;

```
sed '/amos/i "This is a line inserted before keyword amos"' testfile
```

## **DELETING LINES WITH A MATCHING PATTERN**

Sed uses d command for deletion. To delete a line with a specific pattern, use the command;

```
sed '/pattern/d' filename
```

For example, to delete a line containing a pattern, amos, in a file called testfile, run the command

```
sed '/amos/d' testfile 
```

To delete a specific line number with sed;

```
sed 'LINENUMBERd' filename
```

Where **LINENUMBER** is the line number to delete on a file. For example, to delete the second line in a file called testfile;

```
sed '2d' testfile
```

To delete a specific range of lines, say from line 2 to line 10;

```
sed '2,10d' filename 
```

To delete any lines that start with a specific pattern, you can use the **carat (^)** to specify the pattern. For example, to delete a line that starts with **John**, simply run;

```
sed -n '/^John/p' filename 
```

To delete a line ending with a specific pattern;

```
sed '/pattern$/d' testfile
```

For example, to delete all the lines ending with the pattern, **around**, simply run;

```
sed '/around$/d' testfile
```

To delete the last line in a file, use the **$d** command.

```
sed '$d' filename 
```

To delete the first line in a file, use the **$d** command.

```
sed '1d' filename
```

## **CREATE A BACKUP OF A FILE BEFORE EDITING**

Sed also provides the capability to make a backup of a file before making changes to it. To create a backup of a file, pass option `-i.extension` to sed command.

Where **extension** is the type of extension you want to append to your backup file. See example below of creating a backup file with **orig** extension before deleting any line that begins with "John" keyword on the original file.

```
sed -i.orig '/^John/d' testfile 
```

If you can check, you should have an original file renamed as **testfile.orig** on the current directory. If you need to save the backup of the original file to a different directory, say `/home/user/backups;`

```
sed -i'/home/user/backups/*.orig' '/^John/d' testfile 
```

If you can, check your backups' directory;

```
ls /home/user/backups testfile.orig 
```

Well, that is just a few examples on various usage of sed command. To read more about sed, check the man pages. `man sed`