Time is an important aspect in Linux systems, especially in critical services such as cron jobs. Having the correct time on the server ensures that the server operates in a healthy environment that consists of distributed systems and maintains accuracy in the workplace.

In this scenario, we will focus on how to set time/date/timezone and to synchronize the server clock with your CentOS7 Linux machine.

## **CHECK CURRENT TIME**

You can verify the current time and date using the `date` and the `timedatectl` commands. These Linux commands can be executed straight from the terminal as a regular user or as a superuser. The commands are handy usefulness of the two commands is seen when you want to correct a wrong time from the command line.

### Using the date command

Run the command date as follows.

```
$ date
Tue Nov 19 04:33:37 EST 2019
```

You can also use the same command to check a date 2 days ago.

```
$ date --date="2 days ago"
Sun Nov 17 04:47:30 EST 2019
```

### Using the timedatectl command

To check the status of the time on your system as well as the present time settings, use the command timedatectl as shown

```
$ sudo timedatectl
```

or

```
$ sudo timedatectl  status
```

Output

```
Local time: Tue 2019-11-19 04:48:34 EST
      Universal time: Tue 2019-11-19 09:48:34 UTC
            RTC time: Tue 2019-11-19 09:48:34
           Time zone: America/New_York (EST, -0500)
         NTP enabled: yes
    NTP synchronized: yes
     RTC in local TZ: no
          DST active: no
     Last DST change: DST ended at
                      Sun 2019-11-03 01:59:59 EDT
                      Sun 2019-11-03 01:00:00 EST
     Next DST change: DST begins (the clock jumps one hour forward) at
                      Sun 2020-03-08 01:59:59 EST
                      Sun 2020-03-08 03:00:00 EDT
```

## **CHANGING TIME**

We use the `timedatectl` to change system time using the format HH:MM: SS. HH stands for the hour in 24-hour format, MM stands for minutes and SS for seconds. From the timedatectl status output, NTP(Network Time Protocol) is enabled, disable it first before changing time.

```
$ sudo timedatectl set-ntp 0
```

Setting the time to 09:08:07 use the command as follows (using the timedatectl)

```
$ sudo timedatectl set-time 09:08:07
```

Confirm the time settings

```
$ sudo date
Tue Nov 19 09:08:10 EST 2019
```

### Using date command

Changing time means all the system processes are running on the same clock, putting the desktop and server at the same time. From the command line, use date command as follows;

```
$ sudo date +%T -s "10:13:13"
10:13:13
```

Where,  
  
• 10: Hour (hh)  
  
• 13: Minute (mm)  
  
• 13: Second (ss) To change the locale to either AM or PM use the %p in the following format.

```
$ sudo date +%T%p -s "6:10:30AM"
06:10:30AM


$ sudo  date +%T%p -s "12:10:30PM"
12:10:30PM
```

## **CHANGE DATE**

Generally, you want your system date and time to be set automatically. If for some reason you have to change it manually using the date command, you can use this command :

```
$ sudo date --set="20191118 14:54:00"
Mon Nov 18 14:54:00 EST 2019
```

It will **set** your current date and time of your system into 'November 18, 2019' and '14:54:00 Hrs'. Please note, that you **must** have _root_ privilege to do this.

You can use `timedatectl` to set the time and the date respectively. The accepted format is **_YYYY-MM-DD, YYYY_** _YY_ represents the year, _MM_ the month in two digits and _DD_ for the day in two digits. Changing the date to 14 February 2020, you should use the following command;

```
$ sudo timedatectl set-time 20200214
```

### Create custom date format

To create custom date format, **use a plus sign (+)**

```
$ sudo date +"%d-%m-%Y"
19-11-2019
```

where %d is the Date %m is the Month %Y is the year

```
$ sudo date +%D
11/19/19
```

**%D** format follows **Year/Month/Day format**.

You can also put the day name if you want. Here are some examples :

```
$ sudo date +%a-%b-%d-%y
Tue-Nov-19-19

$ sudo date +%A-%B-%d-%Y
Tuesday-November-19-2019

$ sudo date +%A-%B-%d-%Y-%T
Tuesday-November-19-2019-07:26:57

$ sudo  date +%A-%B-%d-%Y-%c
Tuesday-November-19-2019-Tue 19 Nov 2019 07:28:40 AM EST
```

## **LIST/CHANGE TIME ZONE**

Changing the time zone is crucial when you want to ensure that everything synchronizes with the Network Time Protocol. The first thing to do is to list all the region’s time zones using the list-time zones option or grep to make the command easy to understand

```
$ sudo timedatectl list-timezones
Africa/Abidjan
Africa/Accra
Africa/Addis_Ababa
Africa/Algiers
Africa/Asmara
Africa/Bamako
Africa/Bangui
```

The above command will present a scrollable format.

> This output is limited to just a few timezones.

The recommended timezone for servers is UTC as it doesn't have daylight savings. If you know the specific time zones, set it using the name using the following command.

```
$ sudo timedatectl set-timezone Africa/Nairobi
```

> This sets the timezone to Africa/Nairobi

To display timezone, execute

```
$ sudo timedatectl | grep "Time"
       Time zone: Africa/Nairobi (EAT, +0300)
```

## **SET THE LOCAL-RTC**

The Real-time clock (RTC) which is also referred to as the hardware clock is independent of the operating system and continues to run even when the server is shut down.

Use the following command to turn it off.

```
$ sudo  timedatectl set-local-rtc 0
```

In addition, use the following command to turn on the local time;

```
$ sudo  timedatectl set-local-rtc 1
```

## **CHECK/CHANGE CMOS TIME**

The computer CMOS battery will automatically synchronize time with system clock as long as the CMOS is working correctly.

Use the `hwclock` command to check the CMOS date as follows;

```
$ sudo hwclock
Tue 19 Nov 2019 03:39:47 PM EAT  -0.847537 seconds
```

To synchronize the CMOS date with system date, use the following command;

```
$ sudo hwclock --systohc
```

To have the correct time for your Linux environment is critical because many operations depend on it. Such operations include logging events and corn jobs as well. We hope you found this scenario useful.

This brings us to the end of this scenario. Remember to share, rate and provide feedback to the author. See you soon.