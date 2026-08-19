## **INTRODUCTION**

MISP (Malware Information Sharing Platform) is an open-source threat intelligence and sharing platform used to store, correlate, and share indicators of compromise across teams and trust groups. It functions as a central repository for threat data from internal investigation teams, intelligence-sharing partners, commercial feeds, and malware analysis — making it a practical integration point for NIDS, SIEMs, and log analysis pipelines.

IOCs managed within MISP can originate from internal incident response, external sharing partners, or malware reverse engineers, and are accessible through a web interface for analysts and a REST API for automated systems pushing and pulling data.

This scenario covers installation and initial deployment of MISP on a virtual machine and on Ubuntu Server.

## **LAB ACCESS GUIDELINES**

To support completion of this scenario, you are provided with an Ubuntu VM that has MISP already installed.

|   |   |   |   |
|---|---|---|---|
|**VM**|**IP**|**Username**|**Password**|
|MISPInstallationServer|192.168.125.190|ubuntu|password|

For VPN access steps, see the Rules section.

With your lab environment in place, the sections below cover what MISP provides and how it handles data distribution before moving into the installation steps.

### Features of MISP

MISP includes several capabilities that make it a practical choice as an enterprise TIP. The most operationally relevant are:

**Data management**

- Data is stored in a structured format with an extensive support of cybersecurity indicators along fraud indicators as in the financial sector.
    
- It's an efficient IoC and indicators database allowing to store technical and non-technical information about malware samples, incidents, attackers and intelligence.
    
- MISP allows you to bulk-import, batch-import, free-text import, import from OpenIOC, GFI sandbox, ThreatConnect CSV or MISP format.
    
- You can also export IDS (Suricata, Snort, and Bro are supported by default), OpenIOC, plain text, CSV, MISP XML or JSON output to integrate with other systems (network IDS, host IDS, custom tools)
    

**Sharing and integration**

- It has a built-in sharing functionality to ease data sharing using different model of distributions. MISP can synchronize automatically events and attributes among different MISP. Advanced filtering functionalities can be used to meet each organization sharing policy, including a flexible sharing group capacity and an attribute level distribution mechanisms.
    
- With MISP, you can automatically exchange and synchronize data with other parties and trust-groups.
    
- It has an intuitive user interface for end-users to create, update and collaborate on events and attributes/indicators.
    
- Flexible API to integrate MISP with your own solutions. MISP is bundled with PyMISP which is a flexible Python Library to fetch, add or update events attributes, handle malware samples or search for attributes.
    

### How the information is shared among the MISP instances worldwide?

MISP controls data visibility at the event and attribute level through four distribution settings:

|   |   |
|---|---|
|**Distribution Setting**|**Scope**|
|Your organization only|Events visible only within the local MISP instance|
|This community only|Visible to all organisations in the same MISP server|
|Connected communities|Shared one hop further to directly connected MISP servers|
|All communities|Propagated across all reachable MISP instances|

> |   |   |
> |---|---|
> ||**Easy to confuse:** In MISP, "This community only" means organisations on the same MISP server — not a broader sharing network. "Connected communities" extends visibility one hop to directly peered servers. If your instance is not connected to other MISP servers, both settings behave identically.|

> |   |   |
> |---|---|
> ||Reflection Points**:** MISP offers four distribution levels for events and attributes. How would you determine the appropriate distribution setting for intelligence received from a trusted commercial feed that you do not want propagated beyond your immediate sharing partners?|

_The appropriate setting would be "Connected communities," which restricts distribution to directly peered MISP servers. "This community only" would prevent sharing with any external partners, while "All communities" would propagate the intelligence further than the trust relationship permits. The choice depends on the topology of your MISP federation and the terms of the commercial feed licence._

Understanding the distribution model is useful when planning which installation approach fits the intended trust group structure. The following section covers the supported deployment options.

### Installation

MISP supports deployment across multiple operating systems and environments. Supported installation methods include:

- Virtual Images
    
- Vagrant scripts
    
- Ansible roles
    
- Docker containers
    
- Puppet
    
- Shell scripts
    
- Cloud Images
    
- RPM packages
    
- DEB packages
    

This scenario covers two of these deployment paths: virtual machine import and Ubuntu shell script installation.

