const { Worker } = require("bullmq");
const { connection } = require("./redis");

const worker = new Worker(
  "friend",
  async (job) => {
    console.log("Processing:", job.data.name);

    await new Promise((resolve) => setTimeout(resolve, 2000));

    console.log("Friend added:", job.data.name);

    return "Friend added successfully";
  },
  {
    connection: {
      ...connection,
      maxRetriesPerRequest: null,
    },
  }
);

worker.on("completed", (job, result) => {
  console.log("Completed:", job.id, result);
});

worker.on("failed", (job, err) => {
  console.log("Failed:", err.message);
});

console.log("Worker is waiting for jobs...");