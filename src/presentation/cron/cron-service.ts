import { CronJob } from "cron";

type CrontTime = string | Date;
type OnTick = () => void;

//Patron adaptador
export class CronService {
  
    public static createJob(cronTime: CrontTime, onTick: OnTick): CronJob {
        console.log('Cron service started..');

        const job = new CronJob(cronTime, onTick);

        job.start();

        return job;
    }
}