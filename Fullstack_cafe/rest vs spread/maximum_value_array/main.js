function findmax(...numbers){
    if(numbers.length===0){
      return undefined;
    }
    let max=numbers[0];
    for(let i=1;i<numbers.length;i++){
        if(numbers[i]>max){
            max=numbers[i];
        }
    }
    return max;
}

const result=findmax(5,2,9,1,5,6);
console.log(result);