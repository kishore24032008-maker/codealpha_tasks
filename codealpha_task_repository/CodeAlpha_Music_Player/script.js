const audio = document.getElementById("audio");
const title = document.getElementById("title");
const artist = document.getElementById("artist");
const progress = document.getElementById("progress");
const volume = document.getElementById("volume");
const playlistUI = document.getElementById("playlist");

let songs = [
{ title:"Song 1", artist:"Artist A", src:"songs/song1.mp3" },
{ title:"Song 2", artist:"Artist B", src:"songs/song2.mp3" },
{ title:"Song 3", artist:"Artist C", src:"songs/song3.mp3" }
];

let currentSong = 0;
let isPlaying = false;

function loadSong(index){
audio.src = songs[index].src;
title.textContent = songs[index].title;
artist.textContent = songs[index].artist;
}

function playPause(){
if(isPlaying){
audio.pause();
isPlaying=false;
}else{
audio.play();
isPlaying=true;
}
}

function nextSong(){
currentSong++;
if(currentSong >= songs.length){ currentSong = 0; }
loadSong(currentSong);
audio.play();
isPlaying=true;
}

function prevSong(){
currentSong--;
if(currentSong < 0){ currentSong = songs.length - 1; }
loadSong(currentSong);
audio.play();
isPlaying=true;
}

audio.addEventListener("timeupdate",()=>{
progress.value = (audio.currentTime / audio.duration) * 100 || 0;
});

progress.addEventListener("input",()=>{
audio.currentTime = (progress.value / 100) * audio.duration;
});

volume.addEventListener("input",()=>{
audio.volume = volume.value;
});

audio.addEventListener("ended",nextSong);

function loadPlaylist(){
songs.forEach((song,index)=>{
let li=document.createElement("li");
li.textContent=song.title + " - " + song.artist;

li.onclick=()=>{
currentSong=index;
loadSong(currentSong);
audio.play();
};

playlistUI.appendChild(li);
});
}

loadSong(currentSong);
loadPlaylist();
volume.value=0.5;
audio.volume=0.5;