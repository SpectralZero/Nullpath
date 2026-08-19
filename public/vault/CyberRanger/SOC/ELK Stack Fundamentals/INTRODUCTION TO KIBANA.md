## **LAB ACCESS GUIDELINES**

To support completion of this scenario, you are provided with an Ubuntu ELK VM that can be used for practice and an Ubuntu workstation.

Browser based access is provided via the web service for GUI and ssh service for webshell.

|**VM**|**IP**|**Username**|**Password**|
|---|---|---|---|
|ELK SSH|192.168.125.101|silensec|password|
|Workstation|192.168.125.200|Silensec|Password|
|Elastic Super user|192.168.125.101|elastic|9nvY8XMjUO3_UL2adQJ9|

## **WHAT IS KIBANA**

Kibana is a window into the Elastic Stack and the user interface for the Elasticsearch Platform. It allows you to visualize and explore data, as well as manage and monitor the entire Elastic Stack.

## **FEATURES OF KIBANA**

- **Visualization** : Kibana has a lot of ways to visualize data easily. Some of the ones which are commonly used are vertical bar chart, horizontal bar chart, pie chart, line graph, heat map etc.
    
- **Dashboard**: When we have the visualizations ready, all of them can be placed on one board – the Dashboard. Observing different sections together gives you a clear overall idea about what exactly is happening.
    
- **Dev Tools:** You can work with your indexes using dev tools. Beginners can add dummy indexes from dev tools and also add, update, delete the data and use the indexes to create visualization.
    
- **Reports**: All the data in the form of visualization and dashboard can be converted to reports (CSV format), embedded in the code or in the form of URLs to be shared with others.
    
- **Filter and search query** : You can make use of filters and search queries to get the required details for a particular input from a dashboard or visualization tool.
    
- **Plugins**: You can add third party plugins to add some new visualization or also other UI addition in Kibana.
    
- **Coordinate and Region Maps:** A coordinate and region map in Kibana helps to show the visualization on the geographical map giving a realistic view of the data.
    
- **Timelion** : also called as **timeline** is yet another visualization tool which is mainly used for time based data analysis. To work with timeline, we need to use simple expression language which helps us connect to the index and also perform calculations on the data to obtain the results we need. It helps more in comparison of data to the previous cycle in terms of week, month etc.
    
- **Canvas:** is yet another powerful feature in Kibana. Using canvas visualization, you can represent your data in different colour combinations, shapes, texts, multiple pages basically called as workpad.
    

## **INSTALLATION AND CONFIGURATION OF KIBANA**

> ### Note: Elasticsearch is already installed and running.
> 
> ### Note: Kibana is already downloaded for you, you can start with the configuration bit.

To install kibana, simply run the following command:

```
sudo apt-get install kibana
```

Kibana is set to run on **localhost:5601** by default. To allow external access, edit the configuration file /etc/kibana/kibana.yml and replace the value of `server.host` with an interface IP. You can use nano or vim for this, I will use nano by running the following command:

```
sudo nano /etc/kibana/kibana.yml
```

Edit the following fields by first uncommenting them:

server.port: 5601

server.host: "localhost" or "192.168.125.101" you use the IP when you want to allow external access.

This is shown in the figure below:

