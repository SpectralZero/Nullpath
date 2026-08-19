Aliases are very useful when it comes to fast working in Linux. You can use alias to run a long or hard to remember command with a simple word. There are two types of aliases – temporary and permanent. This tutorial is going to cover both topics. All commands have been executed in CentOS7, but they are also compatible with other Linux distros.

Temporary aliases are very easy to create and remove, but they will be lost after terminal## View Aliases

## **VIEW ALIASES**

To view the list of all aliases, you can type:

```
$ alias
```

or

```
$ alias -p
```

## **CREATE TEMPORARY ALIASES**

To create a temporary alias, type the following command format in the terminal:

```
$ alias alias_name=’command’
```

Creating a temporary alias is very helpful if you are going to run a command after doing changes on the system. For example, you can define `alias` to check the storage usage of the disk and type the alias every time you need to run the desired command. In this particular case, you add the following alias:

```
$ alias disk='df -h'
```

Afterward, to check disk space run `disk` and you will see output like this:

```
$ disk
Filesystem           Size  Used Avail Use% Mounted on
devtmpfs             224M     0  224M   0% /dev
tmpfs                239M     0  239M   0% /dev/shm
tmpfs                239M  3.4M  236M   2% /run
tmpfs                239M     0  239M   0% /sys/fs/cgroup
/dev/mapper/cl-root  2.5G  1.3G  1.2G  53% /
/dev/vda1            283M  109M  156M  42% /boot
tmpfs                 48M     0   48M   0% /run/user/1000
```

Besides of creating temporary aliases, you can define permanent aliases which will be usable whenever you want and won’t be lost even after system reboot. Here are some basic alias examples that are predefined in most of Linux distributions, though it might differ in some distributions:

```
alias rm=’rm -i’

alias ll=’ls -alF’

alias la=’ls -A’
```

You can verify this using the `type` command, for example, checking 'll` command is aliased to which command in CentOS7:

```
$ type ll
ll is aliased to `ls -l --color=auto'
```

Note that alias command applies only to the current session.

## **CREATE PERMANENT ALIASES**

To define a permanent alias, you should add it in ~/.bashrc file. Also, you can have a separate file for all aliases (`~/.bash_aliases`) but to make this file to work you must append the following lines at the end of the `~/.bashrc` file, using vi editor:

```
$ vi ~/.bashrc
...
if [ -f ~/.bash_aliases ]; then

. ~/.bash_aliases

fi
...
```

Then create the `.bash_aliases` file at the home directory

```
$ touch .bash_aliases
```

Also, you can use the following command to add an alias without opening the `~/.bash_aliases` file.

```
$ echo "alias process='ps -aux`" >> ~/.bash_aliases
```

This alias helps list all processes in the system.

All created aliases will work next time you log in to via ssh or open a new terminal. To apply aliases immediately, you can use the following command:

```
$ source ~/.bash_aliases
```

or

```
$ . ~/.bash_aliases
```

In the second command, the “.” acts as source command. Run the new aliased `process` command.

```
$ process
USER       PID %CPU %MEM    VSZ   RSS TTY      STAT START   TIME COMMAND
root         1  0.0  2.6 178248 13160 ?        Ss   06:16   0:00 /usr/lib/systemd/systemd --switched-root --system --deserialize 18
root         2  0.0  0.0      0     0 ?        S    06:16   0:00 [kthreadd]
root         3  0.0  0.0      0     0 ?        I<   06:16   0:00 [rcu_gp]
root         4  0.0  0.0      0     0 ?        I<   06:16   0:00 [rcu_par_gp]
root         6  0.0  0.0      0     0 ?        I<   06:16   0:00 [kworker/0:0H-kblockd]
root         7  0.0  0.0      0     0 ?        R    06:16   0:00 [kworker/u2:0-events_unbound]
root         8  0.0  0.0      0     0 ?        I<   06:16   0:00 [mm_percpu_wq]
root         9  0.0  0.0      0     0 ?        S    06:16   0:00 [ksoftirqd/0]
root        10  0.0  0.0      0     0 ?        R    06:16   0:00 [rcu_sched]
root        11  0.0  0.0      0     0 ?        S    06:16   0:00 [migration/0]
```

## **REMOVE ALIASES**

To remove an alias, run the following command:

```
$ unalias alias_name
```

To remove all defined aliases, you run the following command:

```
$ unalias -a
```

After running the above command, try running the `process` command you aliased earlier, you will get a bash error.

```
   $ process
   -bash: process: command not found
```

Note that `unalias` command also applies only to the current session. To remove a permanent alias, you delete the appropriate entry in the `~/.bash_aliases` file.

As mentioned before you can use `unalias` command to remove an alias, but that applies only to the current session and if you open a new terminal (or logging in via ssh) the permanent aliases will still be available.

**Demonstration** On the current terminal session type the command `bash`

```
$ bash
```

Next run the `process` command. It should give the output of `ps -aux` as aliased

```
$ process
USER       PID %CPU %MEM    VSZ   RSS TTY      STAT START   TIME COMMAND
root         1  0.0  2.6 178248 13160 ?        Ss   06:16   0:00 /usr/lib/systemd/systemd --switched-root --system --deserialize 18
root         2  0.0  0.0      0     0 ?        S    06:16   0:00 [kthreadd]
root         3  0.0  0.0      0     0 ?        I<   06:16   0:00 [rcu_gp]
root         4  0.0  0.0      0     0 ?        I<   06:16   0:00 [rcu_par_gp]
root         6  0.0  0.0      0     0 ?        I<   06:16   0:00 [kworker/0:0H-kblockd]
root         7  0.0  0.0      0     0 ?        R    06:16   0:00 [kworker/u2:0-events_unbound]
...
```

To permanently remove the alias, edit the `.bash_aliases` file by `$ vi ~/.bash_aliases` and remove the specific alias entry. In this case, you will be removing the entry `alias process='ps -aux` . Run the command `$ source ~/.bash_aliases` for the changes to take effect. This permanently removes the `process` command aliased.

> **Note** that if you have a permanent alias (e.g. alias ping=’ping google.com’) and you add a temporary alias during your session with the same name (e.g. alias ping=’ping facebook.com’), the temporary one will have higher privileges during the current session. Thus, if you type ping you will actually ping to facebook.com and not google.com until you ssh login again.

Now you know how to add aliases in Linux and make them work for you.

This brings us to the end of this scenario. Remember to share, rate and provide feedback to the author. See you soon.