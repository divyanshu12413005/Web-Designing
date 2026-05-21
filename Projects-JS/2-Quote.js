const quotes=["The only limit to our realization of tomorrow is our doubts of today. - Franklin D. Roosevelt",
               "The future belongs to those who believe in the beauty of their dreams. - Eleanor Roosevelt",
               "Do not watch the clock. Do what it does. Keep going. - Sam Levenson",
               "Keep your face always toward the sunshine—and shadows will fall behind you. - Walt Whitman",
               "The best way to predict the future is to create it. - Peter Drucker","Every path is the right path if you walk it with courage.",
               "Believe you can and you're halfway there. - Theodore Roosevelt",
               "Act as if what you do makes a difference. It does. - William James",
               "Success is not final, failure is not fatal: It is the courage to continue that counts. - Winston Churchill",
               "What lies behind us and what lies before us are tiny matters compared to what lies within us. - Ralph Waldo Emerson",
               "In the middle of every difficulty lies opportunity. - Albert Einstein",
               "The only way to do great work is to love what you do. - Steve Jobs",
               "You are never too old to set another goal or to dream a new dream. - C.S. Lewis",
               "It does not matter how slowly you go as long as you do not stop. - Confucius",
               "Hardships often prepare ordinary people for an extraordinary destiny. - C.S. Lewis",
               "Believe in yourself and all that you are. Know that there is something inside you that is greater than any obstacle. - Christian D. Larson",
               "The future belongs to those who prepare for it today. - Malcolm X",
               "Don't watch the clock; do what it does. Keep going. - Sam Levenson",
               "The only person you are destined to become is the person you decide to be. - Ralph Waldo Emerson",
               "Start where you are. Use what you have. Do what you can. - Arthur Ashe"];




 const button=document.querySelector('button'); 
 const quote=document.querySelector('h1');
 
 button.addEventListener('click',()=>{
    const randomIndex=Math.floor(Math.random()*quotes.length);
    quote.textContent=quotes[randomIndex];
   
 });