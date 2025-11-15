// AOS

   //AOS ANIMATION
   AOS.init();
// SCROLLREVEA
// Khởi tạo swiper không có autoplay ban đầu
var swiper1 = new Swiper(".album-slide", {
    effect: "coverflow",
    grabCursor: true,
    centeredSlides: true,
    slidesPerView: "auto",
    coverflowEffect: {
      rotate: 50,
      stretch: 0,
      depth: 100,
      modifier: 1,
      slideShadows: true,
    },
    autoplay: {
        delay: 3000,
        disableOnInteraction: false,
    },
});

// Tắt autoplay ban đầu
if (swiper1 && swiper1.autoplay) {
    swiper1.autoplay.stop();
}

// Sử dụng Intersection Observer để detect khi album vào viewport
if ('IntersectionObserver' in window) {
    const albumSection = document.getElementById('album');
    if (albumSection) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    // Khi album vào view, bật autoplay
                    if (swiper1 && swiper1.autoplay) {
                        swiper1.autoplay.start();
                    }
                } else {
                    // Khi album rời khỏi view, tắt autoplay để tiết kiệm tài nguyên
                    if (swiper1 && swiper1.autoplay) {
                        swiper1.autoplay.stop();
                    }
                }
            });
        }, {
            threshold: 0.3 // Kích hoạt khi 30% của section hiển thị
        });
        
        observer.observe(albumSection);
    }
}


 // FANCY BOX
 Fancybox.bind("[data-fancybox]", {

 });
 
//AUDIO
$(".toggleAudio").on("click",function(){
  $(this).find("i").toggleClass("ri-volume-up-fill")
  audio = $("#audio")
  audio[0].paused ? 
  audio[0].play()
  : 
  audio[0].pause();
  })


