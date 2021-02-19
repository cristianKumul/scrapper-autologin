var CronJob = require('cron').CronJob;



const handler = require('./index.js');
const jobs = require('./jobs.json');


for (let i = 0; i < jobs.length; i++) {
  var job = jobs[i];
  console.log(job.schedule.length);
  for (let j = 0; j < job.schedule.length; j++) {
      let schedule = jobs[i].schedule[j];
      let message = {
          target: jobs[i].target,
          section: jobs[i].section,
          user: jobs[i].user,
          initial: schedule.checkin
      }
      let cronjob = new CronJob(schedule.cron, async () => {
          await handler.handler(message);
          console.log("Message ",message);
        }, null, true, 'America/Cancun');
        cronjob.start();
      console.log(`${message.target}-${message.section}-${message.initial} : ${cronjob.nextDates()}`);

  }
}

//console.log(crons)

