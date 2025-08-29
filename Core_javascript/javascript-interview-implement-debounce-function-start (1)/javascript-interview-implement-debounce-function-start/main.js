// Create debounce function
const debounce=(func,timeout=300)=>{
    let timer;
return (...args)=>{
    console.log("inner fn",args);
    clearTimeout(timer);
    
   timer= setTimeout(()=>{
        func.apply(this,args);
    },timeout);
    
};
};

const saveinput=(name)=>{
    console.log('save input',name);
}

const processchange=debounce(saveinput,2000);

processchange('foo');
processchange('foo');
processchange('foo');
processchange('foo');