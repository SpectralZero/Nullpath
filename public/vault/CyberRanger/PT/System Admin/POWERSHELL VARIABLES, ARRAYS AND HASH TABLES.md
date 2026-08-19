## **INTRODUCTION**

PowerShell provides a variety of mechanisms to store, retrieve and manipulate data used in your scripts. These storage mechanisms are referred to as variables, arrays and hashes.

They can be used as containers to store strings, integers, or objects. To declare these containers, we use $ symbol

When creating names for containers, it is industry best practice to use names that are representative of the data they are storing. It is a common practice to use **camel Case** when writing container names.

e.g **webServerIPAddress**

## **VARIABLES**

Variables are containers that are used to store a single value or an object. They can contain a variety of data types including strings, numbers or objects.

```
$myString = "This is a PowerShell variable"
$myString
```

![](https://cdn.cyberranges.com/public/user/620f9ea916e4af0007ff14fd/07b100f4_Screenshot_2022-02-21_10_41_271.png)

You can also store integers

```
$myInteger = 1
$myInteger
```

![](https://cdn.cyberranges.com/public/user/620f9ea916e4af0007ff14fd/f6e1d6b9_Screenshot_2022-02-21_10_47_101.png)

Like in other programming languages you can also perform simple arithmetic and algebra using the normal math operations (+,-,/,*)

## **STORING OBJECTS IN VARIABLES**

Objects in PowerShell are data structures that contain different attributes such as properties and methods which one can interact with.

Object **properties** are descriptors which contain data about that object or related objects.

Object **methods** are sections of code that allow you to interact with that object or other objects on a system.

Just as storing strings and integers in variables, objects can be stored too.

From the previous scenario, you can use **get-member** cmdlet to explore an object's attributes

```
$command = Get-Command
$command | Get-Member
```

![](https://cdn.cyberranges.com/public/user/620f9ea916e4af0007ff14fd/41a6087b_Screenshot_2022-02-21_11_12_24.png)

## **REFERENCING OBJECT PROPERTIES**

To reference an object's properties and method attributes using variables, we use the dot notation:

```
$day = Get-Date
$date.Date
```

![](https://cdn.cyberranges.com/public/user/620f9ea916e4af0007ff14fd/09cdfb44_Screenshot_2022-02-21_12_25_46.png)

## **ARRAYS**

Arrays are another frequently used containers in PowerShell.

An array is a multidimensional variable containing more than one value. The two core components are the index number and the value. Referencing an index number returns the value at that particular index.

### **Single-dimension arrays**

The following table represents an array with a single dimension

![](https://linuxhint.com/wp-content/uploads/2021/08/arrays-in-powershell-01.png)

If you reference index 0, you get access to the value stored at that index which is A

Arrays in PowerShell are declared as follows:

```
$myArray = "A", "B", "C", "D", "E"
$myArray[0]
```

![](https://cdn.cyberranges.com/public/user/620f9ea916e4af0007ff14fd/11a72c51_Screenshot_2022-02-21_12_36_581.png)

We can also create arrays using the @ symbol

```
$myArray = @{1,2,3,4,5,6}
```

## **MULTIDIMENSIONAL ARRAYS**

Arrays can become more complex as you start adding dimensions.

![Multi-dimensional Tutorials &amp; Notes | Data Structures | HackerEarth](https://he-s3.s3.amazonaws.com/media/uploads/873c255.png)

When you start accessing the data, you read from the index number first and then position value i.e 5 is in the index number 0 and the position value 0 so **[0] [0].**

21 will be at index 2 and position 4 so **[2] [4],** in summary row * column

## **UPDATING ARRAYS**

After creating a new array, you may need to update the values inside the array itself. This can be done as follows:

```
$myArray = ("1", "Red"), ("2", "Orange"), ("3", "Green")
$myArra[1][1]
$myArra[1][1] = "Pink"
$myArra[1][1]
```

![](https://cdn.cyberranges.com/public/user/620f9ea916e4af0007ff14fd/a564c80f_Screenshot_2022-02-21_16_26_40.png)

You can also add data to the array by appending additional values at the end

```
$myArray += ("4","Lime")
$myArray
```

![](https://cdn.cyberranges.com/public/user/620f9ea916e4af0007ff14fd/2af15fa4_Screenshot_2022-02-21_16_52_11.png)

To search and remove items, you will need to create a foreach loop to cycle through all the index numbers and position values.

## **HASH TABLES**

Hashes are similar to arrays. The main difference is that they use the values as indexes instead of sequentially numbered indexes. This allows you to easily add, remove, modify and find data contained in the hash table.

An example of a hash table is an instance of an Active Directory migration. In most AD migrations, you will need to correlate old usernames to new ones. This gives rise to a table that represents a username mapping for all these tables.

@ symbol in PowerShell is known as splatting, and it refers to passing of a collection of values instead of a single value to a variable.

You cannot use an integer as a key value in PowerShell

e.g

```
$hash = @{ Number = 1; Shape = "Square"; Color = "Blue"}
$hash
```

![](https://cdn.cyberranges.com/public/user/620f9ea916e4af0007ff14fd/c6d71ed7_Screenshot_2022-02-21_17_03_18.png)

### **UPDATING HASH TABLES**

hash tables contain methods that can be used to perform some operations on the hash table.

e.g We can create an empty hash table and perform operations as follows:

```
$hash = @{}
$hash.Add("KeyOne","ValueOne")
$hash.Remove("KeyOne")
```

![](https://cdn.cyberranges.com/public/user/620f9ea916e4af0007ff14fd/97e25154_Screenshotfrom2022-04-2817-20-47.png)

### **DISPLAYING HASH TABLES**

**Hash tables have key and value properties. We can use dot notation to display all the keys or values**

```
$hash.keys
```

```
$hash.values
```

Each key name is also a property of the hash table, and its value is the value of the key name property. We can retrieve the corresponding key or value of a given pair as follows

```
$hash.Number 
```

```

$hash.Color
```

### **NESTING HASH TABLES**

**We can use hash tables as values inside a hash table.**

```
$person = @{
    name = 'Kevin'
    age  = 25
    location = @{
        city  = 'Gachie'
        country = 'KE'
    }
}
```

In the above, we can access location using the dot operator.

![](https://cdn.cyberranges.com/public/user/620f9ea916e4af0007ff14fd/8a3b7d0f_Screenshotfrom2022-04-2817-22-30.png)

You can also approach nesting as follows:

```
$people = @{
    Kevin = @{
        age  = 25
        city = 'Gachie'
    }
    Gibson = @{
        age  = 9
        city = 'Ngong'
    }
}
```

In the above, we can access Gibson's location as follows:

![](https://cdn.cyberranges.com/public/user/620f9ea916e4af0007ff14fd/d0aa269c_Screenshotfrom2022-04-2817-26-47.png)

Hash Tables can get pretty deep, and I recommend you research more on the same

## **CONCLUSION**

This scenario serves as a foundation to scripting basics in PowerShell