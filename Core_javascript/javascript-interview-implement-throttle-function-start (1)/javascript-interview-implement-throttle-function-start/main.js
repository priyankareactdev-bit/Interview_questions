// Create throttle function
const throttle=(func,timeout=300)=>{
    let iswaiting=false;
return (...args)=>{
if(!iswaiting){
    func.apply(this,args);
    iswaiting=true;
    setTimeout(()=>{
        iswaiting =false;
 },timeout);
}

};
};

const saveinput=(name)=>{
    console.log('save input',name);
}

const processchange=throttle(saveinput,2000);

processchange('foo');

setTimeout(()=>{
    processchange("foo");
},1000);
setTimeout(()=>{
    processchange("foo");
},1200);
setTimeout(()=>{
    processchange("foo");
},2400);

