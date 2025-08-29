// Write a function which can convert the time input given in 12 hours format to 24 hours format

// convertTo24HrsFormat("12:10AM");    // 00:10
// convertTo24HrsFormat("5:00AM");     // 05:00
// convertTo24HrsFormat("12:33PM");    // 12:33
// convertTo24HrsFormat("01:59PM");    // 13:59
// convertTo24HrsFormat("11:8PM");     // 23:08
// convertTo24HrsFormat("10:02PM");    // 22:02

const convertTo24HrsFormat=(timetext)=>{
    const timetextlower=timetext.toLowerCase();
    let[hour,minutes]=timetextlower.split(':');

    if(timetextlower.endsWith("am")){
        hour=hour==="12"?"0":hour;
    }
    else if(timetextlower.endsWith("pm")) {
        hour=hour==="12"?hour:String(+hour+12);
    
    }

    return hour.padStart(2,0)+":"+minutes.slice(0,-2).padStart(2,0);
}


console.log(convertTo24HrsFormat("12:10AM"));    // 00:10
console.log(convertTo24HrsFormat("5:00AM"));     // 05:00
console.log(convertTo24HrsFormat("12:33PM"));    // 12:33
console.log(convertTo24HrsFormat("01:59PM"));    // 13:59
console.log(convertTo24HrsFormat("11:8PM"));     // 23:08
console.log(convertTo24HrsFormat("10:02PM"));    // 22:02