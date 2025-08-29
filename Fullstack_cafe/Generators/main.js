function* generatedfun(){
    yield 1;
    yield 2;
    yield 3;
}

const generator=generatedfun();
console.log(generator.next().value);
console.log(generator.next().value);
console.log(generator.next().value);
console.log(generator.next().value);