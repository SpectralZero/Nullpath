## **INTRODUCTION**

Data parsing and manipulation is one of the most powerful features of PowerShell. Several times when you retrieve data from a PowerShell session, the format in which it is retrieved is going to be different from what you actually want to display in a log file or another output.

Mastering these capabilities allows for the automation of log analysis and the creation of structured reports from raw system data. PowerShell has useful cmdlets and methods that can be used to perform data manipulation, which we will look at below. Note that the methods are case-insensitive.

## **STRING MANIPULATION**

String manipulation is key in almost every script you write. String methods are used to change how you want the data to look when displayed on a string.

### Uppercase & Lowercase

`toUpper()` is a method that can be used to convert a string to uppercase

```
$string = "Hello this is a powershell tutorial"
$string.toUpper()
```

![](https://cdn.cyberranges.com/public/user/6216490a7733a30007fdea69/9cb37a1f_Screenshot_2022-02-24_09_41_26.png)

`toLower()` converts an entire string to lowercase

### Replacing and splitting strings

The `Replace()` method is used in PowerShell to replace characters in strings. Useful when you want to replace characters from the output of another method. e.g when you enumerate a list of common usernames from Active Directory, they are prefixed with **cn=** , you can use the replace method to replace the `cn= with nothing("")`

```
$usernames = "CN=trevorsaudi, CN=kelvinkoimet, CN=gibsonmichira, CN=stevefwamba, CN=ResterNyawira"
$usernames.Replace("CN=", "")
```

![](https://cdn.cyberranges.com/public/user/6216490a7733a30007fdea69/aa91464c_Screenshot_2022-02-24_09_49_37.png)

The `split()` method is used in PowerShell to separate values in a string, by declaring a specific character to split a string by.

```
$newusernames
$newusernames.split(",")
```

![](https://cdn.cyberranges.com/public/user/6216490a7733a30007fdea69/f282d604_Screenshot_2022-02-24_09_53_39.png)

> |   |   |
> |---|---|
> ||**Key Point: Splitting creates Arrays**|
> 
> When you use the `split()` method, PowerShell automatically converts the result into an **Array** (a list of objects). This means you can iterate through them or select specific items using an index (e.g., `[0]` for the first item).

You will frequently use the `split()` method while working with CSV files or XML files. It is common for these types of files to contain multiple objects per line, which makes sense to use the `split()` method.

### Counting and trimming strings

PowerShell has 2 methods to count objects within variables and arrays. The `count` method is used to count the number of objects that are contained within an array. This is useful when attempting to determine the quantity of items you will be processing within your script.

```
$commands = Get-Command
$commands.count
```

![](https://cdn.cyberranges.com/public/user/6216490a7733a30007fdea69/8320a896_Screenshot_2022-02-24_10_13_521.png)

In the example above, we want to determine the number of commands present in the system.

You can get the length of a string as follows:

```
$usernames = "CN=trevorsaudi, CN=kelvinkoimet, CN=gibsonmichira, CN=stevefwamba, CN=ResterNyawira"
$usernames.length
```

![](https://cdn.cyberranges.com/public/user/6216490a7733a30007fdea69/cf6cb2fa_Screenshot_2022-02-24_10_19_40.png)

The **Trim** method comes in 3 different variations, which are `Trim()`**,** `TrimStart()`**,** `TrimEnd()`

By default, when you use the `Trim()` method without declaring any characters to trim, it automatically removes spaces surrounding a string.

```
$website = " google.com"
$website
$website.trim()
```

![](https://cdn.cyberranges.com/public/user/6216490a7733a30007fdea69/4866af0f_Screenshot_2022-02-24_10_23_10.png)

> |   |   |
> |---|---|
> ||**Easy to Confuse: Trim vs Replace**|
> 
> `Trim()` only removes characters from the **start and end** of a string. If you need to remove spaces from the **middle** of a text (e.g., removing spaces in a filename), you must use `Replace(" ", "")` instead.

You can trim a specific value from a string by declaring it as a parameter in the trim method.

```
$website = "trevorsaudi.com"
$website.trim(".com")
```

![](https://cdn.cyberranges.com/public/user/6216490a7733a30007fdea69/982ba4a3_Screenshot_2022-02-24_10_30_26.png)

In the above example, the trim method will remove all occurrences of the **.com** string that we supplied.

`TrimStart()` and `TrimEnd()` can be used to trim values at the start of a string or at the end of a string.

### Substring

The `substring()` method is a string method based on the requirement that you may want to remove characters present at a fixed position within a string.

![](https://cdn.cyberranges.com/public/user/6216490a7733a30007fdea69/ba514feb_Screenshot_2022-02-24_10_55_23.png)

The above diagram represents the position of every character in the string **Testing123.** The `substring()` method is designed to extract data present at specific locations in a string. If you wanted to extract the letters **Test**, you can reference the **start position** 0 and **end position** 4

```
$string = "Testing1243"
$string.substring("0","4")
```

![](https://cdn.cyberranges.com/public/user/6216490a7733a30007fdea69/7c105fea_Screenshot_2022-02-24_10_59_531.png)

> While the example above uses "0" and "4", it is important to note that the second parameter in the .NET `Substring()` method actually represents the **Length** (how many characters to take), not strictly the end position index. `Substring(0, 4)` means "Start at 0 and take 4 characters."
> 
> |   |   |
> |---|---|
> ||**Watch out for this: Substring Length**|

Note that the end position is actually the last character position + 1

### Searching

PowerShell has built-in string searching capabilities that provide you with the ability to quickly determine whether a string contains a specific value. The 3 methods that can perform string searching are `Contains()`**,** `Startswith()`**,** `Endswith()`**.**

All these methods are based on the same principle, that is, finding a specific value and reporting **True or False**

The `Contains()` method works for simple strings and arrays. It tends to fail for very complex strings, and a good substitute is `match()`

```
$string = "hello, today, world"
$string.contains("hello")
```

![](https://cdn.cyberranges.com/public/user/6216490a7733a30007fdea69/969c1b08_Screenshot_2022-02-24_11_29_44.png)

**NOTE:** While the `-Match` operator is case-insensitive by default in PowerShell, some .NET string methods like `Contains()` can be case-sensitive depending on the specific overload used. Always verify your results when mixing .NET methods with standard PowerShell operators.

  
In this example, contains fails to find a string we specify because it works better with arrays. We use `match()` instead

```
$ping = ping google.com -c 2
$ping
$ping -Match "0% packet loss"
```

![](https://cdn.cyberranges.com/public/user/6216490a7733a30007fdea69/af32f7fd_Screenshot_2022-02-24_11_31_33.png)

  
`Startswith()`**,** `Endswith()` can be used to search for strings at the beginning or at the end.  

> |   |   |
> |---|---|
> ||**Reflection Point:** You have a log file where every line starts with "INFO: ". How would you use string manipulation to remove this prefix and process only the message content?|

_Model Answer: You could use the_ `Replace()` _method:_ `$line.Replace("INFO: ", "")`_. Alternatively, using_ `Substring(6)` _would also work if the prefix length is fixed._

## **NUMBER MANIPULATION AND PARSING**

Having mastered the modification of text data, the next logical step is processing metrics. PowerShell has an entire Windows class dedicated to mathematical calculations that can be called by using the [System.Math] .NET class. This is essential for calculating statistics such as drive space, memory usage, or network latency.

When using [System.Math] classes, it is common to call **static fields** within a class. Static fields include static properties, methods, and objects that can be called to display data or perform actions.

To call a static field, you call the **[Math]** class, followed by 2 colons **::**, and the static field name. Common math operations include:

- **Pi:** `[math]::pi`
    
- **Euler's Number:** `[math]::e`
    
- **Square Root:** `[math]::sqrt("10000")`
    
- **Rounding:** `[math]::Round($number, "5")` - takes 2 parameters, the first parameter being the value we are rounding off, and the second being the number of figures we are rounding off to.
    

![](https://cdn.cyberranges.com/public/user/6216490a7733a30007fdea69/5a7fc348_Screenshot_2022-02-24_11_44_51.png)

```
$number = 109.034982749827042634
[math]::Round("$number",4)
[math]::Round("$number",0)
```

![](https://cdn.cyberranges.com/public/user/6216490a7733a30007fdea69/388138dd_Screenshot_2022-02-24_12_16_21.png)

> PowerShell's default `[math]::Round()` method uses "Banker's Rounding," meaning it rounds to the nearest **even** number when the value is exactly halfway (e.g., 2.5 rounds to 2, 3.5 rounds to 4). This can cause unexpected results in financial or strict statistical calculations compared to standard arithmetic rounding.
> 
> |   |   |
> |---|---|
> ||**Watch out for this: Banker's Rounding**|

### Formatting Numbers

PowerShell does not have the ability to natively format numbers, to do so, we leverage PowerShell's ability to use the .NET framework's formatting methods.

The construct for the .NET framework format methods is called by specifying `{StartingCharacter:FormatTypePrecision}" -f $variable`**.**

The start character is the position where you want to start formatting the number. The **FormatType** is the type of format you want to use:

- **Currency (C)**
    
- **Decimal (D)**
    
- **Numeric (N)**
    
- **Percentage (P)**
    
- **Hex (X)**
    

**Precision** is the number of decimal places you want the number accurate to.

```
$number = 109.93498274982704234
"{0:N4}" -f $number
```

![](https://cdn.cyberranges.com/public/user/6216490a7733a30007fdea69/679fa0c7_Screenshot_2022-02-24_12_32_20.png)

If you want to convert an integer to hexadecimal, you can do so by specifying

```
$number = 20
"{0:X0}" -f $number
```

![](https://cdn.cyberranges.com/public/user/6216490a7733a30007fdea69/a6e531bb_Screenshot_2022-02-24_12_35_38.png)

### Formatting Bytes

PowerShell can convert numbers to kilobytes, megabytes, gigabytes, and terabytes through predefined aliases for conversions

To format bytes as above, we use the following operations

```
$ComputerMemory = 16849174528
$ComputerMemory / 1TB
$ComputerMemory / 1GB
$ComputerMemory / 1MB
$ComputerMemory / 1KB
```

![](https://cdn.cyberranges.com/public/user/6216490a7733a30007fdea69/0faf8e46_Screenshot_2022-02-24_12_38_46.png)

## **DATE AND TIME MANIPULATION**

Beyond static numbers, tracking when events occur is critical for tasks like log rotation and incident timeline creation. PowerShell offers the `get-date` cmdlet, which provides date and time in many different formats of your choice.

We can specify the date-time format by passing the **-format** flag as follows:

```
$date = get-date -format "MMddyyyyHHMMss"
$date
```

![](https://cdn.cyberranges.com/public/user/6216490a7733a30007fdea69/9e316be2_Screenshot_2022-02-24_12_46_55.png)

> |   |   |
> |---|---|
> ||**Easy to Confuse: MM vs mm**|
> 
> Date format strings are case-sensitive. `MM` represents **Months**, while `mm` represents **Minutes**. Confusing these will lead to incorrect timestamps in your logs.

A good use-case scenario could be logging of data in a system at particular times. We can concatenate strings in PowerShell

```
$date = get-date -format "MMddyyyyHHMMss"
$logfile = "Script" + $date + ".log"
$logfile
```

![](https://cdn.cyberranges.com/public/user/6216490a7733a30007fdea69/6199de7a_Screenshot_2022-02-24_12_48_46.png)

You can manipulate the date object e.g adding days to the date object

```
$date = (get-date).Adddays(30)
$date
```

![](https://cdn.cyberranges.com/public/user/6216490a7733a30007fdea69/db9d4426_Screenshot_2022-02-24_12_55_03.png)

> |   |   |
> |---|---|
> ||**Reflection Point:** Why is it better to perform date manipulation (like `.AddDays()`) _before_ formatting the date into a string?|

_Model Answer: Once a date is formatted into a string, it loses its special properties as a DateTime object. You can no longer easily add days or calculate intervals without converting it back. Always manipulate the object first, then format it for display._

To get more date manipulation methods, you can pass the `get-date` cmdlet to `Get-Member`

```
get-date | Get-member
```

![](https://cdn.cyberranges.com/public/user/6216490a7733a30007fdea69/7b15aeec_Screenshot_2022-02-24_12_57_42.png)

##   
**FORCING DATA TYPES**

While writing scripts, you may run into instances where you may want to force a specific data type. This is helpful when PowerShell automatically interprets the output from a command incorrectly.

To force a string data type, execute the following command.

```
[string]$mystring = 43
$mystring
$mystring.GetType()
```

![](https://cdn.cyberranges.com/public/user/6216490a7733a30007fdea69/01b49c01_Screenshot_2022-02-24_13_59_00.png)

As you can see, we passed an integer and casted the variable to a string, hence the result from the `GetType()` method.

> |   |   |
> |---|---|
> ||**Key Point: Types determine Operator Behavior**|
> 
> PowerShell determines the operation based on the type of the **first** object. If the first object is a string, `+` concatenates (`"10" + 2 = "102"`). If it's an integer, `+` adds (`10 + "2" = 12`). Forcing types ensures consistent behavior.

Some data types have no direct conversions.

## **CONCLUSION**

This scenario established the foundational logic required to transition from single-line execution to modular scripting. Mastering these scripting mechanics is the turning point between manual administration and scalable, repeatable security operations.