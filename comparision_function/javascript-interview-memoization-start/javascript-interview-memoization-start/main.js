// Design a memoization function which adds 10 to provided value and take it from cache if it was already calculated.
//
const memorizeadd=()=>{
    let cache={};
    return (value)=>{
        if(value in cache){
            console.log("fetching from cache");
            return cache[value];
        }
        else{
            console.log("calculating results");
            const result=value+10;
            cache[value]=result;
            return result;
        }
    };
};

const newadd=memorizeadd();
console.log(newadd(9));
console.log(newadd(9));
console.log(newadd(10));