## **INTRODUCTION**

When writing scripts in PowerShell, you may be find yourself have to write the same piece of code multiple time in one script. To write more efficient scripts, you can use PowerShell and reduce the size and time you take to write code. Different techniques can be used and we will cover them in this scenario

## **LAB SETUP**

For this tutorial you are provided with a windows virtual machine. Access to the server will be browser based.

Please note, you need to have popups enabled on your browser to load the browser based VM.

## **FUNCTIONS**

Functions are blocks of reusable code, which you can execute multiple times by calling the function's name. If you call a function that has not been interpreted by PowerShell yet, it will throw an error, so you are required to place your functions at the start of the script or near the beginning.

Function names can be any word or set of words; however, it is recommended to name the function similar to the **verb-noun** cmdlet naming syntax.

e.g

```
function writeName($name){
    Write-Output "Hello $name"
}

$name = Read-Host "Enter Name"
```

![](https://cdn.cyberranges.com/public/user/621880967733a30007fe2cff/7660d0e8_Screenshotfrom2022-04-2815-53-19.png)

In the above code block, we declare the function using the **Function** keyword with the **Print-Text** function name. The piece of code to be written is placed inside curly braces. We then call the function using the name of the function

## **PARAMETERS**

You can also pass in data for processing by declaring a variable and passing it as a parameter to the function.

```
function writeName($name){

 Write-Output "Hello $name"

}


$name = Read-Host "Enter Name"
writeName($name)

```

![](https://cdn.cyberranges.com/public/user/621880967733a30007fe2cff/166db711_Screenshotfrom2022-04-2815-58-43.png)

PowerShell uses the **Param** block which accepts additional decorators when declaring variables. The **[Parameter()]** decorator allows you to include additional arguments that enable you to validate variables and provide help information for variables in functions.

When you declare **Mandatory** argument and set it equal to $True, it will require that the variable used in the function be provided to continue.

**Position** is an argument which declares what position the variable will be declared. Good cmdlet design recommends that most used parameters be declared as positional. Parameter name is required if you do not set Position argument.

**HelpMessage** is a popular argument that enables you to declare a help message for the individual arguments being passed in. The message is what is displayed in the console when a mandatory argument is missing.

```
function Write-Name{


 Param( 

[Parameter(Mandatory=$True, HelpMessage="Error: Please Enter A computer Name")] $name, 

[Parameter(Mandatory=$False)] $Message 

)
 Write-Host "First Mandatory argument: $name" 

Write-Host "second argument: $message"

}

Write-Name -name "MARVEL" "hello"

```

![](https://cdn.cyberranges.com/public/user/621880967733a30007fe2cff/04e75c5b_Screenshotfrom2022-04-2816-00-08.png)

**Return** command allows you to pass back data to the section of the script that called the function in the first place. It can also be used to exit a script or a function.

```
function calculation {
    param ($value)

    "Please wait. Working on calculation..."
    $value += 73
    return $value
}

$a = calculation 14
$a
```

![](https://cdn.cyberranges.com/public/user/621880967733a30007fe2cff/2e19738f_Screenshotfrom2022-04-2816-01-49.png)

## **SCRIPTBLOCKS**

The scriptblock is a unique type of construct in PowerShell that allows developers to modularize code and use it in various places.

It is like a function but without a name. It contains code just like a function but it is called differently and is portable.

It can be assigned to a variable unlike a function

Take an example of a function that can display text

```
function Display-Text {

    Write-Host "Hello world"

}

Display-Text
```

![](https://cdn.cyberranges.com/public/user/621880967733a30007fe2cff/a50da3bb_Screenshotfrom2022-04-2816-03-05.png)

As you would expect, text will be displayed when the function is executed

To create a scriptblock you would do as follows

```
$DisplayText = { Write-Host “Hello World” }

$DisplayText
```

![](https://cdn.cyberranges.com/public/user/621880967733a30007fe2cff/691a16c7_Screenshotfrom2022-04-2816-14-34.png)

## **PASSING ARGUMENTS TO SCRIPTBLOCKS**

Like functions, you can pass parameters to scriptblocks which are known as arguments. This allows you  to pass real-time values to scriptblocks. We can use the **param()** block or use the built-in **args** variable

```
$userMsg = { Write-Host "Processing user $user..." }
```

The above passes in a $user variable to the script block. We can define the variable and call the script block

```
$userMsg = { Write-Host "Processing user $user..." }

$user = “Trevor saudi”

& $userMsg
```

The output will be as shown

![](https://cdn.cyberranges.com/public/user/621880967733a30007fe2cff/5a0ee2aa_Screenshotfrom2022-04-2816-19-04.png)

We can also define param() blocks inside of the scriptblock just like a function and pass in a value by position

```
$userMsg = { param($user) Write-Host "Processing user $user..." }

& $userMsg Trevor Saudi'

Processing user Trevor Saudi...
```

We can use **args** which is an array of each argument that is passed to the scriptblock

```
$userMsg = { Write-Host "Processing user $($args[0])..." }

& $userMsg ‘Trevor Saudi’

```

The output will be as shown

![](https://cdn.cyberranges.com/public/user/621880967733a30007fe2cff/9c1145e8_Screenshotfrom2022-04-2816-21-54.png)

## **LOOPS**

**PowerShell loops simply repeat the same set of commands a number of times, In this section we will look a couple of loop structures.**

### **For**

Typically used to iterate through a set of commands a specified number of times.

```
For ($i=0; $i -le 10; $i++) {   
 "10 * $i = " + (10 * $i)   
 }
```

![](https://cdn.cyberranges.com/public/user/621880967733a30007fe2cff/099db365_Screenshotfrom2022-04-2816-23-18.png)

The above creates a multiplication table. For loops can be used to step through array values by setting the initial value to the initial index of the array and incrementally increasing the value until the array length is met.

### **While, Do-While, Do-Until**

A third type of loop that PowerShell supports involves setting a condition which either allows the loop to process as long as the condition is true or until it is met.

**While** and **Do-While** loops are both used to perform an action while the condition evaluates to **$true**, and differ only in their syntax. **Do-Until** loops have similar syntax to Do-While, but stop processing once the condition statement is met.

As an example the following two loops function identically, only the condition is reversed:

```
$i=1 
Do {   
$i    
$i++   
 }While ($i -le 10)
```

![](https://cdn.cyberranges.com/public/user/621880967733a30007fe2cff/2766c2ca_Screenshotfrom2022-04-2816-24-35.png)

```

$i=1
Do {  
$i    
$i++  
  }Until ($i -gt 10)
```

![](https://cdn.cyberranges.com/public/user/621880967733a30007fe2cff/ab6edaba_Screenshotfrom2022-04-2816-27-21.png)

While loops perform identically to Do-While loops, only the syntax is altered slightly.

```
$i=1
While ($i -le 10){  
  $i  
  $i++
    }
```

![](https://cdn.cyberranges.com/public/user/621880967733a30007fe2cff/9cbf7137_Screenshotfrom2022-04-2816-50-10.png)

In some situations you may need to exit a loop early based on something other than the loops condition. In this case the **Break** keyword can be invoked in order to exit out of the loop.

```
$i=1
While ($true) { 
   $i 
   $i++  
  if ($i -gt 10) {
        Break      
  }    
}
```

![](https://cdn.cyberranges.com/public/user/621880967733a30007fe2cff/dfe924a5_Screenshotfrom2022-04-2817-02-23.png)

The above example shows the same functionality but uses $true which runs infinitely but **break** keyword exits out of the loop at the specified condition

### **ForEach-Object**

This is the best way to loop through an object. It require only an object and a script block containing the commands to be performed on each member of the object.

The simplest way of passing these parameters is by piping the objects to the ForEach-Object and placing the script block as the first parameter.

`Get-Process | ForEach-Object {$_.ProcessName}`  
  

![](https://cdn.cyberranges.com/public/user/621880967733a30007fe2cff/697a5652_Screenshotfrom2022-04-2817-04-10.png)

The above gets the value of ProcessName property of each process on the computer

It supports the **begin, process and end** blocks.

## **EXAMPLES**

This first example divides integers in an array

```
112314, 23422, 567567 | ForEach-Object -Process {$_/1024}
```

![](https://cdn.cyberranges.com/public/user/621880967733a30007fe2cff/b65671aa_Screenshotfrom2022-04-2817-06-09.png)

This example gets the value of the **Path** property of all installed PowerShell modules by using the **MemberName** parameter of the `ForEach-Object` cmdlet.

```
Get-Module -ListAvailable | ForEach-Object -MemberName Path
```

![](https://cdn.cyberranges.com/public/user/621880967733a30007fe2cff/f6badd83_Screenshotfrom2022-04-2817-08-53.png)

## **SWITCH**

The switch statement is equivalent to a series of if-statements. It allows a variable to be tested for equality against a list of values. Each value is called a case and the variable switched on is checked for each case

```
switch(<test-value>) {
   <condition> {<action>} 
      break; // optional
   <condition> {<action>} 
      break; // optional
   <condition> {<action>} 
      break; // optional
}
```

![](https://cdn.cyberranges.com/public/user/621880967733a30007fe2cff/51f63499_switch_statement.jpg)

A switch statement without a break

```
switch(3){
   1 {"One"}
   2 {"Two"}
   3 {"Three"}
   4 {"Four"}
   3 {"Three Again"}
}
```

the output is

![](https://cdn.cyberranges.com/public/user/621880967733a30007fe2cff/2b0de593_Screenshotfrom2022-04-2817-10-01.png)

A switch statement with a break

```
switch(3){
   1 {"One"}
   2 {"Two"}
   3 {"Three"; break }
   4 {"Four"}
   3 {"Three Again"}
}
```

the output is

![](https://cdn.cyberranges.com/public/user/621880967733a30007fe2cff/81030474_Screenshotfrom2022-04-2817-11-25.png)

A switch statement with an array as input

```
switch(4,2){
   1 {"One"}
   2 {"Two"}
   3 {"Three"; break }
   4 {"Four"}
   3 {"Three Again"}
}
```

the output is

![](https://cdn.cyberranges.com/public/user/621880967733a30007fe2cff/c6abdfa0_Screenshotfrom2022-04-2817-12-18.png)

## **CONCLUSION**

This scenario gives you core fundamental knowledge in script writing in PowerShell