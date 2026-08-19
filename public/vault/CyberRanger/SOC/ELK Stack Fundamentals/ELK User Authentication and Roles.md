Securing data within the Elastic Stack is fundamental to maintaining the integrity and confidentiality of logging infrastructure. This scenario covers the configuration of user authentication and Role-Based Access Control (RBAC) within Elasticsearch and Kibana. You will progress from setting up built-in administrative accounts to defining granular privileges for specific indices. Upon completion, you will possess the practical skills necessary to enforce least-privilege access policies and audit user activity within an ELK environment.

# **INTRODUCTION**

## **USER AUTHENTICATION**

Authentication identifies an individual. To gain access to restricted resources, a user must prove their identity via passwords, credentials, or authentication tokens. In the context of ELK, this ensures that every read or write operation on the cluster is attributable to a specific identity, a requirement for compliance and auditability.

The Elastic Stack authenticates users by identifying the source of requests hitting the cluster and verifying their identity claims against the security realm.

## **LAB ACCESS GUIDELINES**

|   |   |   |   |
|---|---|---|---|
|**VM**|**IP**|**Username**|**Password**|
|ubuntu|192.168.125.100|silensec|password|
|Workstation001|192.168.125.200|silensec|password|
|ELK Superuser|http://192.168.125.100:5601/login?next=%2F|elastic|D5CnKWgIdqwIRlO9n79l|

## **Built-in users**

The Elastic Stack security features provide built-in user credentials to bootstrap the trust relationship between stack components (Kibana, Logstash, Beats). These users have a fixed set of privileges and cannot be authenticated until their passwords have been set.

The built-in superuser purpose is to create users that have minimum privileges or roles for their activities. The available built-in users are detailed below:

|   |   |
|---|---|
|**User**|**Description**|
|`elastic`|A built-in superuser. Can manage security and create roles with unlimited privileges.|
|`kibana_system`|The user Kibana uses to connect and communicate with Elasticsearch.|
|`logstash_system`|The user Logstash uses when storing monitoring information in Elasticsearch.|
|`beats_system`|The user the Beats use when storing monitoring information in Elasticsearch.|
|`apm_system`|The user the APM server uses when storing monitoring information in Elasticsearch.|
|`remote_monitoring_user`|The user Metricbeat uses when collecting and storing monitoring information. It has the `remote_monitoring_agent` and `remote_monitoring_collector` built-in roles.|

> |   |   |
> |---|---|
> ||**Easy to Confuse: Service vs. Human Accounts**|
> 
> While the `kibana_system` user is vital for the stack, it is **not** a user you can log in with on the browser. It is a service account used by the Kibana server to talk to Elasticsearch. Always use the `elastic` superuser or a custom user to log in to the dashboard.

### How the built-in users works

These built-in users are stored in a special `.security` index, which is managed by Elasticsearch. If a built-in user is disabled or its password changes, the change is automatically reflected on each node in the cluster. If your `.security` index is deleted or restored from a snapshot, however, any changes you have applied are lost.

> |   |   |
> |---|---|
> ||**Key Point: Index Persistence**|
> 
> The `.security` index is the "brain" of your access control. If this index is deleted, all user accounts, roles, and password mappings are lost. In a production environment, this index must be prioritized in snapshot and backup policies.

#### **Setting built-in user passwords**

You must set the passwords for all built-in users to prevent unauthorized access to the cluster's root controls. The `elasticsearch-setup-passwords` tool is the standard method for initial credential generation.

To enforce security boundaries, the underlying X-Pack security feature must first be enabled. Go to the Elasticsearch configuration file `elasticsearch.yml` and change `xpack.security.enabled` to `true`, as shown below.

