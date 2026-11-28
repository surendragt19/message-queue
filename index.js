
import "dotenv/config";
import { Queue, Worker } from "bullmq";

const connection = {
  host: process.env.REDIS_HOST,
  port: Number(process.env.REDIS_PORT),
  username: process.env.REDIS_USERNAME,
  password: process.env.REDIS_PASSWORD,
  tls: {},
};

// Create a queue
const myQueue = new Queue("my-first-queue", {
  connection,
});

// Create a worker
const worker = new Worker(
  "my-first-queue",
  async (job) => {
    console.log("Processing job:", job.name);
    console.log("Job data:", job.data);

    // Simulate some work
    await new Promise((resolve) => setTimeout(resolve, 2000));

    return { message: "Job completed successfully!" };
  },
  { connection }
);

// Listen for completed jobs
worker.on("completed", (job, result) => {
  console.log("Completed:", job.id, result);
});

worker.on("failed", (job, err) => {
  console.log("Failed:", job?.id, err.message);
});

async function main() {
  const job = await myQueue.add("welcome-email", {
    email: "john@example.com",
    subject: "Welcome to our application",
  });

  console.log("Job added:", job.id);
}

main().catch(console.error);
