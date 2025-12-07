let menuicon = document.querySelector(".menuicon")
let croseicon = document.querySelector(".croseicon")
let ul = document.querySelector("ul")
let dark = document.querySelector(".overlay")
let body = document.querySelector("body")
let gitback = 0

menuicon.addEventListener("click",()=>{
    if(gitback==0){
        ul.style.marginLeft="-10px"
        ul.style.transition="0.6s"
        body.style.overflowY="hidden"
        dark.style.visibility="visible"
    gitback=1
    }else{
        ul.style.marginLeft="-500px"
        dark.style.visibility="hidden"
        body.style.overflowY="visible"
        ul.style.transition="0.6s"
    gitback=0
    }
})
croseicon.addEventListener("click",()=>{
    ul.style.marginLeft="-500px"
    dark.style.visibility="hidden"
    body.style.overflowY="visible"
        ul.style.transition="0.6s"
})
// ==================================
gsap.to(".menuicon",{
    opacity:1,
})
gsap.to(".logo",{
    opacity:1,
})
gsap.to(".main-h4",{
    opacity:1,
    duration:1,
})
gsap.to(".main-h1",{
    opacity:1,
    duration:0.5,
})
gsap.to(".main-icon1",{
    opacity:1,
})
gsap.to("p.main-p1",{
    opacity:1,
})
gsap.to(".main-icon2",{
    opacity:1,
})
gsap.to("p.main-p2",{
    opacity:1,
})
gsap.to(".main-linkp",{
    opacity:1,
})
gsap.to(".main-btn",{
    opacity:1,
})
gsap.to(".main-pic",{
    opacity:1,
})
gsap.to(".services-heading",{
    scale:1,
    opacity:1,
    scrollTrigger:{
        trigger:".box4",
        scroller:"body",
        scrub:3,
        start:"top 50%",
        end:"end 50%",
    }
})

gsap.to(".container .box4",{
    y:-260,
    duration:0.8,
    delay:0.8,
    scrollTrigger:{
        trigger:".about",
        start:"top 150%",
        ent:"top 150%",
    }

})
gsap.to(".container .box3",{
    y:-260,
    duration:0.8,
    delay:0.7,
    scrollTrigger:{
        trigger:".about",
        start:"top 150%",
        ent:"top 150%",
    }
})
gsap.to(".container .box2",{
    y:-260,
    duration:0.8,
    delay:0.6,
    scrollTrigger:{
        trigger:".about",
        start:"top 150%",
        ent:"top 150%",
    }    
})
gsap.to(".container .box1",{
    y:-260,
    duration:0.8,
    delay:0.5,
    scrollTrigger:{
        trigger:".about",
        start:"top 150%",
        ent:"top 150%",
    } 
})

gsap.to(".container2",{
    y:-250,
    opacity:1,
    scrollTrigger:{
        trigger:".services-heading",
        scroller:"body",
        scrub:3,
        start:"top 50%",
        end:"end 50%",
    }
})

gsap.to(".container3",{
    y:-200,
    opacity:1,
    scrollTrigger:{
        trigger:".container2",
        scroller:"body",
        scrub:3,
        start:"top 50%",
        end:"end 50%",
    }
})
// ==============================
gsap.to(".care-h4",{
    x:-560,
    opacity:1,
    scrollTrigger:{
        scroller:"body",
        trigger:".Care",
        start:"top 50%",
        end:"top 50%",
        scrub:5,
    }
})
gsap.to(".care-h1",{
    x:-560,
    opacity:1,
    width:"1000px",
    scrollTrigger:{
        scroller:"body",
        trigger:".Care",
        start:"top 50%",
        end:"top 50%",
        scrub:5,
    }
})

gsap.to(".care-p1",{
    y:-350,
    scrollTrigger:{
        scroller:"body",
        trigger:".Care",
        start:"top 50%",
        end:"top 50%",
        scrub:5,
    }
})
gsap.to(".care-p2",{
    y:-350,
    scrollTrigger:{
        scroller:"body",
        trigger:".Care",
        start:"top 50%",
        end:"top 50%",
        scrub:5,
    }
})
gsap.to(".care-p3",{
    y:-350,
    scrollTrigger:{
        scroller:"body",
        trigger:".Care",
        start:"top 50%",
        end:"top 50%",
        scrub:5,
    }
})

