setInterval(() => {
    const result=document.getElementById("result");
const currentTime=Date.now();
const examTime=new Date(2026,4,16).getTime(); // Month is 0-indexed
let  diffTime=examTime-currentTime;

//milliseconds to days
const days=Math.floor(diffTime/(1000*60*60*24));
diffTime%=1000*60*60*24;

//milliseconds to hours
const hours=Math.floor(diffTime/(1000*60*60));
diffTime%=1000*60*60;

//milliseconds to minutes
const minutes=Math.floor(diffTime/(1000*60));
diffTime%=1000*60;
//milliseconds to seconds
const seconds=Math.floor(diffTime/1000);

result.textContent=`${days}: Days ${hours}: Hours ${minutes}: Minutes ${seconds}: Seconds`;
}, 1000);






