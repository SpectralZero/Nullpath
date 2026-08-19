## INTRODUCTION

SSH Tunneling (Port Forwarding) leverages an encrypted SSH connection to relay data between endpoints, providing a secure transport for cleartext protocols like VNC and a method to bypass network segmentation. Given that `AllowTcpForwarding` is enabled by default in standard sshd_config files, this capability is frequently available and actionable in production environments. In this scenario, you will use the provided Kali Linux VM to configure Local Port Forwarding and ProxyJump. These techniques will allow you to securely tunnel traffic from a local client to a remote destination, granting access to restricted internal assets such as web servers and SSH endpoints.

> |   |   |
> |---|---|
> ||**Key Point: Default Configurations**|
> 
> The option **AllowTcpForwarding** is set to **yes** by default in most sshd_config files. This means even if you don't have a full interactive shell, if you have valid SSH credentials, you can often still create tunnels.

## LAB ACCESS GUIDELINES

To support completion of this scenario, you are provided with the following Kali Linux VM.

Browser-based access is provided via the web service for the GUI.

|   |   |   |   |
|---|---|---|---|
|**VM**|**IP**|**Username**|**Password**|
|Kali|192.168.125.100|kali|password|

For VPN access steps, see the Rules section.

## OBJECTIVE

You'll use the Kali VM to make local port forwarding. By the end, you’ll have a clear understanding of how to effectively make local port forwarding. This gives you a practical look at how SSH tunneling works in a controlled setting.

## LOCAL PORT FORWARDING

To securely access internal services (like databases or web apps) from an external network without exposing them publicly, we use Local Port Forwarding. This mechanism allows the SSH client to listen on a specific local port and forward that traffic through an encrypted tunnel to a destination server.

Think of the following use case. A developer is building a web application on their laptop and has set up a database server in the office. When they go home, they don’t have direct access to the database server in the office, as it is inside the office's internal network.

For them to continue development, they can use local port forwarding connecting through a jumpbox that is publicly accessible and has access to the office's internal network.

The below general command syntax is used for local port forwarding.

```
ssh -L [client side] : [server side] user@server
ssh -L [interface IP]:[local port]:[destination IP]:[destination port] user@server
```

> |   |   |
> |---|---|
> ||**Easy to Confuse: Interface vs. Destination**|
> 
> It is common to confuse the **Interface IP** (first section) with the **Destination IP** (third section). Remember: The Interface IP determines where the tunnel _listens_ on your machine (e.g., localhost), while the Destination IP is where the traffic effectively _exits_ the tunnel on the remote side.

To configure the tunnel effectively, specific parameters must be defined for both the client (local) and server (remote) sides. The table below breaks down these requirements:

|   |   |   |
|---|---|---|
|Configuration Side|Parameters Required|Details|
|**Client Side**|Interface IP|The IP to listen on. If not specified, `localhost` is used by default.|
|**Client Side**|Local Port|The local port number you will connect to.|
|**Server Side**|Destination IP|Any IP the server can access. If not specified, `localhost` (relative to the server) is used.|
|**Server Side**|Destination Port|The port on the target machine you want to reach.|

In our use case example, the developer would perform local port forwarding as below.

```
ssh -L 3306:192.168.125.8:3306 user@99.99.99.99
```

As we can see, we don’t have an interface IP specified, therefore, localhost will be used. The local port will be 3306.

Now, on the server side, the destination IP 192.168.125.8 is the database server in the office internal network that has the port 3306 open. 3306 is the default MySQL service port. This connection will be tunneled through the 99.99.99.99 that is publicly accessible and has access to the office's internal network.

After the connection is established, the developer can access the DB on 127.0.0.1:3306 as if they are in the office.

