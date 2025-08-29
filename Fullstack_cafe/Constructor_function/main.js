function Counter(){
    let count=0;//private variable;

    this.increment=function(){
        count++;
    }
    this.decrement=function(){
        count--;
    }
    this.getcount=function(){
        return count;
    };
}

const counter =new Counter();
counter.increment();
console.log(counter.getcount());// Accessing private data via privileged methods