const body=document.querySelector('body');
body.addEventListener('click',(e)=>{
    const circleElement=document.createElement('div');
    circleElement.classList.add('circle');
    circleElement.textContent='Hi';
    const color=['#ff4757','#1e90ff','#2ed573','#ffa502','#ff6b81','#70a1ff','#5352ed','#3742fa'];
    circleElement.style.backgroundColor=color[Math.floor(Math.random()*color.length)];
    circleElement.style.left=`${e.clientX-25}px`;
    circleElement.style.top=`${e.clientY-25}px`;
    body.appendChild(circleElement);

    setTimeout(()=>{
        circleElement.remove();
    },5000);

});