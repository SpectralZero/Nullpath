In our previous scenario, we discussed user management in Linux/Unix, and we learnt that in LInux/Unix, there are three types of user accounts;

- The **super user** with unlimited privileges on the system
    
- The **normal user** that with no elevated privileges
    
- **System user** that is used to run system services
    

Well, in this scenario, we are going to learn about privilege escalation using sudo in Linux.

So what is **sudo**? sudo is an acronym for **superuser do** or **switch user, do**. It is a command that enables a user to run a single command with elevated root privileges.

sudo provides a safer way of elevating privileges as compared to logging in directly to the system as root or via the use of the Super User command, **su**.

So how can you run commands with elevated privileges using **sudo**?

As a normal system user, in order to run commands with elevated privileges using sudo command, you first need to be in _sudo group_ (or _wheel group_ for RHEL derivatives) or be added to sudoers file, **/etc/sudoers**. Note that it is safer to do your configuration under the **/etc/sudoers.d**.

## **ADDING USERS TO SUDO GROUP**

As stated above, you can acquire _sudo_ privileges by being added to _sudoers_ files. Basically, in _sudoers_ file, it is defined that any member of the **sudo or wheel** group should be able to run sudo commands.

See the lines below from **visudo** from CentOS and Ubuntu respectively.

```
Allows people in group wheel to run all commands
%wheel ALL=(ALL) ALL 
```

```
ALLOW MEMBERS OF GROUP SUDO TO EXECUTE ANY COMMAND
%sudo ALL=(ALL:ALL) ALL
```

However, the _sudoers_ security policy requires that most users authenticate themselves before they can use sudo. A password is not required if the invoking user is root, if the target user is the same as the invoking user, or if the policy has disabled authentication for the user or command.

> NOTE that a group is prefixed with `%`.

To add user to `wheel` or `sudo` group, you can use the `usermod` command in the following syntax;

```
usermod -aG sudo/wheel USERNAME 
```

Where;

- `a` means add the user to the supplementary group that will be specified with `G` option.
    
- `G` specifies the supplementary groups to which the user is being added.
    
- `sudo/wheel` specifies the group to add the user
    
- `USERNAME` specifies the name of the user being added to the sudo group.
    

For example, On Debian and its derivatives, to add a user called john to sudo group;

```
usermod -aG sudo john 
```

To confirm the groups of the user, use `id` command.

```
id john 
uid=1002(john) gid=1002(john) groups=1002(john),27(sudo)
```

On RHEL and its derivatives like CentOS;

```
usermod -aG wheel john 
id john 
uid=1001(john) gid=1001(john) groups=1001(john), 10(wheel)
```

## **ADDING USERS TO SUDOERS FILE**

Well, you can explicitly give users sudo privileges by adding them to the sudoers file. To edit the sudoers file, use the `visudo` command. This will open the sudoers file with your default editor. To use vim as your editor, simply run;

```
export EDITOR=vim 
```

Next, run visudo

```
visudo 
```

For example, to enable the user `john` to run commands with `sudo` privileges, simply add the line below on the sudoers file.

```
john ALL=(ALL:ALL) ALL 
```

If you need to allow specific group of users to run the command with sudo, simply add the line below replacing the `groupname` with your group.

```
%groupname ALL=(ALL:ALL) ALL 
```

To break down this line in simple terms;

- `john` or `groupname`: specifies the user or group being assigned the privileges.
    
- `ALL` (before =): Specify the host on which the user/group can have sudo privileges. This means that the user/group can use sudo on all hosts.
    
- `ALL:ALL` (within the brackets): The first part (`ALL:`) specifies the user while the (`:ALL`) specifies the group of the user.
    
- `ALL` (the last section): Specifies the command that the user can run. In this case, it means any command.
    

As another example, to allow a user called john to restart apache service as user root on all hosts, you would have a line like;

```
john ALL=(root) /bin/systemctl restart apache2 
```

Note that while adding sudo privileges for the user, it is safer to put the configurations under the `/etc/sudoers.d` directory for example;

```
echo "john ALL=(root) /bin/systemctl restart apache2" > /etc/sudoers.d/john
```

## **RUN COMMANDS AS SUDO**

Once you have the sudo rights, you can always run commands with sudo as;

```
sudo command
```

For example as a normal user, to install a package on the system, say on Ubuntu system, you would run;

```
sudo apt install packagename
```

## **RUN COMMANDS AS SUDO WITHOUT PASSWORD**

You will always be prompted to enter your password when you run commands with sudo. If you however want to run commands without being prompted for password, you can use the `NOPASSWD` tag.

For example, to enable user called `john` to restart ssh service on an Ubuntu system as any user without being prompted for password;

```
john ALL=(ALL) NOPASSWD: /bin/systemctl restart ssh
```

To restart ssh service as any user and any group;

```
john ALL=(ALL:ALL) NOPASSWD: /bin/systemctl restart ssh
```

You can simply put this line to sudoers file as follows;

```
echo "john ALL=(ALL) NOPASSWD: /bin/systemctl restart ssh" >> /etc/sudoers.d/john
```

To restart the service with sudo;

```
sudo systemctl restart ssh 
```

To run all sudo commands without password prompt as any user, group on all hosts, enter the line below in sudoers file.

```
username ALL=(ALL:ALL) NOPASSWD:ALL
```

## **ECHO CONTENT TO A FILE USING SUDO**

To echo content to a file using sudo command;

```
echo "text here" | sudo tee -a /path/to/file
```

## **RUN SUDO COMMAND AS ANOTHER USER**

It is also possible to run specific commands with sudo as another user. This is possible via the use of `-u user` or `--user=user` option. For example, to edit the file `/home/amos/test` as user amos;

```
sudo -u amos vim /home/amos/test 
```

`sudo` command has a lot of command line options that we have not covered in this scenario.

For a complete description of these command options, please consult `man sudo`

Want a detailed description about `sudoers`, check `man sudoers` You can also learn more on sudoers manual.

## **THE su COMMAND**

`su` command is an acronym for `substitute user`. It allows you to run commands with substitute user and group ID.

The `su` command line syntax is;

```
su [options...] [-] [user [args...]] 
```

When su is run with no command line arguments, it opens an interactive shell as root prompting you to enter root password. For exmple;

```
su Password: (ENTER ROOT PASSWD)
```

Also, when you have switched to the root user in this way, su doesn't change the current user home directory. However, it changes the HOME and the SHELL environment variables to those of the user you're switching to.

To simply switch to another user using the su command;

```
su user
```

This will prompt you to enter the `user` password in order to login.

If you. However, do not have the password of the user you are switching to and as normal user you have been assigned sudo privileges, you can simply use sudo to switch user. For example, to switch to root user without being prompted for root password;

```
sudo su
```

To switch to a normal user without being prompted for user password;

```
sudo su user
```

Where `user` is the `login name` for the user you are switching to.

It is however recommended to always use the `--login` or `-` or `-l` option when switching user. This ensures that, you assume the full environment of the user you are switching to as if you logged in directly as that user.

For example, to switch to a complete environment for the user root;

```
sudo su - 
```

or

```
sudo su -l 
```

or

```
sudo su --login
```

To switch to a complete environment for the user `user`;

```
sudo su - user 
```

or

```
sudo su -l user 
```

or

```
 sudo su --login user 
```

When switching to a different user, you can as well execute a specific command with the privileges of that user. For example to run `whoami` command as user, `user` using su;

```
sudo su - user -c whoami 
```

or

```
sudo su user -c whoami
```

It is also possible to switch to another user while keeping the current user environment unchanged by using the `-p` option

```
sudo su -p user
```

Read more about su options on `man su`.