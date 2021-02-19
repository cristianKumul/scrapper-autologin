require('chromedriver');
const chrome = require('selenium-webdriver/chrome');
const fs = require('fs');
const { Builder, By, Key, until, ChromeOptions } = require('selenium-webdriver');
const credentials = require('./users.json');

var options = new chrome.Options();
options.addArguments("--window-size=1024,768");
options.addArguments("--disable-gpu");
options.addArguments("--disable-extensions");
options.addArguments("--proxy-server='direct://'");
options.addArguments("--proxy-bypass-list=*");
options.addArguments("--start-maximized");
options.addArguments("--headless");
options.addArguments("--disable-dev-shm-usage");
options.addArguments("--no-sandbox");
options.addArguments("--ignore-certificate-errors");
//chromeOptions.setChromeBinaryPath("/var/task/bin/chromedriver");

exports.handler = async (event) => {
  let driver = await new Builder().forBrowser('chrome')
    .setChromeOptions(options)
    .build();


  console.table(event);
  const credential = credentials[event.user];
  console.info(credential);

  try {

    let registerType = event.initial ? 'inicioClase' : 'finClase';

    await driver.get('https://unicaribe.mx/checador-online/');

    let buttonLogin = driver.findElement(By.xpath('//*[@id="wrapper"]/section/div/div/div/div/div/p[2]/a'));

    await driver.wait(until.elementIsEnabled(buttonLogin, 15000));


    await driver.findElement(By.xpath('//*[@id="wrapper"]/section/div/div/div/div/div/p[2]/a')).click();

    await driver.sleep(2000);

    await driver.findElement(By.id('Email')).sendKeys(credential.email, Key.RETURN);

    await driver.sleep(1000);

    await driver.findElement(By.id('password')).sendKeys(credential.password, Key.RETURN);

    await driver.sleep(3000);


    driver.takeScreenshot().then(
      function (image, err) {
        require('fs').writeFile('out1.png', image, 'base64', function (err) {
          console.log(err);
        });
      }
    );

    await driver.sleep(2000);


    var submitAppoveBtn = await driver.findElement(By.id('submit_approve_access')).then(function () {
      return true;//it was found
    }, function (err) {
      return false;
    });
    console.log("BOTON ", submitAppoveBtn);
    if (!submitAppoveBtn) {
      await driver.findElement(By.name('email')).sendKeys(credential.alternativeEmail, Key.RETURN);
      await driver.sleep(500);

      driver.takeScreenshot().then(
        function (image, err) {
          require('fs').writeFile('out2.png', image, 'base64', function (err) {
            console.log(err);
          });
        }
      );
      await (await driver.findElement(By.id('submit'))).click();

      driver.takeScreenshot().then(
        function (image, err) {
          require('fs').writeFile('out3.png', image, 'base64', function (err) {
            console.log(err);
          });
        }
      );
    } else {
      await (await driver.findElement(By.id('submit_approve_access'))).click();
    }



    await driver.sleep(4000);

    await driver.findElement(By.name('num_empleado')).sendKeys(event.user);

    await driver.findElement(By.name('cve_asignatura')).sendKeys(event.target);

    await driver.findElement(By.name('cve_seccion')).sendKeys(event.section);

    await driver.findElement(By.id(registerType)).click();

    await driver.sleep(600);

    await (await driver.findElement(By.id('btnSave'))).click();

    await driver.sleep(2000);
    driver.takeScreenshot().then(
      function (image, err) {
        var dateString = new Date().toISOString().substring(0, 10);
        require('fs').writeFile(`${dateString}-${event.user}-${event.target}-${event.section}-${event.initial ? 'checkin' : 'checkout'}.png`, image, 'base64', function (err) {
          console.log(err);
        });
      }
    );

    await driver.sleep(2000);



  } finally {
    await driver.quit();
  }

  return event;
};


