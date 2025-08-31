const nextEl = document.querySelector(".next");

const prevEl = document.querySelector(".prev")

const imageContainerEl = document.querySelector(".image-container")


for (let index = 0; index < 30; index++) {
    const imgEl = document.createElement("img")
    imgEl.src =`https://picsum.photos/id/${index}/500/300`
    imgEl.alt = `Image ${index + 1}`
    imageContainerEl.appendChild(imgEl)
}

const imgsEl = document.querySelectorAll("img")

let currentImg = 1

let timeout 

nextEl.addEventListener("click", ()=>{
    currentImg++
    clearTimeout(timeout)
    updateImg()
})

prevEl.addEventListener("click", ()=>{
    currentImg --
    clearTimeout(timeout)
    updateImg()
})

function updateImg(){
    if (currentImg > imgsEl.length){
        currentImg = 1
    }
    else if( currentImg < 1){
        currentImg = imgsEl.length
    }
    imageContainerEl.style.transform = `translateX(-${(currentImg - 1) * 500}px)`
    timeout = setTimeout(()=>{
        currentImg++
        updateImg()
    }, 3000)
}

updateImg()