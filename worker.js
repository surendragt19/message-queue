
const { Worker } = require("bullmq");
const { connection } = require("./redis");

// Create a worker
const worker = new Worker(
  "user-registration",  //Queue name.

  async (job) => {
    console.log("Processing job:", job.id);

    console.log("User details:", job.data);

    // Simulate some background work
    await new Promise((resolve) => {
      setTimeout(resolve, 3000);
    });

    // Actual business logic
    console.log("Creating user:", job.data.name);

    // Return value becomes the job result
    return {
      success: true,
      message: "User created successfully",
      email: job.data.email,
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

// Job completed
worker.on("completed", (job, result) => {
  console.log("Job completed:", job.id);
  console.log("Result:", result);
});

// Job failed
worker.on("failed", (job, error) => {
  console.log("Job failed:", job?.id);
  console.log("Error:", error.message);
});

// Worker errors
worker.on("error", (error) => {
  console.error("Worker error:", error);
});

console.log("Worker is waiting for jobs...");
