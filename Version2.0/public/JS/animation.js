const html = document.documentElement;
const canvas1 = document.getElementById("hero-lightpass");
const context = canvas1.getContext("2d");

const frameCount = 542;
const currentFrame = index => (
  `../IMG/animation/${index.toString().padStart(4, '0')}_optimized.png`
)

const preloadImages = () => {
  for (let i = 1; i < frameCount; i++) {
    const img = new Image();
    img.src = currentFrame(i);
  }
};

const img = new Image()
img.src = currentFrame(1);
canvas1.width=window.innerWidth;
canvas1.height=window.innerHeight;
img.onload=function(){
  if (window.innerWidth > 768) {
        context.drawImage(img, 0, 0);
    } else {
        context.drawImage(img, 0, 0, img.width, img.height, 0, 0, canvas1.width * 1.0, canvas1.height * 0.38);
    }
}

const updateImage = index => {
  img.src = currentFrame(index);
  if (window.innerWidth > 768) {
        context.drawImage(img, 0, 0);
    } else {
        context.drawImage(img, 0, 0, img.width, img.height, 0, 0, canvas1.width * 1.0, canvas1.height * 0.38);
    }
}

document.body.addEventListener('scroll', () => {  
  const scrollTop = document.body.scrollTop;
  const maxScrollTop = document.body.scrollHeight - window.innerHeight;
  const scrollFraction = scrollTop / maxScrollTop;
  const frameIndex = Math.min(
    frameCount - 1,
    Math.ceil(scrollFraction * frameCount)
  );
  //context.clearRect(0, 0, canvas1.width, canvas1.height);
  requestAnimationFrame(() => updateImage(frameIndex + 1))
});

preloadImages()