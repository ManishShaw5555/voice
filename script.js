a=document.getElementById("btn");
b=document.getElementById("text");

let c=[];

a.addEventListener("click", function() {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        const recognition = new SpeechRecognition();
        recognition.lang = 'en-IN'||'hi-IN';
        recognition.interimResults = false;
        recognition.maxAlternatives = 1;
        recognition.start();
        b.innerText="Listening...";
        console.log('Speech recognition started. Please speak.');
        recognition.onresult = function(event) {
            const transcript = event.results[0][0].transcript;
            b.innerText=transcript;
            console.log('You said: ' + transcript);
            c.push(transcript);
        };
        recognition.onerror = function(event) {
            console.error('Speech recognition error:', event.error);
            b.innerText="Error occurred in recognition: " + event.error + "\nPlease try again.";
            c.push("Error: " + event.error);
        };
});

his=document.getElementById("hisbtn");
e=document.getElementById("lis");

his.addEventListener("click",function(){
    if(c.length == 0){
        e.innerText='No history Found';
    }else{
    e.innerText="History: \n" + c.join("\n");
    console.log("History: " + c);
    }
});
