const asyncFunc=(callback)=>{
  setTimeout(()=>{
    callback(2);
  },3000)
};

const promisifyasyncfun=()=>{
  return new Promise((resolve)=>{
    asyncFunc((data)=>{
      resolve(data);
    })
  })
}
promisifyasyncfun().then((result)=>console.log(result));