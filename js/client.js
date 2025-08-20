const socket = io('http://192.168.29.97:8000'); 

const form = document.getElementById('send-container');
const messageInput = document.getElementById('messageInp');
const messageContainer = document.querySelector(".container");
var audio = new Audio('assets/ting.mp3');

let userName = "";
let canSend = false;

const append = (message, position) => {
  const messageElement = document.createElement("div");
  messageElement.innerText = message;
  messageElement.classList.add("message", position);
  messageContainer.append(messageElement);
  if (position == 'left'){
    audio.play();
  }
};


userName = prompt("Enter your name to join").trim();
if (userName) {
  socket.emit('new-user-joined', userName);
}


socket.on('name-registered', (name) => {
  console.log(`Welcome, ${name}`);
  canSend = true;
});

form.addEventListener('submit', (e) => {
  e.preventDefault();
  if (!canSend) return alert("Please wait... joining chat.");

  const message = messageInput.value.trim();
  if (message === "") return;

  append(`You: ${message}`, 'right');
  socket.emit('send', message);
  messageInput.value = '';
});

socket.on('user-joined', name => {
  append(`${name} joined the chat`, 'right');
});

socket.on('receive', data => {
  append(`${data.name}: ${data.message}`, 'left');
});

socket.on('user-left', name => {
  append(`${name} left the chat`, 'right');
});
