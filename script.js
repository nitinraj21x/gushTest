document.addEventListener('DOMContentLoaded', () => {
    //---------slider-------------
    const sliderTrack = document.querySelector('.sliderTracker');
    const slide = document.querySelectorAll('.sliderDescSlides');

    let index = 1;
    const slideWidth = slide[0].clientWidth;

    const fClone = slide[0].cloneNode(true);
    const lClone = slide[slide.length - 1].cloneNode(true);

    sliderTrack. appendChild(fClone);
    sliderTrack.prepend(lClone);

    sliderTrack.style.transform = `translateX(-${(slideWidth * index)+24}px)`;

    document.querySelector('.next').onclick = () => {
        console.log("clicked");
        index++;
        sliderTrack.style.transition = '0.5s';
        sliderTrack.style.transform = `translateX(-${(slideWidth * index)+32}px)`;
    }

    document.querySelector('.prev').onclick = () => {
        index--;
        sliderTrack.style.transition = '0.5s';
        sliderTrack.style.transform = `translateX(-${(slideWidth * index)+32}px)`;
    }

    sliderTrack.addEventListener('transitionend', () => {
        if (index === slide.length - 1) {
            sliderTrack.style.transition = 'none';
            index = 1;
            sliderTrack.style.transform = `translateX(-${(slideWidth * index)+24}px)`;
        }
        if (index === 0) {
            sliderTrack.style.transition = 'none';
            index = slide.length - 2;
            sliderTrack.style.transform = `translateX(-${(slideWidth * index)+24}px)`;
        }
    })


    //---------------Testimonials------------------

    const tHolder = document.querySelector('.testimonialHolder');
    let slides = document.querySelectorAll('.testimonialCard');

    let indexT = 1;
    const sliderTimer = 3000;

    const f1Slide = slides[0].cloneNode(true);
    const l1Slide = slides[slides.length - 1].cloneNode(true);

    tHolder.appendChild(f1Slide);
    tHolder.prepend(l1Slide);


    const slideWidth1 = slides[0].clientWidth;

    tHolder.style.transform = `translateX(-${slideWidth1 * indexT}px)`;

    function moveSlide(){
        indexT++;
        tHolder.style.transition = '0.5s ease-in-out';
        tHolder.style.transform = `translateX(-${slideWidth1 * indexT}px)`;
    }

    let autoSlide = setInterval(moveSlide, sliderTimer);

    tHolder.addEventListener('transitionend', () => {
        if(indexT === slides.length + 1){
            tHolder.style.transition = 'none';
            indexT = 1;
            tHolder.style.transform = `translateX(-${slideWidth1 * indexT}px)`;
        }
        if(index === 0){
            tHolder.style.transition = 'none';
            indexT = slides.length - 2;
            tHolder.style.transform = `translateX(-${slideWidth1 * indexT}px)`;
        }

    })

    //----------------------faq accordian---------------
    document.querySelectorAll('.faqSection li').forEach(element => {
        element.addEventListener('click', () => {
            element.classList.toggle('active');
            document.querySelectorAll('.faqSection li').forEach(i => {
                if(i !== element)
                    i.classList.remove('active');
            });
                
        });
    });

    //------------------------Manufacturing--------------------------

    const imgTrack = document.querySelector('.manuRight');
    const slideImg = document.querySelectorAll('.manuRight img');

    let indexImg = 1;
    const slideImgWidth = slideImg[0].clientWidth;

    const fiClone = slideImg[0].cloneNode(true);
    const liClone = slideImg[slideImg.length - 1].cloneNode(true);

    imgTrack. appendChild(fiClone);
    imgTrack.prepend(liClone);


    imgTrack.style.transform = `translateX(-${(slideImgWidth * indexImg)}px)`;

    document.querySelector('.rightArrowManu').onclick = () => {
        indexImg++;
        imgTrack.style.transition = '0.5s';
        imgTrack.style.transform = `translateX(-${(slideImgWidth * indexImg)+32}px)`;
    }

    document.querySelector('.leftArrowManu').onclick = () => {
        indexImg--;
        imgTrack.style.transition = '0.5s';
        imgTrack.style.transform = `translateX(-${(slideImgWidth * indexImg)+32}px)`;
    }

    imgTrack.addEventListener('transitionend', () => {
        if (indexImg === slideImg.length - 1) {
            imgTrack.style.transition = 'none';
            indexImg = 1;
            imgTrack.style.transform = `translateX(-${(slideImgWidth * indexImg)+24}px)`;
        }
        if (indexImg === 0) {
            imgTrack.style.transition = 'none';
            indexImg = slideImg.length - 2;
            imgTrack.style.transform = `translateX(-${(slideImgWidth * indexImg)+24}px)`;
        }
    })


    //---------------------technical pop up-------------------

    const specsButton = document.querySelector('.downloadSpecs');
    const specsPopup = document.querySelector('.overlay');
    const closeSpecs = document.querySelector('.formSpecsPop');
    console.log(specsButton,specsPopup,closeSpecs);
    specsButton.addEventListener('click', () => {
        specsPopup.classList.remove('hidden');
    });
    specsPopup.addEventListener('click', (e) => {
        if(!closeSpecs.contains(e.target)){
            specsPopup.classList.add('hidden')
        }

    });


    //-------------------quote pop up-----------------------

    const quoteButton = document.querySelector('.quoteButton');
    const quotePopup = document.querySelector('.overlay2');
    const closeQuote = document.querySelector('.formDescPop');

    quoteButton.addEventListener('click', () => {
        quotePopup.classList.remove('hidden');
    });
    quotePopup.addEventListener('click', (e) => {
        if(!closeQuote.contains(e.target)){
            quotePopup.classList.add('hidden')
        }

    });
});