gsap.to(".care-linklast",{
    opacity:1,
    x:-460,
    scrollTrigger:{
        scroller:"body",
        trigger:".Care",
        start:"top 50%",
        end:"top 50%",
        scrub:5,
    }
})
// ============================

gsap.to(".what-h1",{
    opacity:1,
    scale:1,
    scrollTrigger:{
        scroller:"body",
        trigger:".what",
        start:"top 50%",
        scrub:4,
        end:"top 50%",
    }
})

gsap.to(".what-box1",{
    y:-290,
    opacity:1,
    scrollTrigger:{
        scroller:"body",
        trigger:".what",
        start:"top 50%",
        scrub:2,
        duration:2,
        end:"top 50%",
    }
})
gsap.to(".what-box2",{
    y:-290,
    opacity:1,
    scrollTrigger:{
        scroller:"body",
        trigger:".what",
        start:"top 50%",
        scrub:2,
        duration:2,
        end:"top 50%",
    }
})
gsap.to(".what-box3",{
    y:-290,
    opacity:1,
    scrollTrigger:{
        scroller:"body",
        trigger:".what",
        start:"top 50%",
        scrub:4,
        duration:2,
        end:"top 50%",
    }
})

// =========================

gsap.to(".oral-h4",{
    x:-580,
    width:"350px",
    scrollTrigger:{
        scroller:"body",
        trigger:".Oral",
        start:"top 50%",
        scrub:3,
        duration:2,
        end:"top 50%",
    }
})
gsap.to(".oral-h1",{
    x:-580,
    width:"350px",
    scrollTrigger:{
        scroller:"body",
        trigger:".Oral",
        start:"top 50%",
        scrub:3,
        duration:2,
        end:"top 50%",
    }
})

gsap.to(".oral-p",{
    x:-580,
    scrollTrigger:{
        scroller:"body",
        trigger:".Oral",
        start:"top 50%",
        scrub:3,
        duration:2,
        end:"top 50%",
    }
})

gsap.to(".oral-plast",{
    x:-580,
    width:"350px",
    scrollTrigger:{
        scroller:"body",
        trigger:".Oral",
        start:"top 50%",
        scrub:3,
        duration:2,
        end:"top 50%",
    }
})

gsap.to(".oral-btn",{
    x:-580,
    width:"230px",
    scrollTrigger:{
        scroller:"body",
        trigger:".Oral",
        start:"top 50%",
        scrub:3,
        duration:2,
        end:"top 50%",
    }
})

gsap.to(".oral-pic",{
    opacity:1,
    scrollTrigger:{
        scroller:"body",
        trigger:".Oral",
        start:"top 50%",
        scrub:3,
        duration:3,
        end:"top 50%",
    }
})

// ============================

gsap.to(".ourteam-h1",{
    scale:1,
    scrollTrigger:{
        scroller:"body",
        trigger:".ourteam",
        start:"top 50%",
        scrub:5,
        duration:3,
        end:"top 50%",
    }
})

gsap.to(".ourteam-p",{
    scale:1,
    scrollTrigger:{
        scroller:"body",
        trigger:".ourteam",
        start:"top 50%",
        scrub:5,
        duration:3,
        end:"top 50%",
    }
})

gsap.to(".container5",{
    y:-330,
    opacity:1,
    scrollTrigger:{
        scroller:"body",
        trigger:".ourteam",
        start:"top 50%",
        scrub:5,
        duration:3,
        end:"top 50%",
    }
})
gsap.to(".container6",{
    y:-330,
    opacity:1,
    scrollTrigger:{
        scroller:"body",
        trigger:".ourteam",
        start:"top 50%",
        scrub:5,
        duration:3,
        end:"top 50%",
    }
})

gsap.to(".outlastp",{
    y:-190,
    scrollTrigger:{
        scroller:"body",
        trigger:".ourteam",
        start:"top 50%",
        scrub:5,
        duration:3,
        end:"top 50%",
    }
})

