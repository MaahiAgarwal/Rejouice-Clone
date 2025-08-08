function locoScroll(){
    gsap.registerPlugin(ScrollTrigger);

    // Using Locomotive Scroll from Locomotive https://github.com/locomotivemtl/locomotive-scroll

    const locoScroll = new LocomotiveScroll({
    el: document.querySelector("#main"),
    smooth: true
    });
    // each time Locomotive Scroll updates, tell ScrollTrigger to update too (sync positioning)
    locoScroll.on("scroll", ScrollTrigger.update);

    // tell ScrollTrigger to use these proxy methods for the ".smooth-scroll" element since Locomotive Scroll is hijacking things
    ScrollTrigger.scrollerProxy("#main", {
    scrollTop(value) {
        return arguments.length ? locoScroll.scrollTo(value, 0, 0) : locoScroll.scroll.instance.scroll.y;
    }, // we don't have to define a scrollLeft because we're only scrolling vertically.
    getBoundingClientRect() {
        return {top: 0, left: 0, width: window.innerWidth, height: window.innerHeight};
    },
    // LocomotiveScroll handles things completely differently on mobile devices - it doesn't even transform the container at all! So to get the correct behavior and avoid jitters, we should pin things with position: fixed on mobile. We sense it by checking to see if there's a transform applied to the container (the LocomotiveScroll-controlled element).
    pinType: document.querySelector("#main").style.transform ? "transform" : "fixed"
});


// each time the window updates, we should refresh ScrollTrigger and then update LocomotiveScroll. 
ScrollTrigger.addEventListener("refresh", () => locoScroll.update());

// after everything is set up, refresh() ScrollTrigger and update LocomotiveScroll because padding may have been added for pinning, etc.
ScrollTrigger.refresh();

}

locoScroll()

function cursorEffect(){
    const page1Content = document.querySelector('#page1-content')
    const cursor = document.querySelector('#cursor')

    page1Content.addEventListener('mousemove', function(event){
        // cursor.style.left = event.x+"px"
        // cursor.style.top = event.y+"px"

        gsap.to(cursor, {
            x: event.x,
            y: event.y
        })
    })

    page1Content.addEventListener('mouseenter', function(){
        gsap.to(cursor, {
            scale: 1,
            opacity: 1
        })
    })

    page1Content.addEventListener('mouseleave', function(){
        gsap.to(cursor, {
            scale: 0,
            opacity: 0
        })
    })
}

// function page2Animation(){

//     gsap.registerPlugin(ScrollTrigger)
//     let t1 = gsap.timeline();

//     t1.from('#page2-top .elem',{
//         scrollTrigger: {
//             trigger: '#page2-top',
//             toggleActions: 'restart none none none',
//             scrub: 1
//         },
//         y: 200,
//         duration: 3,
//     })

//     t1.from('#page2 .text-wrapper .elem',{
//         scrollTrigger: {
//             trigger: '.text-wrapper',
//             // toggleActions: 'restart none none none',
//             start: "top bottom",
//             end: "bottom top",
//             scrub: 1
//         },
//         // y: 200,
//         // duration: 3,
//         opacity: 1,
//         y: 100,
//         stagger: 0.1,
//         ease: 'power4.out'
//     })

    
// }

function page2Anim(){

    gsap.registerPlugin(ScrollTrigger)

    gsap.from('#page2-top .elem',{
                scrollTrigger: {
                    trigger: '#page2-top',
                    scroller: '#main',
                    start: 'top 80%',
                    end: 'top 35%',
                    scrub: 2
                },
                y: 80,
                duration: 2,
                stagger: 0.2
    })

    gsap.from('#page2 .text-wrapper .elem h1',{
        scrollTrigger: {
            trigger: '#page2',
            scroller: '#main',
            start: 'top 85%',
            end: 'top 25%',
            scrub: 2
        },
        y: 80,
        opacity:0,
        stagger: 0.2,
        ease: 'sine.out'
    })
}

function cursorEffect2(pageId, contentId) {
    const page = document.querySelector(pageId);
    const pageContent = document.querySelector(contentId);
    const cursor = page.querySelector(".cursor");
  
    pageContent.addEventListener("mousemove", (dets) => {
      gsap.to(cursor, {
        x: dets.x,
        y: dets.y,
      });
    });
  
    pageContent.addEventListener("mouseenter", (dets) => {
      gsap.to(cursor, {
        scale: 1,
        opacity: 1,
      });
    });
  
    pageContent.addEventListener("mouseleave", (dets) => {
      gsap.to(cursor, {
        scale: 0,
        opacity: 0,
      });
    });
  }

function svgAnimation() {
    const trigger = document.getElementById("page5-video");
  
    const mainSvg = document.getElementById("mainSvg");
    const circleSvg = document.getElementById("circleSvg");
  
    gsap.to(circleSvg, {
      rotation: 250,
      transformOrigin: "50% 50%",
      duration: 2,
      ease: "circ.out",
      scrollTrigger: {
        trigger,
        scroller: "#main",
        start: "top 10%",
        end: "top 100%",
        scrub: 10,
      },
    });
}

function swiper(){
    var swiper = new Swiper(".mySwiper", {
        slidesPerView: 1,
        spaceBetween: 30,
        loop: true,
        autoplay: {
            delay: 2500,
            disableOnInteraction: true
        }
      });
}


let tl = gsap.timeline()
tl.from('#loader h3', {
    x:40,
    opacity: 0,
    duration: 1,
    stagger: 0.1
})

tl.to('#loader h3', {
    opacity: 0,
    x: -10,
    duration: 1,
    stagger: 0.1
})

tl.to('#loader',{
    opacity: 0
})

tl.from('#page1-content h1 span',{
    y: 100,
    opacity:0,
    stagger: 0.2,
    duration: 0.5,
    delay: -0.5
})

tl.to('#loader',{
    display: "none"
})



cursorEffect()
page2Anim()
svgAnimation()
// cursorEffect()
cursorEffect2("#page1", "#page1-content");
cursorEffect2("#page5", "#page5");
swiper()