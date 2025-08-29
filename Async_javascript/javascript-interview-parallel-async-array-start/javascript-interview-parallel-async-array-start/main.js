// Execute the given list of asynchronous functions in parallel and return the results as an array to the callback

const asyncFunc1 = (callback) => {
  setTimeout(() => {
    callback(1);
  }, 3000);
};

const asyncFunc2 = (callback) => {
  setTimeout(() => {
    callback(2);
  }, 2000);
};

const asyncFunc3 = (callback) => {
  setTimeout(() => {
    callback(3);
  }, 1000);
};


const asyncParallel=(asyncFunctions,callaback)=>{
  const resultArr=new Array(asyncFunctions.length);
  let resultCounter=0;
  asyncFunctions.forEach((asyncFunc,index)=>{
    asyncFunc((value)=>{
      resultArr[index]=value;
      resultCounter++;
      if(resultCounter >=asyncFunctions.length){
        callaback(resultArr)
      }
    });
  });

};

asyncParallel([asyncFunc1, asyncFunc2, asyncFunc3], (result) => {
  console.log(result); // 1, 2, 3 (prints results of each asynchronous function in order)
});
