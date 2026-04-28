import {SceneManager} from './SceneManager.js';
let videoOpened = false;
const canvas = document.getElementById("canvas");
const sceneManager = new SceneManager(canvas);
let currentFeauterSlide = 0;
let feauterSliderLength = 3;
let currentNFTSlide = 0;
let NFTSliderLength = 2;
let prevScroll = -1;
let isSliding = false;
let currentScroll;
bindEventListeners();
render();
function scrollAnimate(){
    $('body').on('scroll', ()=>{
        if($('#timeline-row1').offset().top <= window.innerHeight*0.7){
            console.log("asd");
            $('#timeline-row1').addClass("animate__animated");
            $('#timeline-row1').addClass("animate__animated animate__fadeInLeft");
        }
        if($('#timeline-row2').offset().top <= window.innerHeight*0.7){
            $('#timeline-row2').addClass("animate__animated");
            $('#timeline-row2').addClass("animate__animated animate__fadeInLeft");
        }
        if($('#timeline-row3').offset().top <= window.innerHeight*0.7){
            $('#timeline-row3').addClass("animate__animated");
            $('#timeline-row3').addClass("animate__animated animate__fadeInLeft");
        }
        if($('#timeline-row4').offset().top <= window.innerHeight*0.7){
            $('#timeline-row4').addClass("animate__animated");
            $('#timeline-row4').addClass("animate__animated animate__fadeInLeft");
        }
    });
}
function bindEventListeners(){
    scrollAnimate();
    setCommingSoonText();
    document.getElementById("video-popup").addEventListener("click", (event)=>{
        closeVideoPopUp();
    },false);
    document.getElementById("play-video-border").addEventListener("click", (event)=>{
        event.preventDefault();
        openVideoPopUp();
    }, false)
    document.body.addEventListener("scroll", (event)=>{
        changeNavColor();
        sceneManager.onScroll(document.body.scrollTop);
        if(Math.abs(document.body.scrollTop - prevScroll) >= 50){
            if(document.body.scrollTop - prevScroll > 0){
                if(document.body.scrollTop+window.innerHeight*0.35 >= document.getElementById("features").offsetTop && document.body.scrollTop <= (document.getElementById("features").offsetTop + document.getElementById("features").offsetHeight)){
                    feauterSliderRightHandler();
                }
                /*if(document.body.scrollTop+window.innerHeight*0.35 >= document.getElementById("nfts").offsetTop && document.body.scrollTop <= (document.getElementById("nfts").offsetTop + document.getElementById("nfts").offsetHeight)){
                    NFTSliderRightHandler();
                }*/
            }else if(document.body.scrollTop - prevScroll < 0){
                /*if(document.body.scrollTop >= document.getElementById("nfts").offsetTop && document.body.scrollTop <= (document.getElementById("nfts").offsetTop + document.getElementById("nfts").offsetHeight)){
                    NFTSliderLeftHandler();
                }*/
                if($("#feauter-slider").offset().top >= 100){
                    feauterSliderLeftHandler();
                }
            }
            prevScroll = document.body.scrollTop;
        }
    }, false)
    /*document.getElementById("feature-slider-arrowLeft").addEventListener("click", ()=>{
        feauterSliderLeftHandler();
    },false);
    document.getElementById("feature-slider-arrowRight").addEventListener("click", ()=>{
        feauterSliderRightHandler();
    },false);
    document.getElementById("feature-slider-arrowLeft").addEventListener("mouseenter", ()=>{
        document.getElementById("feature-slider-arrowLeft").src = "../IMG/Arrows/SliderArrowLefttHover.png";
    },false);
    document.getElementById("feature-slider-arrowLeft").addEventListener("mouseleave", ()=>{
        document.getElementById("feature-slider-arrowLeft").src = "../IMG/Arrows/SliderArrowLeft.png";
    },false);
    document.getElementById("feature-slider-arrowRight").addEventListener("mouseenter", ()=>{
        document.getElementById("feature-slider-arrowRight").src = "../IMG/Arrows/SliderArrowRightHover.png";
    });
    document.getElementById("feature-slider-arrowRight").addEventListener("mouseleave", ()=>{
        document.getElementById("feature-slider-arrowRight").src = "../IMG/Arrows/SliderArrowRight.png";
    });*/
    /*document.getElementById("NFT-slider-arrowLeft").addEventListener("click", ()=>{
        NFTSliderLeftHandler();
    },false);
    document.getElementById("NFT-slider-arrowRight").addEventListener("click", ()=>{
        NFTSliderRightHandler();
    },false);
    document.getElementById("NFT-slider-arrowLeft").addEventListener("mouseenter", ()=>{
        document.getElementById("NFT-slider-arrowLeft").src = "../IMG/Arrows/SliderArrowLefttHover.png";
    },false);
    document.getElementById("NFT-slider-arrowLeft").addEventListener("mouseleave", ()=>{
        document.getElementById("NFT-slider-arrowLeft").src = "../IMG/Arrows/SliderArrowLeft.png";
    },false);
    document.getElementById("NFT-slider-arrowRight").addEventListener("mouseenter", ()=>{
        document.getElementById("NFT-slider-arrowRight").src = "../IMG/Arrows/SliderArrowRightHover.png";
    });
    document.getElementById("NFT-slider-arrowRight").addEventListener("mouseleave", ()=>{
        document.getElementById("NFT-slider-arrowRight").src = "../IMG/Arrows/SliderArrowRight.png";
    });*/
    window.onresize = resizeCanvas;
	resizeCanvas();	
}
function openVideoPopUp(){
    if(!videoOpened){
        let videoPopup = document.getElementById("video-popup");
        videoPopup.style.display = "block";
        videoOpened = true;
    }
}
function closeVideoPopUp(){
    if(videoOpened){
        let videoPopup = document.getElementById("video-popup");
        videoPopup.style.display = "none";
        let src = document.getElementById("gameplay-video").src;
        document.getElementById("gameplay-video").src = src;
        videoOpened = false;
    }
}
function feauterSliderLeftHandler(){
    if(!isSliding){
        let prev = currentFeauterSlide;
        currentFeauterSlide--;
        if(currentFeauterSlide >= 0){
            isSliding = true;
            document.getElementById("feauter-slide-"+prev).className = "feauter-slide right animate__animated animate__fadeOutLeft";
            setTimeout(()=>{
                document.getElementById("feauter-slide-"+prev).style.display = "none"
                document.getElementById("feauter-slide-"+currentFeauterSlide).style.display = "block"
                document.getElementById("feauter-slide-"+currentFeauterSlide).className = "feauter-slide right animate__animated animate__fadeInRight"
                isSliding = false;
            },1000)
        }
        if(currentFeauterSlide < 0){
            currentFeauterSlide = feauterSliderLength-1;
        }
    }    
}
function feauterSliderRightHandler(){
    if(!isSliding){
        let prev = currentFeauterSlide;
        currentFeauterSlide++
        if(currentFeauterSlide < feauterSliderLength){
            isSliding = true;
            document.getElementById("feauter-slide-"+prev).className = "feauter-slide right animate__animated animate__fadeOutRight";
            setTimeout(()=>{
                document.getElementById("feauter-slide-"+prev).style.display = "none"
                document.getElementById("feauter-slide-"+currentFeauterSlide).style.display = "block"
                document.getElementById("feauter-slide-"+currentFeauterSlide).className = "feauter-slide right animate__animated animate__fadeInLeft"
                isSliding = false;
            },1000)
        }
        if(currentFeauterSlide==feauterSliderLength){
            currentFeauterSlide = feauterSliderLength-1;
        }
    }    
}
function NFTSliderLeftHandler(){
    let prev = currentNFTSlide;
    currentNFTSlide--;
    if(currentNFTSlide < 0){
        currentNFTSlide = NFTSliderLength-1;
    }
    document.getElementById("NFT-slide-"+prev).className = "NFT-slide right animate__animated animate__fadeOutLeft";
    setTimeout(()=>{
        document.getElementById("NFT-slide-"+prev).style.display = "none"
        document.getElementById("NFT-slide-"+currentNFTSlide).style.display = "block"
        document.getElementById("NFT-slide-"+currentNFTSlide).className = "NFT-slide right animate__animated animate__fadeInRight"
    },200)
}
function NFTSliderRightHandler(){
    let prev = currentNFTSlide;
    currentNFTSlide = (currentNFTSlide+1)%NFTSliderLength;
    document.getElementById("NFT-slide-"+prev).className = "NFT-slide right animate__animated animate__fadeOutRight";
    setTimeout(()=>{
        document.getElementById("NFT-slide-"+prev).style.display = "none"
        document.getElementById("NFT-slide-"+currentNFTSlide).style.display = "block"
        document.getElementById("NFT-slide-"+currentNFTSlide).className = "NFT-slide right animate__animated animate__fadeInLeft"
    },200)
}
function changeNavColor(){
    if(document.body.scrollTop > 0){
        document.getElementsByTagName("header")[0].style.backgroundColor = "rgba(20, 14, 56, 0.9)";
    }else{
        document.getElementsByTagName("header")[0].style.backgroundColor = "";
    }
}
function setCommingSoonText(){
    let elems = document.getElementsByClassName("launch-btn");
    for(let i = 0; i< elems.length; i++){
        let content = elems[i].innerHTML;
        elems[i].addEventListener("mouseenter", ()=>{
            elems[i].innerHTML = "COMING SOON..."
        });
        elems[i].addEventListener("mouseleave", ()=>{
            elems[i].innerHTML = content;
        });
    }

}
function resizeCanvas(){
    canvas.style.width = '100%';
	canvas.style.height= '100%';
    
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
    sceneManager.onWindowResize();
}
function render(){
    requestAnimationFrame(render);
    sceneManager.update();
}