let images = document.querySelectorAll('.gallery-item');
let lightbox = document.getElementById('lightbox');
let lightboxImg = document.getElementById('lightbox-img');
let currentIndex = 0;

function openLightbox(src){
lightbox.style.display = 'flex';
lightboxImg.src = src;

images.forEach((img,i)=>{
if(img.src.includes(src)){
currentIndex = i;
}
});
}

function closeLightbox(){
lightbox.style.display = 'none';
}

function nextImage(){
currentIndex++;
if(currentIndex >= images.length) currentIndex = 0;
lightboxImg.src = images[currentIndex].src;
}

function prevImage(){
currentIndex--;
if(currentIndex < 0) currentIndex = images.length - 1;
lightboxImg.src = images[currentIndex].src;
}

function filterImages(category){
images.forEach(img=>{
if(category === 'all'){
img.style.display = 'block';
}
else if(img.classList.contains(category)){
img.style.display = 'block';
}
else{
img.style.display = 'none';
}
});
}
