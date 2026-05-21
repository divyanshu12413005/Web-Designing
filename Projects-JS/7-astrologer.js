const zodiacSigns = [
    "Capricorn","Aquarius","Pisces","Aries","Taurus","Gemini","Cancer","Leo","Virgo","Libra","Scorpio","Sagittarius"
];

//based on dates,size 31
const complimentrs=["you have a gtreat sense of humor!",
    "you are incredibly kind!",
    "you have a brilliant mind!",
    "you are a fantastic friend!",
    "you have an amazing creativity!",
    "you are a natural leader!",
    "you have a heart of gold!",
    "you are incredibly brave!",
    "you have a contagious enthusiasm!",
    "you are a great listener!",
    "you have an inspiring work ethic!",
    "you are wonderfully empathetic!",
    "you have a fantastic imagination!",
    "you are incredibly patient!",
    "you have a great sense of adventure!",
    "you are remarkably thoughtful!",
    "you have an amazing ability to connect with others!",
    "you are incredibly resourceful!",
    "you have a great eye for detail!",
    "you are wonderfully optimistic!",
    "you have an incredible talent for problem-solving!",
    "you are remarkably dependable!",
    "you have a fantastic sense of style!",
    "you are incredibly generous!",
    "you have an amazing ability to stay calm under pressure!",
    "you are wonderfully charismatic!",
    "you have a great sense of timing!",
    "you are incredibly insightful!",
    "you have an amazing ability to inspire others!",
    "you are remarkably courageous!",
    "you have a fantastic sense of balance!",
    "you are incredibly adaptable!"];

    //size 20
    const victimCardsCompliments=[
        "you have a heart of gold!",
        "you are incredibly brave!",
        "you have a contagious enthusiasm!",
        "you are a great listener!",
        "you have an inspiring work ethic!",
        "you are wonderfully empathetic!",
        "you have a fantastic imagination!",
        "you are incredibly patient!",
        "you have a great sense of adventure!",
        "you are remarkably thoughtful!",
        "you have an amazing ability to connect with others!",
        "you are incredibly resourceful!",
        "you have a great eye for detail!",
        "you are wonderfully optimistic!",
        "you have an incredible talent for problem-solving!",
        "you are remarkably dependable!",
        "you have a fantastic sense of style!",
        "you are incredibly generous!",
        "you have an amazing ability to stay calm under pressure!",
        "you are wonderfully charismatic!"
    ];

    //size 30
    const recommendation=[
        "Take a walk in nature to clear your mind.",
        "Try a new hobby or activity to spark creativity.",
        "Spend time with loved ones to strengthen your bonds.",
        "Practice mindfulness or meditation to reduce stress.",
        "Read a book that inspires you.",
        "Set achievable goals for the week ahead.",
        "Declutter your living space for a fresh start.",
        "Cook a new recipe to explore different cuisines.",
        "Listen to your favorite music to boost your mood.",
        "Write in a journal to reflect on your thoughts and feelings.",
        "Volunteer for a cause you care about.",
        "Take a break from technology to reconnect with yourself.",
        "Explore a new place in your city.",
        "Practice gratitude by listing things you're thankful for.",
        "Engage in physical exercise to boost your energy.",
        "Try a digital detox for a day.",
        "Connect with an old friend you haven't spoken to in a while.",
        "Attend a workshop or class to learn something new.",
        "Spend time outdoors to soak up some sunshine.",
        "Create a vision board for your future goals.",
        "Practice deep breathing exercises to relax.",
        "Watch a documentary to expand your knowledge.",
        "Take up a creative project like painting or crafting.",
        "Explore different cultures through food or music.",
        "Set aside time for self-care activities.",
        "Join a local club or group to meet new people.",
        "Plan a weekend getaway to recharge.",
    ];

//size 20

const prediction=[
    "You will find success in unexpected places.",
    "A new opportunity will present itself soon.",
    "You will make a meaningful connection with someone new.",
    "Your hard work will soon pay off.",
    "You will discover a hidden talent.",
    "A positive change is on the horizon.",
    "You will overcome a challenge with grace.",
    "Your creativity will lead to exciting ventures.",
    "You will find joy in the little things.",
    "A surprise is waiting for you around the corner.",
    "You will gain valuable insights from a recent experience.",
    "Your optimism will attract good fortune.",
    "You will embark on a journey that will change your perspective.",
    "A long-held dream will come closer to reality.",
    "You will inspire others with your actions.",
    "Your resilience will be tested, but you will emerge stronger.",
    "You will find balance in your personal and professional life.",
    "A new friendship will blossom in the near future.",
    "You will achieve a significant milestone soon.",
    "Your intuition will guide you to make the right decisions."
];

const form=document.getElementById('astroForm');

form.addEventListener('submit',(e)=>{
    e.preventDefault();
    const name=document.getElementById('name').value;
    const surname=document.getElementById('surname').value;
    const day=parseInt(document.getElementById('day').value);
    const month=parseInt(document.getElementById('month').value);
    const year=parseInt(document.getElementById('year').value);

   const text = `
Hello ${name} ${surname}!<br><br>
<b>Your Zodiac Sign:</b> ${zodiacSigns[month - 1]}<br><br>
<b>Compliment:</b> ${complimentrs[day - 1]}<br><br>
<b>Victim Card:</b> ${victimCardsCompliments[day % 20]}<br><br>
<b>Recommendation:</b> ${recommendation[(day * month) % 30]}<br><br>
<b>Prediction:</b> ${prediction[(name.length * surname.length) % 20]}
`;
    document.getElementById('result').innerHTML=text;

    form.reset();
})