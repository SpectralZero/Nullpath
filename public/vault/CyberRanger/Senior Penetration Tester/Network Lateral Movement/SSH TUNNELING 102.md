## **INTRODUCTION**

In this second installment of SSH Tunneling we will be covering Reverse Port Forwarding. Ensure to have a look at SSH Tunneling 101 before tackling this one.

## **LAB ACCESS GUIDELINES**

To support completion of this scenario, you are provided with the below Kali Linux VM.

Browser based access is provided via the web service for GUI.

|**VM**|**IP**|**Username**|**Password**|
|---|---|---|---|
|Kali|192.168.125.100|kali|hacker|

For VPN access steps see the Rules section.

## **REVERSE PORT FORWARDING**

Reverse Port Forwarding is the opposite of Local Port Forwarding. When an ssh connection is established a port is opened on the target server and the connection forwarded to a local port on the client side.

Think of the following situation, a developer is working on a web app on their laptop then comes a need to briefly showcase the progress of the app. Since the web app is only hosted on their laptop and

this is usually in a restricted internal network, he can use reverse port forwarding to expose the web app on a publicly reachable server for ease of demonstration. The developer will create a ssh tunnel

from his laptop to a publicly exposed server and open a port such that when a connection is established on the public server it's forwarded through the ssh tunnel to the local web server.

> For the above to be successful without the external users having to ssh into the public server first, the server needs to have the following configuration enabled in the **sshd_config** to have the port on the server side accessible.
> 
> `GatewayPorts yes`
> 
> This allows for the port to bind on all interfaces otherwise it would only bind to localhost and external users would need to first ssh into the external server.

The below general command syntax is used for reverse port forwarding.

```
ssh -R      [server side]     :       [client side]                 user@server
ssh -R   [interface IP]:[port]:[destination IP]:[destination port]  user@server
```

On the **server side** section we specify two things:

- Interface IP to listen on (can only be done if GatewayPorts is enabled). If the interface IP is not specified, **localhost** will be used by default.
    
- port to listen on
    

On the **client side** section we specify two things:

- the destination IP. Destination IP can be any IP that the client has access to. If destination IP isn’t specified then localhost on the client side will be used by default.
    
- destination port
    

In our case, the developer would perform reverse port forwarding as below:

```
ssh -R 99.99.99.99:8080:127.0.0.1:80 user@99.99.99.99
```

Having specified the server interface, external users will connect to 99.99.99.99:8080 and the connection will be forwarded to 127.0.0.1:80 and the web app will be accessible as illustrated

below. This needs `GatewayPorts` to be enabled. Otherwise with default configuration, the external users will first need to access the public server via ssh.

![](https://cdn.cyberranges.com/public/user/62877aec574e500007cce936/a10d274a_pivot2.png)

Let's look at another scenario. You have just got a shell (could be through some sort of exploit or phish) from a machine and this machine is connected to a internal network

you would like to pivot to. This vulnerable machine is behind a firewall and can only make outbound connections. In this case we can connect to our publicly exposed

server and create a reverse port forward and tunnel connections back to the internal network and attack an internal server.

As illustrated below, we have shell access on the compromised host. We can tunnel to the internal web server by performing a reverse port forward once we connect

to our publicly exposed server. Then from the server we can run any of our attack tools against the internal web server - **10.10.15.20:80.**

> Please note in this scenario - the kali machine is the **server side** and the compromised host is the **client side**

![](https://cdn.cyberranges.com/public/user/62877aec574e500007cce936/2df786fb_pivot4.png)

### **Hands on**

Similar to our first use case, let's create a simple web server on our kali machine using the below command.

```
python3 -m http.server
```

![](https://cdn.cyberranges.com/public/user/62877aec574e500007cce936/aac58a22_pivot7.png)

Then in another terminal window we can ssh into the server 192.168.125.10 with credentials `john : john` and configure the reverse port forward to open port 8080 on the server side and forward the connections to port 8000 on our

kali machine.

```
ssh -R 8080:127.0.0.1:8000 john@192.168.125.10
```

After sometime we should see connections arrive at our web server.

![](https://cdn.cyberranges.com/public/user/62877aec574e500007cce936/578bbc25_2022-06-06_18-44.png)

For the second use case, we start by opening a netcat listener to receive a shell from the compromised host (wait for about a minute or less).

```
sudo nc -lvnp 443
```

Once we get the shell we first upgrade to a stable tty shell then run perform the reverse port forward to access the internal web server.

```
python3 -c "import pty;pty.spawn('/bin/bash')"
```

![](https://cdn.cyberranges.com/public/user/62877aec574e500007cce936/a748159e_pivot8.png)

With the below command in the compromised shell session we can tunnel and access the internal web server. Creds `kali : hacker`

```
ssh -R 8080:10.10.15.10:80 kali@192.168.125.100
```

![](https://cdn.cyberranges.com/public/user/62877aec574e500007cce936/d0080d20_2022-06-06_19-38.png)

Once the connection is established we can launch access the web server from our browser on **http://127.0.0.1:8080**.

![](https://cdn.cyberranges.com/public/user/62877aec574e500007cce936/7e14ae92_2022-06-06_19-45.png)

## **CONCLUSION**

We have successfully looked at reverse port forwarding and how it can be applied for system administration and penetration testing. Go ahead and fill in the provided questions.