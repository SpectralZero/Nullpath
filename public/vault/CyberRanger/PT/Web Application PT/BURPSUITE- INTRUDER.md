## **INTRODUCTION**

In the previous scenarios, we have seen some basics of how you can intercept requests using the Proxy tool and manipulate the requests to reissue them and see how the target server handles them. In this scenario, we will look at the Intruder tool, which is a powerful tool that can be used to automate customized attacks against target servers.

Its fuzzing capabilities make it a powerful tool for any web app pentesters in directory and file discovery and finding vulnerabilities like SQL injections, IDORs, and even default credentials. In the community version, the speed is limited and therefore can take long when sending a huge number of requests.

## **LAB ACCESS GUIDELINES**

To support the completion of this scenario, you are provided with a Kali VM.

Browser-based access is provided via the web service for GUI.

|**VM**|**IP**|**Username**|**Password**|
|---|---|---|---|
|Kali|192.168.125.12|kali|password|

For VPN access steps, see the Rules section.

> Burp Suite has already been installed and configured for you. You can access it as shown below:

![](https://cdn.cyberranges.com/public/user/62f6094ffc833500085c7053/9d02820a_burpsuite.png)

## **INTRUDER**

Burp Suite's Intruder is the perfect tool for attacks that need to be automated, such as brute-force attacks or fuzzing of applications. A good use-case would be a login page that requires a user to enter credentials in order to log in. Intruder can be used to brute-force both the username and password to find **weak credentials** or even default credentials. You can also load payloads for different vulnerabilities such as **SQL injection** payloads and brute-force those against parameters and investigate the server responses to see if an application is vulnerable.

Let us look into some of its functionalities.

![](https://cdn.cyberranges.com/public/user/62f6094ffc833500085c7053/0c772e1e_intruder1.png)

To begin using Intruder, you need to send a request from anywhere in Burp Suite to use it, for example from the Proxy tab.

Fire up the terminal and spin an instance of OWASP juice shop

![](https://cdn.cyberranges.com/public/user/62f6094ffc833500085c7053/bc3928d3_terminal.png)

```
sudo docker run -d --rm -p 3000:3000 bkimminich/juice-shop
```

Access it on the browser using the URL:

```
http://localhost:3000
```

> Firefox browser is used for the scenario.

![](https://cdn.cyberranges.com/public/user/62f6094ffc833500085c7053/6beb7b22_firefox.png)![](https://cdn.cyberranges.com/public/user/62f6094ffc833500085c7053/099892fc_owasp1.png)

Head over to the login page.

![](https://cdn.cyberranges.com/public/user/62f6094ffc833500085c7053/313aa3a0_login3.png)

After creating a test account, fire up the FoxyProxy extension and confirm you have Burpsuite setup as the proxy.

![](https://cdn.cyberranges.com/public/user/62f6094ffc833500085c7053/cfe3d09b_foxyproxy1.png)

Ensure the Proxy Intercept is on.

![](https://cdn.cyberranges.com/public/user/62f6094ffc833500085c7053/be209225_intercept1.png)

Submit a login request as shown below:

![](https://cdn.cyberranges.com/public/user/62f6094ffc833500085c7053/5b95da5c_login1.png)

Head over to the Proxy Intercept tab to observe the intercepted request:

![](https://cdn.cyberranges.com/public/user/62f6094ffc833500085c7053/0b60b7af_intercepted3.png)

The request can also be viewed in the **Logger** tab, which keeps a history of previous requests in the application

![](https://cdn.cyberranges.com/public/user/62f6094ffc833500085c7053/c3ad4ecb_logger.png)

Right-click, and send the request to Intruder

![](https://cdn.cyberranges.com/public/user/62f6094ffc833500085c7053/9a305560_intruder2.png)

Observe your request in Intruder.

![](https://cdn.cyberranges.com/public/user/62f6094ffc833500085c7053/e1f36333_intruder3.png)

There are 4 tabs:

- Positions
    
- Payloads
    
- Resource Pool
    
- Options.
    

### **POSITIONS**

For any request sent to Intruder, it gets scanned for any possible parameter values that can be substituted for variables. In the Positions tab, you can configure these variable positions, which is where your payload will be inserted. You can also choose an attack type, which we will discuss.

Below, you can see our variables that have been automatically inserted into the email and password values.

![](https://cdn.cyberranges.com/public/user/62f6094ffc833500085c7053/5f3f7713_positions1.png)

### **Attack Types**

There are different attack types in Intruder

![](https://cdn.cyberranges.com/public/user/62f6094ffc833500085c7053/709ddd68_attack1.png)

### 1. Sniper

This attack type uses a single set of payloads. The payload can be injected into one or more payload positions, e.g. email and password fields. One payload position is tested at a time, therefore, when there are several positions the attack will act on each variable position independently before moving to the next.

![](https://cdn.cyberranges.com/public/user/62f6094ffc833500085c7053/76ab5cee_sniper.png)

### 2. Battering Ram

This attack type also uses a single set of payloads. The payload can be injected into one or more payload positions. The difference between this attack type and Sniper is that all payload positions are tested at the same time in Battering Ram.

![](https://cdn.cyberranges.com/public/user/62f6094ffc833500085c7053/91c5665f_batteringram.png)

### 3. Pitchfork

This attack type uses multiple sets of payloads. For each different payload position (up to 20), you can assign a different payload. All parameters are tested at the same time, with each having an item from its associated payload.

![](https://cdn.cyberranges.com/public/user/62f6094ffc833500085c7053/d12743a3_pitchfork.png)

### 4. Cluster Bomb

This attack type also uses multiple sets of payloads and a different payload set for each payload position. Unlike the Pitchfork attack, cluster bomb tests all specified parameters against all payload positions at a time i.e. if we have 3 payload sets and 3 parameters, each parameter will be tested against each payload set.

![](https://cdn.cyberranges.com/public/user/62f6094ffc833500085c7053/16fc98e8_clusterbomb.png)

### Payload Positions

In this section, we configure where we want the payloads to be inserted. Aside from adding payload positions to the request, you can also add positions to the target URL.

![](https://cdn.cyberranges.com/public/user/62f6094ffc833500085c7053/b3a987f3_payload_positions.png)

There are 2 ways of adding payload positions: Using the Auto button that automatically finds possible payload positions for you, and the **Add** button where you highlight your desired payload position and click on Add to set it.

You can click on **Clear** to remove all payload positions.

![](https://cdn.cyberranges.com/public/user/62f6094ffc833500085c7053/bd63f708_clear.png)

All configured payload positions will be removed.

![](https://cdn.cyberranges.com/public/user/62f6094ffc833500085c7053/745bd544_clear2.png)

Try to add a payload position by highlighting the email value field and clicking on **Add.** The value will be enclosed in **§** symbols that indicate the variable that will be substituted during the attack.

![](https://cdn.cyberranges.com/public/user/62f6094ffc833500085c7053/1967bdb8_add2.png)

Clear all payload positions by pressing **Clear** and then click on **Auto** to see the difference in how payload positions are inserted.

![](https://cdn.cyberranges.com/public/user/62f6094ffc833500085c7053/f69e03c2_payload_positions2.png)

The request is scanned and payload positions get automatically inserted for you.

## **PAYLOADS**

This tab lets you configure the payload set you are using for your attack. There are various sections that can be used to configure your payloads.

![](https://cdn.cyberranges.com/public/user/62f6094ffc833500085c7053/b83ad7ec_payloads1.png)

### 1. Payload Sets

The **Payload set** option depends on the attack type that you chose. This is where you configure what payload type you want for each payload set that you have.

Change the attack type to **Sniper,** investigate the changes on the Payload Sets.

![](https://cdn.cyberranges.com/public/user/62f6094ffc833500085c7053/d1bc370d_payloadsets.png)

Only 1 payload set is available. The same can be observed with **Battering Ram.** Now change the attack type to **Pitchfork.**

![](https://cdn.cyberranges.com/public/user/62f6094ffc833500085c7053/e0dd2755_payload_positions3.png)

The payload set increases to 4, the same amount as the number of payload positions that we had set before. The same can be observed with **Cluster Bomb.**

In the **Payload type** option, there are various payload types in Intruder.

The most common and simplest one that we will rely on is a **simple list** that allows you to configure a simple list of strings such as usernames as your payload.

![](https://cdn.cyberranges.com/public/user/62f6094ffc833500085c7053/f1975f38_simplelist.png)

We strongly encourage the reader to further research the other various payload types.

### 2. Payload Options

Once you have selected your payload type, you can proceed to configure its options. In the options, you can **paste** in or **load** your payload from a file. You can also **remove** specific items from the payload list you have loaded or **clear** the list altogether.

In the home directory, there is a **1050.txt** wordlist file. Let us Load it into the Payload Options. Click on **Load** as shown below:

![](https://cdn.cyberranges.com/public/user/62f6094ffc833500085c7053/b6574595_load.png)

Select **1050.txt** to upload the wordlist.

![](https://cdn.cyberranges.com/public/user/62f6094ffc833500085c7053/30195bc7_1050txt.png)

The word list is loaded as shown:

![](https://cdn.cyberranges.com/public/user/62f6094ffc833500085c7053/cf09f7fc_1050txt2.png)

### 3. Payload Processing

This section allows you to define rules that can be used to process payloads before they are sent.

![](https://cdn.cyberranges.com/public/user/62f6094ffc833500085c7053/1ff3a5f7_payloadprocessing.png)

You can add rules like **Match Replace** which uses regex to match a string in your payload and replace it with something else. This can be used to further customize your payloads for better functionality.

![](https://cdn.cyberranges.com/public/user/62f6094ffc833500085c7053/16f5cb49_matchreplace.png)

There are several other rules in place which we encourage the reader to research.

### 4. Payload Encoding

This setting can be used to URL-encode some characters in your payload to safely be processed during transmission

![](https://cdn.cyberranges.com/public/user/62f6094ffc833500085c7053/71cad6ff_payloadencoding.png)

## **RESOURCE POOL**

The resource pool is used to manage resource usage by Burp Suite. By default, you can send a maximum of 10 concurrent requests at a time.

![](https://cdn.cyberranges.com/public/user/62f6094ffc833500085c7053/00c957bb_resourcepool.png)

You can create a new resource pool specifying the number of maximum concurrent requests and delays between requests. Burp Suite Community edition limits you to a maximum of 10 requests at a time.

## **OPTIONS**

The Burp Suite Options contains various configurations you can use to further customize your attacks. You can use the various **Grep** options to extract useful responses from the attacks being triggered **e.g** prepping for status 200 codes.

![](https://cdn.cyberranges.com/public/user/62f6094ffc833500085c7053/6f6cd07a_Options.png)

You can also control behaviours on how Burp handles redirections by choosing to ignore or follow them.

Let us see how we can utilize the information we have learnt from Burp Intruder to carry out attacks.

## **LAB**

Spin up your OWASP instance and access the dashboard of the web application as shown.

![](https://cdn.cyberranges.com/public/user/62f6094ffc833500085c7053/4fb117eb_applejuice.png)

Click on one of the products to view the information. Notice that the admin of the site left a review.

![](https://cdn.cyberranges.com/public/user/62f6094ffc833500085c7053/da949a0b_reviews.png)

Since we now know his email, we can use Burp Intruder to brute force the password and see if the admin uses weak credentials, Head to the log-in page. Turn your foxy proxy extension and the Intercept tab on.

![](https://cdn.cyberranges.com/public/user/62f6094ffc833500085c7053/5573c239_foxyon.png)

Submit your request, it will be captured in the Proxy Intercept tab, Send the request to Intruder. You should have a request as shown:

![](https://cdn.cyberranges.com/public/user/62f6094ffc833500085c7053/8dbc83bc_payload-sets.png)

Clear the payload positions. Highlight the password field and click on **Add.** We are going to bruteforce only the password field. The appropriate attack type will be **sniper**

![](https://cdn.cyberranges.com/public/user/62f6094ffc833500085c7053/3652bce4_password.png)

Head over to the Payloads tab and select a wordlist

![](https://cdn.cyberranges.com/public/user/62f6094ffc833500085c7053/f32c1e8b_load2.png)

Load 1050.txt located in the home directory

![](https://cdn.cyberranges.com/public/user/62f6094ffc833500085c7053/c13763db_1050txt3.png)

Click on **Start Attack,** to begin the brute force process

![](https://cdn.cyberranges.com/public/user/62f6094ffc833500085c7053/08ba4e11_Attack.png)

Since we are using Burp Suite community, you will be flagged with the warning below. Click ok to proceed.

![](https://cdn.cyberranges.com/public/user/62f6094ffc833500085c7053/a88fa787_ok.png)

Requests will start flowing in as shown. You can click on the **status tab** to sort in ascending order and see if you get requests lower than 400

![](https://cdn.cyberranges.com/public/user/62f6094ffc833500085c7053/f1879ff3_status.png)

You will get the following:

![](https://cdn.cyberranges.com/public/user/62f6094ffc833500085c7053/5a592e26_pass2.png)

This means you have successfully brute-forced the password for the admin user!