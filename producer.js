
const { Queue } = require("bullmq");
const { connection } = require("./redis");

// Create a queue
const userQueue = new Queue("user-registration", { 
  connection,
});

async function addJob() {
  try {
    const job = await userQueue.add(
      "create-user",  //job name
      { //job data
        name: "surendra",
        email: "surendra    @gmail.com",
        age: 25,
      },
      {
        attempts: 3,  //retry 3 times

        backoff: {  //delay between retry
          type: "exponential",  
          delay: 1000,
        },

        removeOnComplete: true,  //Remove successfully completed jobs from Redis.
        removeOnFail: false, //leep failed jobs so you can inspect them.
      }
    );

    console.log("Job added successfully!");
    console.log("Job ID:", job.id);
    console.log("Job Data:", job.data);

  } catch (error) {
    console.error("Producer error:", error);
  } finally {
    await userQueue.close();
  }
}

addJob();
