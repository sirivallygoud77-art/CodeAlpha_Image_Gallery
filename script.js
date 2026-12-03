const images=[
 {src:"https://picsum.photos/600/400?random=1",cat:"nature"},
 {src:"https://picsum.photos/600/400?random=2",cat:"city"},
 {src:"https://picsum.photos/600/400?random=3",cat:"animals"},
 {src:"https://picsum.photos/600/400?random=4",cat:"nature"},
 {src:"https://picsum.photos/600/400?random=5",cat:"city"},
 {src:"https://picsum.photos/600/400?random=6",cat:"animals"},
 {src:"https://picsum.photos/600/400?random=7",cat:"nature"},
 {src:"https://picsum.photos/600/400?random=8",cat:"city"},
];
let filtered=images, currentIndex=0;
function render(list){
 filtered=list;
 document.getElementById("gallery").innerHTML=list.map((img,i)=>`<img src="${img.src}" onclick="openLightbox(${i})">`).join("");
}
function filterImages(cat){ render(cat==="all"?images:images.filter(i=>i.cat===cat)); }
function openLightbox(i){ currentIndex=i; document.getElementById("lightboxImg").src=filtered[i].src; document.getElementById("lightbox").style.display="flex"; }
function closeLightbox(){ document.getElementById("lightbox").style.display="none"; }
function nextImage(){ currentIndex=(currentIndex+1)%filtered.length; openLightbox(currentIndex); }
function prevImage(){ currentIndex=(currentIndex-1+filtered.length)%filtered.length; openLightbox(currentIndex); }
render(images);