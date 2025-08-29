// Design a deep comparison function
const typeOf=(input)=>{
    const rawobject=Object.prototype.toString.call(input).toLowerCase();
    const typeofregex=/\[object(.*)]/g;
    const type=typeofregex.exec(rawobject)[1];
    return type;

};
const deepcompare=(source,target)=>{
    if(typeOf(source)!==typeOf(target)){
        return false;
    }
    if(typeOf(source)==="array"){
        if(source.length !==target.length){
            return false;
        }
        return source.every((el,index)=>deepcompare(el,target[index]))
    }
    if(typeof(source)==="object"){
        if(Object.keys(source).length !==Object.keys(target).length){
            return false;
        }
        return Object.keys(source).every((key)=>deepcompare(source[key],target[key]));
    }

    if(typeOf(source)==='data'){
        return source.getTime()===target.getTime();
    }
    return source=== target;
};