![](https://cdn.cyberranges.com/public/user/62791b79574e500007cc1599/a2542495_1.png)

> |   |   |
> |---|---|
> ||**Watch out for this: Implicit Bind Addresses**|
> 
> If you do not specify an interface IP on the client side (e.g., you just use `8080:target:80`), the tunnel will bind to **localhost** (127.0.0.1) by default. This is secure but means other devices on your local network cannot use your tunnel. To allow others to use it, you must bind to 0.0.0.0 or the specific LAN IP.

Let’s look at another use case. Say for example, a developer is building a web app, but since the app is in development and may not have the most secure code, it can only be hosted on the localhost of the development server. For the developer to access the web app on their browser, they would use Local Port Forwarding.

```
ssh -L 8080:127.0.0.1:80 user@192.168.125.90
```

Using the above command, they can access the web app hosted inside the development server (192.168.125.90) by visiting 127.0.0.1:8080 in their browser.

![](https://cdn.cyberranges.com/public/user/62791b79574e500007cc1599/4ccc93d9_2.png)

### Hands On

Using the above-explained concepts, we will perform local port forwarding in our lab to access an internal web server and read a flag.

![](https://cdn.cyberranges.com/public/user/62791b79574e500007cc1599/c9662fe0_pivot.png)

As illustrated in the image above, we only have access to 192.168.125.10, and we need to access the web server running on 10.10.15.10.

Access the Kali VM provided and run the following local port forwarding command. We'll access the entrypoint server with credentials john : john.

```
ssh -L 8080:10.10.15.10:80 john@192.168.125.10
```

Once the command is successful, we can then access the web server by loading http://127.0.0.1:8080 in the browser.

![](https://cdn.cyberranges.com/public/user/62791b79574e500007cc1599/f888e742_nginx.png)

We successfully gained access to the internal web server.

Local Port Forwarding is not only useful for day-to-day dev or sysadmin tasks, but also for pentesters and red teamers when trying to perform lateral movement and exploit more systems in the network of an organization.

**NOTE:** When you run the SSH command for port forwarding, the session will remain open. You need to keep this terminal window open to maintain the tunnel. You can use the `-f` (fork to background) and `-N` (no command) flags if you want to run the tunnel in the background without an interactive shell.

> |   |   |
> |---|---|
> ||**Reflection Point: Scaling Connections**|
> 
> If you needed to connect to 15 different internal SSH servers, would setting up individual local port forwards (e.g., ports 2001, 2002, 2003...) for every single one be efficient? How would that impact your cognitive load?
> 
> ```
> Model Answer: Setting up 15 separate tunnels is inefficient and error-prone. It requires managing a map of local ports to remote IP addresses manually. A more scalable solution, like ProxyJump, allows dynamic routing without manual port mapping.
> ```

Having successfully bypassed network segmentation using Local Port Forwarding to access a single web service, we will now look at streamlining connections to internal SSH targets using ProxyJump, which simplifies the chaining process.

## PROXYJUMP

While Local Port Forwarding is effective for individual services, accessing internal SSH servers can be cumbersome if you have to manually forward ports for every connection. The ProxyJump feature simplifies this by automating the connection through a bastion host (jumpbox) directly to the internal target in a single command.

The command syntax is usually as below:

```
ssh -J user@jumpbox user@targetserver
```

You can also specify more than one jumpbox, separating them with a comma if the target machine is two networks deep.

```
ssh -J user@jumpbox1,user@jumpbox2 user@targetserver
```

![](https://cdn.cyberranges.com/public/user/62791b79574e500007cc1599/9bb38eff_pivot1.png)

As the above image illustrates, let's use ProxyJump to access SSH on 10.10.15.8 through 192.168.125.10. The credentials are john : john , kevin : kevin

```
ssh -J john@192.168.125.10 kevin@10.10.15.8
```

We get prompts to provide credentials to both servers, and we then get an SSH session on the target server.

![](https://cdn.cyberranges.com/public/user/62791b79574e500007cc1599/0d328eb7_pjump.png)

## CONCLUSION

In this scenario, you successfully configured SSH Local Port Forwarding to access a restricted internal web server and utilized ProxyJump to streamline SSH connections through a bastion host. These techniques enable secure navigation through segmented networks, allowing direct interaction with internal assets for assessment or administration without exposing them to the public internet. Mastering these tunneling methods is essential for maintaining secure workflows in complex network environments.