![](https://cdn.cyberranges.com/public/user/6245432f7733a3000716e3bf/c150fa0b_xpack.png)

With security enabled, navigate to `/usr/share/elasticsearch/bin`. In this directory, we will automatically generate passwords for the built-in users.

> |   |   |
> |---|---|
> ||**Reflection Point:** Why is it necessary to use a "bootstrap" password mechanism (the setup tool) rather than just logging in and changing passwords immediately?|

_Model Answer: When security is first enabled, no user accounts exist yet in the_ `.security` _index. The cluster is effectively in a "locked" state. The bootstrap tool uses a temporary internal mechanism to initialize the security index and create the first set of credentials, allowing subsequent access._

Run the following command to auto-generate passwords:

```
./elasticsearch-setup-passwords auto
```

Upon execution, the system will output a list of generated passwords. Copy these credentials to a secure notepad. You must now update the Kibana configuration file `kibana.yml` to use these new credentials.

> |   |   |
> |---|---|
> ||**Watch out for this: Configuration Sync**|
> 
> As soon as you run the password setup tool, the Elasticsearch cluster demands authentication. Your running Kibana instance, however, is still trying to connect with no credentials (or old ones). It will fail to connect until you update `kibana.yml` and restart the Kibana service.

Update the `elasticsearch.username` field with the username, and the `elasticsearch.password` field with the generated password.

Having established credentials, the Kibana interface requires updated authentication parameters to communicate with the secured Elasticsearch cluster. Refresh your Kibana webpage; you should now be prompted to log in. Use the `elastic` superuser credentials generated in the previous step.

#### **Alternative: Interactive Password Generation**

You can also generate passwords interactively. This method allows you to set specific custom passwords for various Elastic built-in users rather than using random strings.

To generate the passwords interactively, run the command below:

```
/usr/share/elasticsearch/bin/elasticsearch-setup-passwords interactive
```

You will be prompted to manually enter and confirm the passwords for all system users (elastic, apm_system, kibana, kibana_system, etc.).

**NOTE:** In a production environment, Interactive mode is often preferred as it allows administrators to adhere to specific corporate password complexity policies.

## **CREATING NEW USERS AND ASSIGNING THEM ROLES**

With administrative access established, we must now implement the principle of least privilege. This involves creating custom roles with limited scope and assigning them to specific users, ensuring they can only access data relevant to their function.

To do this, log in to ELK as the superuser (Username: `elastic`, Password: `D5CnKWgIdqwIRlO9n79l`). In the left navigation column, locate the **Stack Management** module. Under the Security tab, you will find the configuration options for **Users** and **Roles**.

![](https://cdn.cyberranges.com/public/user/6245432f7733a3000716e3bf/364f3bdc_Stackmngt.PNG)![](https://cdn.cyberranges.com/public/user/6245432f7733a3000716e3bf/5102cfd8_SecurityKibana.PNG)

### **Defining Roles**

Roles define the privileges a user has. To create a role:

1. Navigate to the **Roles** module and click **Create new role**.
    
2. Assign a name to the role.
    
3. Select the specific index this role is permitted to access (e.g., `filebeat-*`).
    
4. Assign **read** privileges to ensure the user can view data but not modify the cluster configuration.
    

![](https://cdn.cyberranges.com/public/user/6245432f7733a3000716e3bf/4213c9b4_createrole.PNG)![](https://cdn.cyberranges.com/public/user/6245432f7733a3000716e3bf/73256b8f_Indexprivilleges.PNG)

### **Assigning Users**

Once the role is defined, it must be mapped to a user identity. Move to the **Users** module and click **Create new user**.

Fill in the user details (username, password, full name, email) and assign them the role created in the previous step.

![](https://cdn.cyberranges.com/public/user/6245432f7733a3000716e3bf/ab6a8c45_Createuser.PNG)

To verify the configuration, log out of the superuser account and log in as the newly created user.

You should observe that the dashboard is restricted; the user can only view the index assigned during the role creation.

> |   |   |
> |---|---|
> ||**Reflection Point:** When defining the role for `filebeat-*`, why is it critical to assign "read" privileges rather than "write" or "all" to an analyst user?|

_Model Answer: "Read" privileges allow the user to visualize and analyze the logs without the ability to tamper with them. Granting "write" or "all" would violate the integrity of the logging system, as the user could potentially delete or falsify evidence contained within the logs._

![](https://cdn.cyberranges.com/public/user/6245432f7733a3000716e3bf/95a8133d_Filebeat.PNG)

## **CONCLUSION**

By completing this scenario, you have successfully hardened the Elastic Stack by enabling authentication, securing built-in service accounts, and implementing Role-Based Access Control (RBAC). You can now enforce granular access policies, ensuring that users interact only with authorized indices.