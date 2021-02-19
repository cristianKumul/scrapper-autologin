var CronJob = require('cron').CronJob;

const handler = require('./index.js');
const jobs = require('./jobs.json');

//create and start all jobs
for (let i = 0; i < jobs.length; i++) {
  var job = jobs[i];
  console.log(`${jobs[i].target}-${jobs[i].section}`);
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
          console.log("processed: ",message);
        }, null, true, 'America/Cancun');
        cronjob.start();
     
   
      console.info(`${schedule.checkin ? 'checkin':'checkout'} ${cronjob.nextDate()}`);

  }
}
