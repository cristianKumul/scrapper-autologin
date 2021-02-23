# scrapper-autologin

Scrapper created with Selenium for Nodejs, uses the page https://unicaribe.mx/checador-online/ to check-in/checkout


## Instalation

> 

Install the dependencies packages with npm or yarn, as you wish.

``` sh
npm install 
```

or 

``` sh
npm install 
```

We need the following dependencies
- chromedriver ^88.0.0
- cron ^1.8.2
- selenium-webdriver ^4.0.0-alpha.8


## Project Structure
>
The project just has a flat folder with the following js files:

### index.js
  Has all the functionality working with selenium and chromedriver as a headless browser.

### cron.js
  Create all the cronjobs using the file jobs.json and execute the main functionality.
  
> We need to create jobs.json and users.json files to handle the check-in dynamically
### users.json

> **IMPORTANT!!**  In this version, we need the password and email for each user as plain text because we type directly to the page form.

We need to create the users.json file its a json file used as hashmap the keys must be the employee ID:

```json
{
    "employee_id": {
        "email": "email@ucaribe.edu.mx",
        "password": "magicpassword",
        "alternativeEmail":"alternativeemail@gmail.com"
}
```
> **alternativeEmail** is used because sometime Google's OAuth needs double confirmation if you have configured the alternative email so we just type the alternative email as confirmation.

### jobs.json
  In the folder exists an template file called jobs-example with the structure:
  
  ```json
  [
    {
        "target": "COURSE_ID", 
        "section": "COURSE_SECTION_ID",
        "user": "EMPLOYEE_ID",
        "schedule": [
            {
                "checkin": true, 
                "cron": "56 12 * * 5"
            }
        ]
    }
]
  ```
  you need to create the jobs.json file with the same structure. There is a list of Courses.
  
  * **target** : Course's Id
  * **section**: Section's Id
  * **user**: User Id referenced in users.json
  * **schedule**: list of course's schedule, we need as many schedules as differents hours you check in/checkout the same course
    - **check-in**: boolean indicates if check in or not
    - **cron** : cron expression for the checkin/checkout you can use the page  [Crontab online](https://crontab.guru/#0_14_*_2-7_2,4)

## Run the cron
>
When you have the config files the last step is to run the **cron.js** file.

We recommend use [PM2](https://pm2.keymetrics.io/) to handle the project as a background process.

```sh
pm2 start cron.js
```

The process will run as background and when a job completes we take a screenshot of the confirmation page.
