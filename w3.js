const { Worker } = require("bullmq");
const { connection } = require("./redis");

const createWorker=new Worker("self-test",async(job)=>{
    console.log("Processing job:", job.id);
    console.log("details:", job.data);
    await new Promise((resolve) => {
      setTimeout(resolve, 3000);
    });
    console.log("Creating details:", job.data.name);

    return {
      success: true,
      message: "delatils created successfully",
      name: job.data.name,
    };
  },

  {
    connection: {
      ...connection,
      maxRetriesPerRequest: null,
    },
    concurrency: 1,
  }
);
createWorker.on("completed", (job, result) => {
  console.log("Job completed:", job.id);
  console.log("Result:", result);
});

console.log("Worker is waiting for jobs...");