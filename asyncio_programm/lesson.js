function getData(callback) {
  setTimeout(() => {
    callback({ name: 'Alex' }); 
  }, 1000);
}


function start(callback) {
  callback(() => {
    callback({ names: 'Jack', 'Jason': 'Jeff'});
    return callback;
  }, 3000);
}

getData((data) => {
  console.log(data);
});



const sleep = (ms) => new Promise(r => setTimeout(r, ms));


async function letsgo(callback, data) {
  
  console.log(`Starting search for: ${data}...`);


  for (let i = 0; i <= 5; i++) {
    for (let j = 0; j <= 5; j++) {
      
      
      await sleep(100); 
      
      const currentVal = i + j;
      console.log(`Checking ${i} + ${j} = ${currentVal}`);

  
     if (currentVal === data) {
        return `Found match! ${data} exists in callback logic.`; 
      }
    }
  }
  return "Not found.";
}




const myTarget = 6;
const myCallback = () => console.log("Callback triggered!");


letsgo(myCallback, myTarget).then((result) => {
  console.log("DONE:", result);
});




