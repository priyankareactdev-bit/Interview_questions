// Map data to frontend format. The main element is location key and we need to map all data to it. We will have 5 objects at the end.

const loc = [
  {
    location_key: [32, 22, 11],
    autoassign: 1,
  },
  {
    location_key: [41, 42],
    autoassign: 1,
  },
];

const bulkConfig = [
  {
    dataValues: {
      config_key: 100,
    },
  },
  {
    dataValues: {
      config_key: 200,
    },
  },
];

// [{config_key: 100, location_key: 32, autoassign: 1}, {config_key: 100, location_key: 22, autoassign: 1}]

const result=loc.map((loc1,index)=>{
  return loc1.location_key.map((lockey)=>{
    return{
      location_key:lockey,
      config_key:bulkConfig[index].dataValues.config_key,
      bulkConfig :loc1.autoassign,
    }
  })
}).reduce((arr,acc)=>arr.concat(acc),[]);

console.log(result);
