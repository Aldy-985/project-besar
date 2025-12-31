const chatMessages=document.getElementById("chatMessages");
const userInput=document.getElementById("userInput");
const clearBtn=document.getElementById("clearBtn");
const API_URL="http://localhost:5678/webhook/asisten-hiraldy";

function timeNow(){return new Date().toLocaleTimeString();}

function addMessage(text,sender){
  const div=document.createElement("div");
  div.className=`message ${sender}`;
  div.innerHTML=`${text}<span class="time">${timeNow()}</span>`;
  chatMessages.appendChild(div);
  chatMessages.scrollTop=chatMessages.scrollHeight;
}

async function sendMessage(){
  const text=userInput.value.trim();
  if(!text)return;
  addMessage(text,"user");
  userInput.value="";
  const typing=document.createElement("div");
  typing.className="message ai";
  typing.innerText="Asisten Hiraldy sedang mengetik...";
  chatMessages.appendChild(typing);

  try{
    const res=await fetch(API_URL,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({question:text})});
    const data=await res.json();
    chatMessages.removeChild(typing);
    addMessage(data.answer,"ai");
  }catch{
    chatMessages.removeChild(typing);
    addMessage("Gagal terhubung ke server","ai");
  }
}

userInput.addEventListener("keydown",e=>{if(e.key==="Enter")sendMessage();});
clearBtn.onclick=()=>{chatMessages.innerHTML="";};
