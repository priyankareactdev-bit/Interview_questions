// Design a utility which takes URL and a value for attempts which will attempt to make a fetch request. 
//If on failure it tries again with increasing delay for number of times which user has requested

const requestmanager=(url,options={},attempts=3)=>{
    return new Promise((resolve,reject)=>{
        fetch(url,options)
        .then(resolve)
        .catch((error)=>{
            const islastattempt =attempts===1;
            if(islastattempt){
                return reject(error)
            }
            setTimeout(()=>{
                requestmanager(url,options,attempts-1)
                .then(resolve)
                .catch(reject) 
            },3000);
        });
    });
}
requestmanager("https://foo.com")
.then((response)=>{
    console.log("response",response);
})
.catch((err)=>{
    console.log("err",err);
})