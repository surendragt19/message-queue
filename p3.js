const { Queue, Job } = require("bullmq")
const {connection} = require("./redis")

const createQuee=new Queue("self-test",{connection})

async function test() {
   try {
     const now = new Date();
    const res=await createQuee.add("create-self",{
        name:"test",
        time : now.toLocaleTimeString(),
    },
    {
        attempts:1,
        removeOnComplete:true,
        removeOnFail:false
    })
    console.log("Self Job Started");
    console.log("Job Id",res.id);
    console.log("Job data",res.data)
   } catch (error) {
    console.log("error",error)
   }
}
test()