### Installation on a Virtual Machine

**NOTE:** The VMs don't have VirtualBox. This guide is purely for reference in the tutorial.

> |   |   |   |
> |---|---|---|
> |||**Key:** The MISP virtual appliance includes misp-dashboard and viper in addition to the core platform. In a production context, each component adds attack surface. Review what is enabled and exposed before connecting the instance to external networks or sharing partners.|

If you intend to test or deploy MISP on your virtual environment (Virtual Box or VMware), you simply need to download the preconfigured Virtual machine and import it. The virtual machine is available at https://vm.misp-project.org/. However, it is important to note that this image should only be used for testing purposes. Using it on production requires extra security review as it contains much more than MISP alone, including misp-dashboard and viper.

Importing the Virtual Machine is fairly easy, simply follow the following steps.

1. Download the MISP image
    
2. Launch Virtual Box and select “Import”  
    
    ![](https://cdn.cyberranges.com/public/user/62d01ee224b42e0007481d84/b8548331_import.png)
    
3. Select the correct path to the Image you downloaded.
    
    ![](https://cdn.cyberranges.com/public/user/62d01ee224b42e0007481d84/b62400a4_path.png)
4. Since this VM is already preconfigured, you might need to tweak the Appliance settings to better suit your needs, i.e., the amount of CPU and RAM to allocate
    
    ![](https://cdn.cyberranges.com/public/user/62d01ee224b42e0007481d84/51c71a05_appliancesettings.png)
    
5. With that done, you simply need to select Import and agree to the terms and conditions.  
    
    ![](https://cdn.cyberranges.com/public/user/62d01ee224b42e0007481d84/f37eb91a_softwareagreement.png)
6. Once the VM has been imported, you need to modify the network settings. To do this, select the VM and click on settings. On the network tab and choose the xxx network. Underneath it, click Advanced and ensure the following ports have been forwarded.
    
    ![](https://cdn.cyberranges.com/public/user/62d01ee224b42e0007481d84/d186736e_network1.png)

> |   |   |
> |---|---|
> ||**Watch out for this:** If port forwarding is not configured before starting the VM, the MISP web interface at https://localhost:8443 will be unreachable from the host browser. Check that port 8443 is listed as a forwarded port under the VM's Network > Advanced settings before proceeding. If missed, shut down the VM, correct the forwarding rules, and restart.|

1. Click **Ok** and start the VM.
    
2. When the VM is up and running, you can use the following default credentials to log in.  
    **Username:** _misp_
    
    **Password:** _Password1234_
    
    ![](https://cdn.cyberranges.com/public/user/62d01ee224b42e0007481d84/d7cb9dfe_vbox.png)
    
3. To access MISP's web interface at https://localhost:8443. The default credentials to use are:**Email:** _admin@admin.test_
    
    **Password:** _admin_
    
    ![](https://cdn.cyberranges.com/public/user/62d01ee224b42e0007481d84/b0b88222_browser1.png)
    
    ![](https://cdn.cyberranges.com/public/user/62d01ee224b42e0007481d84/c7ad9918_browser2.png)
    
4. After a successful login, you will be prompted to change your password.
    
    ![](https://cdn.cyberranges.com/public/user/62d01ee224b42e0007481d84/51f1bb62_browser3.png)
    
5. With that done, you should have access to the MISP home dashboard.
    
    ![](https://cdn.cyberranges.com/public/user/62d01ee224b42e0007481d84/25d5db2e_dashboard.png)

> |   |   |
> |---|---|
> ||Reflection Points**:** The MISP virtual appliance includes misp-dashboard and viper alongside the core platform. Why would deploying this image in a production environment require a security review before connecting it to external sharing partners?|

_Each additional component increases attack surface. Viper is a binary analysis framework with its own exposed interface; misp-dashboard is a separate web service. Both must be hardened or disabled if not required. Default credentials and configurations for these components may also need to be changed, and the additional services may require firewall rules to prevent unintended exposure._

The virtual machine approach is suited to testing and isolated review. For production or server-based deployment, the Ubuntu installation path covered in the next section is the appropriate choice.

## Installation on Ubuntu server

MISP can be installed on Ubuntu using an automated shell script. The installer handles dependencies and configuration, and completes without manual intervention. Currently, MISP has installer scripts for:

- Ubuntu 18.04
    
- Ubuntu 20.04
    

Some minimal system requirements required to run MISP include:

|   |   |   |
|---|---|---|
|**Requirement**|**Recommended**|**Notes**|
|CPU cores|2|One core for the User Interface and one for running background jobs|
|Memory|4 GB|Feed caching and large exports can spike usage significantly|
|Disk Space|10-20Gb|Payload samples and artifacts are stored on the filesystem, not the database|

> |   |   |   |
> |---|---|---|
> |||**Key:** Feed caching and large event exports can consume significantly more memory than baseline MISP operation. Size the instance for anticipated feed volume, not just the idle footprint.|

With this in mind, let's proceed to install MISP Core using the provided steps.

> |   |   |
> |---|---|
> ||**Watch out for this:** Do not run any of the following commands with `sudo`. The installer script manages privilege escalation internally. Running the script as root or with sudo will cause the installation to fail or produce a misconfigured instance. The server has no internet access by design — commands that attempt to fetch resources externally will time out.|

- Fetch and add the required environment variables by running:
    

```
eval "$(curl -fsSL https://raw.githubusercontent.com/MISP/MISP/2.4/docs/generic/globalVariables.md | awk '/^# <snippet-begin/,0' | grep -v \`\`\`)"
```

- Download the Installation script as follows:
    

```
wget -O /tmp/INSTALL.sh https://raw.githubusercontent.com/MISP/MISP/2.4/INSTALL/INSTALL.sh
```

- Make the script executable and run it as follows:
    

```
cd /tmp
chmod +x INSTALL.sh
./INSTALL.sh -c
```

> |   |   |
> |---|---|
> ||**Easy to confuse:** The `-c` flag in `./INSTALL.sh -c` triggers the full core installation, not a configuration-only pass. Re-running the installer with the same flag on an existing instance can overwrite configuration files. Use the installer's built-in module flags if you need to reinstall individual components.|

As this is running, you will be prompted to create a user called **_misp._** Select "**y**" and let the installation proceed.

![](https://cdn.cyberranges.com/public/user/62d01ee224b42e0007481d84/e4a79e8e_1.png)

Once installation is completed, you should get a similar output:

![](https://cdn.cyberranges.com/public/user/62d01ee224b42e0007481d84/56cc85e6_2.png)

To access MISP's web interface, go to the servers tab and launch the web interface. Login using the default credentials.

**Username:** _admin@admin.test_

**Password:** _admin_

![](https://cdn.cyberranges.com/public/user/62d01ee224b42e0007481d84/c7ad9918_browser2.png)

> |   |   |   |
> |---|---|---|
> |||**Key:** The default MISP credentials are publicly documented. Any instance reachable from a network before the password is changed is exposed. Complete the password change before configuring feeds, sync filters, or sharing group memberships.|

You will be prompted to change the default password.

![](https://cdn.cyberranges.com/public/user/62d01ee224b42e0007481d84/51f1bb62_browser3.png)

After changing the password successfully, click Home tab, and you will be redirected to the following MISP-dashboard.

![](https://cdn.cyberranges.com/public/user/62d01ee224b42e0007481d84/25d5db2e_dashboard.png)

> |   |   |
> |---|---|
> ||Reflection Points**:** The Ubuntu installer script handles dependency installation, user creation, and initial configuration automatically. What factors would you assess to decide whether the automated installer is appropriate for a production deployment versus a manual installation using individual packages?|

_Key factors include auditability (whether the script's actions can be reviewed and approved by a change management process), customisation requirements (whether the default paths and configurations are acceptable), and reproducibility (whether the same script version can be re-run or pinned). The automated installer is well-suited to consistent test environment builds; production deployments may require tighter control over each component version and configuration parameter._

## **CONCLUSION**

You have learned how to successfully install MISP on Virtual Box and Ubuntu 20.04.

Both deployment paths — virtual machine import for test environments and the automated shell script for Ubuntu Server — result in the same operational outcome: a running MISP instance accessible via web interface and REST API, ready to receive and distribute intelligence.

In the next scenario, we will walk you through the General layout and concepts in MISP, administration, and managing feeds.