![](https://cdn.cyberranges.com/public/user/62307abc7733a3000714c478/bfe01ebb_ELKKIBANA1png.png)

Next, generate an enrollment token for Kibana using the command below; (You need to be root for this.)

```
/usr/share/elasticsearch/bin/elasticsearch-create-enrollment-token -s kibana
```

That should generate the enrolment token for you as shown in the figure below:

![](https://cdn.cyberranges.com/public/user/62307abc7733a3000714c478/80f0a5af_enroll.png)

Copy this on a notepad. Enrollment tokens, can be used to enroll new Elasticsearch nodes to an existing cluster or configure Kibana instances to communicate with an existing Elasticsearch cluster that has security features enabled.

The next step is to generate kibana encryption keys.

The keys include:

- `xpack.encryptedSavedObjects.encryptionKey`: Used to encrypt stored objects such as dashboards and visualizations
    
- `xpack.reporting.encryptionKey`: Used to encrypt saved reports
    
- `xpack.security.encryptionKey`: Used to encrypt session information
    

To generate them, use the following command:

```
/usr/share/kibana/bin/kibana-encryption-keys generate
```

This should give you the following output:

![](https://cdn.cyberranges.com/public/user/62307abc7733a3000714c478/14960d6c_keys.png)

Insert these encryption keys into Kibana config file, kibana.yml. You can do so by using the following echo command

> ### Note: Your keys could be different hence replace accordingly.

```
echo -e "xpack.encryptedSavedObjects.encryptionKey: 1cacefad596ad1a4c4360cfbdbba0642
xpack.reporting.encryptionKey: ef16e0082f347971d5deb3cd795ee721
xpack.security.encryptionKey: fb352575bb7f553745186e878783c326
" >> /etc/kibana/kibana.yml
```

## **RUNNING KIBANA**

You need to enable kibana to run on boot by using the following command:

```
systemctl enable --now kibana
```

After that, check the status of kibana by using the following command:

```
systemctl status kibana
```

We can confirm that our kibana is up and running from the image below:

![](https://cdn.cyberranges.com/public/user/62307abc7733a3000714c478/e58b616f_kibana1.png)

If UFW is running, Open Kibana 8.0 port by running the following command:

```
ufw allow 5601/tcp
```

## **ACCESSING KIBANA ON DASHBOARD**

> ### Note: For this you have to be connected on the CYBER RANGES VPN. For that see the rules section.

Check the status of Kibana again;

```
systemctl status kibana
```

You will see and http link as highlighted on the screenshot below;

![](https://cdn.cyberranges.com/public/user/62307abc7733a3000714c478/88e86da1_ELK2.png)

Now copy the link and paste on your favorite browser to load Kibana web page.

Alternatively, you can access it via the web proxy provided on the wazuh server. When prompted for the code, use the code shown in the figure above.

Upon accessing Kibana 8.0 interface, on the welcome page, you will be required to configure Elastic to get started. So just copy the Kibana token generated using the `/usr/share/elasticsearch/bin/elasticsearch-create-enrollment-token -s kibana`, command and paste on the box as shown below and click configure elastic as shown below:

![](https://cdn.cyberranges.com/public/user/62307abc7733a3000714c478/133d4797_Selection_023.jpg)

When requested for username and password, the credentials have been provided for you on the mission for elastic super user. Use them to log in.

This will then load a welcome page and go ahead and choose the **explore on my own** option as shown below:

![](https://cdn.cyberranges.com/public/user/62307abc7733a3000714c478/6adf02f7_els.png)

This should take you to kibana dashboard and your kibana has been successfully installed and configured as shown below:

![](https://cdn.cyberranges.com/public/user/62307abc7733a3000714c478/104b2730_dash.png)

In this tutorial filebeat is installed, hence we are going to use sample data that already exist on Kibana to explain the features of Kibana.

Click **Try sample data** as shown in the screenshot below:

![](https://cdn.cyberranges.com/public/user/62307abc7733a3000714c478/0e735baf_res.png)

After that click on add data as highleted in the figure below. For this you can choose to use any sample data either, **Sample eCommerce, Sample flight data or Smple web logs.**

![](https://cdn.cyberranges.com/public/user/62307abc7733a3000714c478/69014258_res1.png)

After the data has been sucessfully added, click on the three lines on the top left side and click on discover as highlighted below.

![](https://cdn.cyberranges.com/public/user/62307abc7733a3000714c478/763eedd4_res3.png)

This should display the following page for you.

![](https://cdn.cyberranges.com/public/user/62307abc7733a3000714c478/6bc733b2_res4.png)

Now that we have sample data and we can be able to display it let's go ahead and explore the different features of kibana.

## **FEATURES OF KIBANA EXPLAINED**

Now, in this section we are going to be covering the different features of Kibana and how they are used.

### Visualization

Kibana has a lot of ways to visualize data in an easy way. Some of the ones which are commonly used are vertical bar chart, horizontal bar chart, pie chart, line graph, heat map etc.

### Dashboard

When we have the visualizations ready, all of them can be placed on one board – the Dashboard. Observing different sections together gives you a clear overall idea about what exactly is happening.

### Dev Tools

You can work with your indexes using dev tools. Beginners can add dummy indexes from dev tools and also add, update, delete the data and use the indexes to create visualization.

### Reports

All the data in the form of visualization and dashboard can be converted to reports (CSV format), embedded in the code or in the form of URLs to be shared with others.

### Filters and Search query

You can make use of filters and search queries to get the required details for a particular input from a dashboard or visualization tool.

### Plugins

You can add third party plugins to add some new visualization or also other UI addition in Kibana.

### Coordinate and Region Maps

A coordinate and region map in Kibana helps to show the visualization on the geographical map, giving a realistic view of the data.

### Timelion

Timelion, also called as **timeline** is yet another visualization tool which is mainly used for time based data analysis. To work with timeline, we need to use simple expression language which helps us connect to the index and also perform calculations on the data to obtain the results we need. It helps more in comparison of data to the previous cycle in terms of week, month etc.

### Canvas

Canvas is yet another powerful feature in Kibana. Using canvas visualization, you can represent your data in different colour combinations, shapes, texts, multiple pages basically called as workpad.

### Discover

On your left, there are 3 lines that once you click you are able to see the different modules and there you will see discover, but the figures below shows you what to expect when exploring kibana.

Discover enables you to explore your data with Kibana's data discovery functions. You have access to every document in every index that matches the selected index pattern. You can submit search queries, filter the search results, and view document data. You can also see the number of documents that match the search query and get field value statistics. If a time field is configured for the selected index pattern, the distribution of documents over time is displayed in a histogram at the top of the page

![](https://cdn.cyberranges.com/public/user/62307abc7733a3000714c478/7fd85eff_dis.png)

### Filters

This section will show you the different available fields that you can use to filter your data. For instance, you can choose to visualize the agent name and for that you will use the **agent.name** field.

There are a variety of fields you can use when you want to filter, as shown in the figure below.

![](https://cdn.cyberranges.com/public/user/62307abc7733a3000714c478/201cc6a3_filters.PNG)

### Adjust Time

For you to adjust time on kibana you click on the calendar icon as shown below. This helps you adjust your search to the last 24 hours, last 30 days and so on as shown below.

![](https://cdn.cyberranges.com/public/user/62307abc7733a3000714c478/184b3568_Time.PNG)

You can also choose to customize your time filter, to do so, you can use the absolute tab to key in your custom day and time for which you want your search as shown below.

Here you key in the start and the end time as well for better results.

![](https://cdn.cyberranges.com/public/user/62307abc7733a3000714c478/076ee016_cust.png)

### Analytics

Since we already explained Discover above, let us focus on dashboard and visualization.

![](https://cdn.cyberranges.com/public/user/62307abc7733a3000714c478/3dd9a13d_Components.PNG)

## **CREATING A VISUALIZATION**

To create a visualization, go to **Visualize Library** under **Analytics** and click on it. After that, click on create visualization on the top right corner

![](https://cdn.cyberranges.com/public/user/62307abc7733a3000714c478/f5c916a8_vis.png)

After that, you are taken to a page where you can choose the type of visualization you want to create,

There are various ways in which you can create a visualization, as shown in the figure below.

![](https://cdn.cyberranges.com/public/user/62307abc7733a3000714c478/6d10704b_typ.png)

**Lens:** Create a visualization with a drag and drop editor.

**Maps**: Used to create and style maps with multiple layers and indices

**TSVB**: Perform advanced analysis of your time series data

**Custom visualization** : Uses vega to create new types of visualization. Vega is a “visualization grammar, a declarative language for creating, saving, and sharing interactive visualization designs.”

**Agregation based**: Uses visualize library to create charts based on aggregations

For this scenario, we will explore two types of visualization, these include the **Lens** type and the **Aggregation Based** type.

## **CREATING A VISUALIZATION USING LENS**

Lets start by exploring lens.

Start by clicking on lens from the menu. After clicking on lens you are taken to a page where you can create a visualization according to your liking.

You can customize it to capture a certain index, time range, you can also set queries and filters from the search bar etc as shown in the figure below

On the left, we can see the different fields that are available for our available indices for example kibana_sample_data_logs as shown below.. To visualize them, just drag and drop a field to the space indicated as "**Drop some fields here to start**"

![](https://cdn.cyberranges.com/public/user/62307abc7733a3000714c478/cd80e1f3_res5.png)

There are several types of visualizations that we can use when using the lens type of visualization by clicking the drop down as shown in the figure below

![](https://cdn.cyberranges.com/public/user/62307abc7733a3000714c478/c36eabe5_res6.png)

These include: **Tabular, Bar, Goal and single value, Line and area, Line and area** and **Goal and single value**

You can also configure the visualization to your liking based on the **rows**,**column** and **metrics** from the right side panel as shown in the figure below.

![](https://cdn.cyberranges.com/public/user/62307abc7733a3000714c478/57b8db84_Screenshotfrom2022-04-2613-48-22.png)

After You are done customizing your visualization, click on save button which is on top right. This should save your visualization.

You can also download the CSV file of that visualization as shown in the figure below.

![](https://cdn.cyberranges.com/public/user/62307abc7733a3000714c478/aeb0d185_sav.png)

## **CREATING A VISUALIZATION USING AGGREGATION BASED**

Aggregation-based visualizations are the core Kibana panels, and are not optimized for a specific use case.

With aggregation-based visualizations, you can:

- Split charts up to three aggregation levels, which is more than **Lens** and **TSVB**
    
- Create visualization with non-time series data
    
- Use a saved search as an input
    
- Sort data tables and use the summary row and percentage column features
    

Types of aggregation based visualization

Kibana supports the following types of aggregation-based visualizations.

![](https://cdn.cyberranges.com/public/user/62307abc7733a3000714c478/0e1c3543_Agg.PNG)

|   |   |
|---|---|
|**Area**<br><br>Displays data points, connected by a line, where the area between the line and axes are shaded. Use area charts to compare two or more categories over time, and display the magnitude of trends.||
|**Data table**<br><br>Displays your aggregation results in a tabular format. Use data tables to display server configuration details, track counts, min, or max values for a specific field, and monitor the status of key services.||
|**Gauge**<br><br>Displays your data along a scale that changes color according to where your data falls on the expected scale. Use the gauge to show how metric values relate to reference threshold values, or determine how a specified field is performing versus how it is expected to perform.||
|**Goal**<br><br>Displays how your metric progresses toward a fixed goal. Use the goal to display an easy to read visual of the status of your goal progression.||
|**Heat map**<br><br>Displays graphical representations of data where the individual values are represented by colors. Use heat maps when your data set includes categorical data. For example, use a heat map to see the flights of origin countries compared to destination countries using the sample flight data.||
|**Horizontal Bar**<br><br>Displays bars side-by-side where each bar represents a category. Use bar charts to compare data across a large number of categories, display data that includes categories with negative values, and easily identify the categories that represent the highest and lowest values. Kibana also supports vertical bar charts.||
|**Line**<br><br>Displays data points that are connected by a line. Use line charts to visualize a sequence of values, discover trends over time, and forecast future values.||
|**Metric**<br><br>Displays a single numeric value for an aggregation. Use the metric visualization when you have a numeric value that is powerful enough to tell a story about your data.||
|**Pie**<br><br>Displays slices that represent a data category, where the slice size is proportional to the quantity it represents. Use pie charts to show comparisons between multiple categories, illustrate the dominance of one category over others, and show percentage or proportional data.||
|**Tag cloud**<br><br>Graphical representations of how frequently a word appears in the source text. Use tag clouds to easily produce a summary of large documents and create visual art for a specific topic.||

Like we say earlier for aggregation based visualization you can use a saved search as your input, we will save a search and use it as our input.

> A saved search is a convenient way to reuse a search that you’ve created in Discover. Saved searches are good for adding search results to a dashboard, and can also serve as a foundation for building visualizations.
> 
> A saved search stores the query text, filters, and current view of Discover, including the columns selected in the Document Explorer, the sort order, and the data view.

To do so, move to discover choose the Index of your choice for example **kibana_sample_data_logs** and populate the table with the field filters you would like to visualize.

Then click on save at the right corner of the discover page and give your search a name.

![](https://cdn.cyberranges.com/public/user/62307abc7733a3000714c478/591b132e_res8.png)

In this case it is called **Search1**

![](https://cdn.cyberranges.com/public/user/62307abc7733a3000714c478/c553c9b5_ssearch.PNG)

After having your saved search ready, navigate to dashboard, this is where we are going to be creating our dashboard from with the saved search above.

## **CREATING A DASHBOARD**

Click on **create dashboard** and here you are given the option to create a vizualization or add from library.

We are going to choose the add from library method.

Before then we are also required to choose the visualization type and for this we will go with **data table** from the aggregated based visualization type as shown below:

![](https://cdn.cyberranges.com/public/user/62307abc7733a3000714c478/39b0d323_typp.PNG)

After which we will be required to choose our saved search from library and here we will go with our saved search above **Search1**

![](https://cdn.cyberranges.com/public/user/62307abc7733a3000714c478/791e462f_pie.PNG)

After that, your visualization is created and presented on the dashboard as shown below.

Remember you can edit the columns you would like to show under **buckets** click **add** then choose split rows or split table. I will go with split rows then choose terms. After that, choose the **filters** you'd like to appear and click update.

Follow the steps below on how to add filters:

Click **Add** on **Buckets**

Under **Aggregation** Select any option, for this tutorial, Select "**Term**"

Under **Field** Select the field type of your preferrence e.g **timestamp**, **geolocation** or **src.ip** as shown below.

**Order by,** leave the default i.e **Metric: Count**

Then Click **Update** as shown below;

![](https://cdn.cyberranges.com/public/user/62307abc7733a3000714c478/12d568a7_res9.png)

Once done updating, Click **Save and Return** button to save the Visualization.

You should have something similar as shown in the figure below.

![](https://cdn.cyberranges.com/public/user/62307abc7733a3000714c478/ec452d88_vis.PNG)

Then click **Save** on the top right-corner to save your **Dashboard**.

### Management

Under management we have the following sections as shown in the figure below:

![](https://cdn.cyberranges.com/public/user/62307abc7733a3000714c478/2ec9ca0c_mbgt.png)

For the **Machine Learning Jobs** feature you need the pro version for you to be able to use it.

Under **Kibana** we have the **search session** feature,

This feature is used when sometimes you might need to search through large amounts of data, no matter how long the search takes. Consider a threat hunting scenario, where you need to search through years of data. You can save a long-running search, so Kibana processes your request in the background, and you can continue your work.

Save your search session from **Discover** or **Dashboard**, and when your session is complete, view and manage it in **Stack Management**.

The figure below shows where you can save your search session from when on discover.

![](https://cdn.cyberranges.com/public/user/62307abc7733a3000714c478/7c8e3df9_sav1.png)

A search session once saved from the discover or the dashboard, it is automatically listed on Stack management > Management > kibana > Search Session as shown below.

We can also see that the status is in progress, once complete the status changes to complete and you can now view the results of your search by clicking on the name.

![](https://cdn.cyberranges.com/public/user/62307abc7733a3000714c478/122bc4bc_ss.png)

## **CONCLUSION**

We were able to understand what kibana is, install and configure kibana, the various features of kibana and how to get started with kibana in this scenario.