// Design a shallow comparison function
//its a shallow comparision.
// case1 :

// const a=[1,2,3];
// const b=[1,2,3];
// // console.log(a===b);


//Its a deep comparision
//Case 1 

// console.log(JSON.stringify(a)===JSON.stringify(b));


const typeOf=(input)=>{
    const rawobject=Object.prototype.toString.call(input).toLowerCase();
    const typeofregex=/\[object(.*)]/g;
    const type=typeofregex.exec(rawobject)[1];
    return type;

};
const shallowcompare=(source,target)=>{
    if(typeOf(source)!==typeOf(target)){
        return false;
    }
    if(typeOf(source)==="array"){
        if(source.length !==target.length){
            return false;
        }
        return source.every((el,index)=>el===target[index])
    }
    if(typeof(source)==="object"){
        if(Object.keys(source).length !==Object.keys(target).length){
            return false;
        }
        return Object.keys(source).every((key)=>source[key]===target[key]);
    }

    if(typeOf(source)==='data'){
        return source.getTime()===target.getTime();
    }
    return source=== target;
};
