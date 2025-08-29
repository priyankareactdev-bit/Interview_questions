// Write an asynchronous function which executes callback after finishing it's asynchronous task
// What problem callbacks solve?

const asyncfn=(callback)=>{
    setTimeout(()=>{
        callback("done");
    },2000);
};

asyncfn((message)=>{
    console.log("message is ",message);
});
