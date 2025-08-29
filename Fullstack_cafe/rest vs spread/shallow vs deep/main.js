//shallow copying with spread operator
const originalarray=[1,2,[3,4]];
const shalowcopyarray=[...originalarray];

shalowcopyarray[0]=99;
shalowcopyarray[2][0]=990;
console.log(originalarray);
console.log(shalowcopyarray);

let newarray=[1,2,[3,4],5,6];

let notimpact=JSON.parse(JSON.stringify(newarray));
notimpact[0]=99;
notimpact[2][0]=89;

console.log(notimpact);
console.log(newarray);