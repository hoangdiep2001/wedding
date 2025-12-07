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
 
//AUDIO - Đảm bảo jQuery đã load
(function() {
    function initAudio() {
        if (typeof jQuery !== 'undefined' && jQuery) {
            jQuery(".toggleAudio").on("click", function(){
                jQuery(this).find("i").toggleClass("ri-volume-up-fill");
                var audio = jQuery("#audio");
                if (audio.length && audio[0]) {
                    audio[0].paused ? 
                    audio[0].play() : 
                    audio[0].pause();
                }
            });
        } else {
            // Retry nếu jQuery chưa load
            setTimeout(initAudio, 100);
        }
    }
    
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initAudio);
    } else {
        initAudio();
    }
})();

// WEDDING ANNIVERSARY COUNTER - Đếm số ngày kể từ ngày cưới
(function() {
    // Ngày cưới: 25/11/2025 11:00:00
    const weddingDate = new Date('2025-11-25T11:00:00');
    
    // Danh sách quotes tình yêu
    const loveQuotes = [
        "Tình yêu không phải là nhìn nhau, mà là cùng nhìn về một hướng ❤️",
        "Hạnh phúc là khi được ở bên người mình yêu mỗi ngày 💕",
        "Yêu nhau là cùng nhau xây dựng những kỷ niệm đẹp 🌹",
        "Mỗi ngày bên em là một ngày hạnh phúc của anh 💖",
        "Tình yêu đích thực là khi ta chọn ở bên nhau mỗi ngày ✨",
        "Cùng nhau trải qua mọi thăng trầm, đó mới là tình yêu thật sự 💑",
        "Hạnh phúc không phải là đích đến, mà là hành trình cùng nhau 🎈",
        "Yêu là khi ta chấp nhận mọi điều của nhau và cùng nhau lớn lên 🌸"
    ];
    
    // Hàm lấy quote ngẫu nhiên
    function getRandomQuote() {
        return loveQuotes[Math.floor(Math.random() * loveQuotes.length)];
    }
    
    // Hàm kiểm tra milestone
    function checkMilestone(days) {
        const milestones = {
            1: "🎉 Chúc mừng ngày đầu tiên của cuộc sống hôn nhân!",
            7: "💕 Đã tròn 1 tuần bên nhau!",
            30: "🌹 Đã tròn 1 tháng hạnh phúc!",
            100: "🎊 Kỷ niệm 100 ngày cưới! Chúc hai bạn mãi hạnh phúc!",
            180: "💖 Đã tròn 6 tháng! Tình yêu ngày càng đẹp!",
            365: "🎂 Kỷ niệm 1 năm ngày cưới! Chúc mừng hai bạn!",
            730: "💐 Đã tròn 2 năm! Tình yêu ngày càng sâu đậm!",
            1095: "🌟 Kỷ niệm 3 năm! Cảm ơn vì đã ở bên nhau!",
            1825: "🎁 Kỷ niệm 5 năm! Tình yêu vững bền như đá!"
        };
        
        // Kiểm tra milestone chính xác
        if (milestones[days]) {
            return milestones[days];
        }
        
        // Kiểm tra milestone gần nhất (trong vòng 3 ngày)
        for (let milestone in milestones) {
            const diff = Math.abs(days - parseInt(milestone));
            if (diff <= 3 && days >= milestone) {
                return milestones[milestone];
            }
        }
        
        return null;
    }
    
    // Hàm format số với số 0 đứng trước
    function formatNumber(num) {
        return num.toString().padStart(2, '0');
    }
    
    // Hàm cập nhật counter
    function updateAnniversaryCounter() {
        const now = new Date();
        const diff = now - weddingDate;
        
        // Nếu chưa đến ngày cưới, hiển thị 0
        if (diff < 0) {
            const daysEl = document.getElementById('anniversary-days');
            const hoursEl = document.getElementById('anniversary-hours');
            const minutesEl = document.getElementById('anniversary-minutes');
            const secondsEl = document.getElementById('anniversary-seconds');
            const bannerDaysEl = document.getElementById('banner-days-count');
            
            if (daysEl) daysEl.textContent = '0';
            if (hoursEl) hoursEl.textContent = '0';
            if (minutesEl) minutesEl.textContent = '0';
            if (secondsEl) secondsEl.textContent = '0';
            if (bannerDaysEl) bannerDaysEl.textContent = '0';
            return;
        }
        
        // Tính toán thời gian
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);
        
        // Cập nhật hiển thị counter section
        const daysEl = document.getElementById('anniversary-days');
        const hoursEl = document.getElementById('anniversary-hours');
        const minutesEl = document.getElementById('anniversary-minutes');
        const secondsEl = document.getElementById('anniversary-seconds');
        
        if (daysEl) daysEl.textContent = days;
        if (hoursEl) hoursEl.textContent = formatNumber(hours);
        if (minutesEl) minutesEl.textContent = formatNumber(minutes);
        if (secondsEl) secondsEl.textContent = formatNumber(seconds);
        
        // Cập nhật banner counter
        const bannerDaysEl = document.getElementById('banner-days-count');
        if (bannerDaysEl) {
            bannerDaysEl.textContent = days;
        }
        
        // Kiểm tra và hiển thị milestone
        const milestoneMsg = checkMilestone(days);
        const milestoneElement = document.getElementById('milestone-message');
        if (milestoneMsg) {
            milestoneElement.textContent = milestoneMsg;
            milestoneElement.style.display = 'block';
        } else {
            milestoneElement.style.display = 'none';
        }
        
        // Cập nhật love quote (thay đổi mỗi 10 giây)
        if (!window.quoteUpdateInterval) {
            const quoteElement = document.querySelector('#love-quote p');
            if (quoteElement) {
                quoteElement.textContent = getRandomQuote();
                window.quoteUpdateInterval = setInterval(() => {
                    quoteElement.textContent = getRandomQuote();
                }, 10000); // Đổi quote mỗi 10 giây
            }
        }
    }
    
    // Khởi tạo counter khi trang load
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', function() {
            updateAnniversaryCounter();
            setInterval(updateAnniversaryCounter, 1000); // Cập nhật mỗi giây
        });
    } else {
        updateAnniversaryCounter();
        setInterval(updateAnniversaryCounter, 1000); // Cập nhật mỗi giây
    }
})();


