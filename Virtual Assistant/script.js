let btn=document.querySelector("#btn")
let content=document.querySelector("#content")

function speak(text){
let text_speak=new SpeechSynthesisUtterance(text)
text_speak.rate=1
text_speak.pitch=1
text_speak.volume=1 
text_speak.lang="en-GB"
window.speechSynthesis.speak(text_speak)
}

 function wishMe(){
    let day=new Date()
    let hours=day.getHours()
    if(hours>=0 && hours12){
        speak("good morning Sir")
    }
    else if(hores>=12 &&hours <4){
        speak("good afternoon Sir")
    }else{
        speak("good evening Sir")
    }
}
 // window.addEventListener('load',()=>{
 //    wishMe()
 // })
let speechRecognition= window.speechRecognition || window.webkitSpeechRecognition
let Recognition =new speechRecognition()
Recognition.onresult=(Event)=>{
    let currentIndex=Event.resultIndex
    let transcript=Event.results[currentIndex][0].transcript
    content.innerText=transcript
    takeCommand(transcript.toLowerCase())
}

btn.addEventListener("click",()=>{
    Recognition.start()
})
function takeCommand(message){
    if(message.includes("hello")||message.includes("hey")){
        speak("hello sir,what can i help you")
    }
    else if(message.includes("how are you")){
        speak("im good, what about you")
    }
    else if(message.includes("who are you")){
        speak("i am virtual assistant ,created by vishal Sir")
    }
    else if(message.includes("open youtube")){
        speak("opening youtube...")
        window.open("https://www.youtube.com/")
    }
    else if(message.includes("open google")){
        speak("opening google...")
        window.open("https://google.com/")
    }
    else if(message.includes("open facebook")){
        speak("opening facebook...")
        window.open("https://facebook.com/")
    }
    else if(message.includes("open instagram")){
        speak("opening instagram...")
        window.open("https://instagram.com/")
    }
    else if(message.includes("open calculator")){
        speak("opening calculator...")
        window.open("https://www.calculator.net/")
    }
    else if(message.includes("open whatsapp")){
        speak("opening whatsapp...")
        window.open("whatsapp://")
    }
    else if(message.includes("open telegram")){
        speak("opening telegram...")
        window.open("https://telegram.org/")
    }
    else if(message.includes("open hotstar")){
        speak("opening hotstar...")
        window.open("https://www.hotstar.com/")
    }
    else if(message.includes("open setting")){
        speak("opening setting...")
        window.open("setting://")
    }
}