gsap.to(".cosmetic-pic",{
    x:-830,
    opacity:1,
    scrollTrigger:{
        scroller:"body",
        trigger:".Cosmetic",
        start:"top 50%",
        scrub:5,
        duration:3,
        end:"top 50%",
    }  
})

gsap.to(".cosmetic-h4",{
    x:310,
    scrollTrigger:{
        scroller:"body",
        trigger:".Cosmetic",
        start:"top 50%",
        scrub:5,
        duration:3,
        end:"top 50%",
    }
})

gsap.to(".cosmetic-h1",{
    x:320,
    scrollTrigger:{
        scroller:"body",
        trigger:".Cosmetic",
        start:"top 50%",
        scrub:5,
        duration:3,
        end:"top 50%",
    }
})

gsap.to(".cosmetic-p",{
    x:405,
    scrollTrigger:{
        scroller:"body",
        trigger:".Cosmetic",
        start:"top 50%",
        scrub:5,
        duration:3,
        end:"top 50%",
    }
})

gsap.to(".cosmetic-plast",{
    x:305,
    scrollTrigger:{
        scroller:"body",
        trigger:".Cosmetic",
        start:"top 50%",
        scrub:5,
        duration:3,
        end:"top 50%",
    }  
})

gsap.to(".cosmetic-btn",{
    x:310,
    scrollTrigger:{
        scroller:"body",
        trigger:".Cosmetic",
        start:"top 50%",
        scrub:5,
        duration:3,
        end:"top 50%",
    }  
})

// ===============

gsap.to(".contact-pic",{
    x:880,
    opacity:1,
    scrollTrigger:{
        scroller:"body",
        trigger:".contact",
        start:"top 50%",
        scrub:5,
        duration:3,
        end:"top 50%",
    }  
})

gsap.to(".contact-h1",{
    x:-650,
    width:"400px",
    scrollTrigger:{
        scroller:"body",
        trigger:".contact",
        start:"top 50%",
        scrub:5,
        duration:3,
        end:"top 50%",
    } 
})


gsap.to(".contact-name",{
    x:-650,
    width:"400px",
    scrollTrigger:{
        scroller:"body",
        trigger:".contact",
        start:"top 50%",
        scrub:5,
        duration:3,
        end:"top 50%",
    } 
})


gsap.to(".inpname",{
    x:-650,
    width:"400px",
    scrollTrigger:{
        scroller:"body",
        trigger:".contact",
        start:"top 50%",
        scrub:5,
        duration:3,
        end:"top 50%",
    } 
})

gsap.to("textarea",{
    x:-650,
    width:"400px",
    scrollTrigger:{
        scroller:"body",
        trigger:".contact",
        start:"top 50%",
        scrub:5,
        duration:3,
        end:"top 50%",
    } 
})

gsap.to(".done",{
    x:-840,
    width:"400px",
    scrollTrigger:{
        scroller:"body",
        trigger:".contact",
        start:"top 50%",
        scrub:5,
        duration:3,
        end:"top 50%",
    }  
})

gsap.to(".contactlinkp",{
    x:-620,
    width:"400px",
    scrollTrigger:{
        scroller:"body",
        trigger:".contact",
        start:"top 50%",
        scrub:5,
        duration:3,
        end:"top 50%",
    }  
})

gsap.to(".sub",{
    x:-650,
    scrollTrigger:{
        scroller:"body",
        trigger:".contact",
        start:"top 50%",
        scrub:5,
        duration:3,
        end:"top 50%",
    }  
})

gsap.to(".threelast",{
    x:-1300,
    ease: "elastic.out(1, 0.3)" ,
    width:"100%",
    scrollTrigger:{
        scroller:"body",
        trigger:".contact",
        start:"top 50%",
        scrub:10,
        duration:3,
        end:"top 50%",
    }  
})

gsap.to(".threelastp",{
    y:-50,
    scrollTrigger:{
        scroller:"body",
        trigger:".contact",
        start:"top 50%",
        scrub:3,
        duration:1,
        end:"top 50%",
    }
})