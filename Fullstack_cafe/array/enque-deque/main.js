function queueusingTwostacks(){
    const stack1=[];
    const stack2=[];

    const enque=(item)=>stack1.push(item);
    const deque=()=>{
        if(!stack2.length){
            while(stack1.length) stack2.push(stack1.pop());
        }
    
    return stack2.pop();
    };


const isEmpty=()=>!stack1.length&&!stack2.length;
const size=()=>stack1.length+stack2.length;

return {enque,deque,isEmpty,size}
}

const queue=queueusingTwostacks();
queue.enque(1);
queue.enque(2);
queue.enque(3);

console.log(queue.deque());
console.log(queue.deque());
console.log(queue.deque());
console.log(queue.deque());