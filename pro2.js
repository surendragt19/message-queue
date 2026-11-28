const { Queue } = require("bullmq");
const { connection } = require("./redis");

const frends=new Queue("friend",{connection})
async function addFriend(){
    const createJobs=await frends.add("add-friend",{
        name:"sk",
        age:"25",
        role:"developer"
    },
    {
        attempts: 2,
        removeOnComplete: true,
        removeOnFail: false,
        
    }
)
    console.log("Friend Job added successfully!");
    console.log("Job ID:", createJobs.id);
    console.log("Job Data:", createJobs.data);

}
addFriend()