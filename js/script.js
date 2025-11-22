// 赛博朋克风格网站交互脚本

// DOM加载完成后执行
document.addEventListener('DOMContentLoaded', function() {
    // 添加页面加载动画
    document.body.classList.add('loaded');
    
    // 导航链接平滑滚动
    const navLinks = document.querySelectorAll('.cyber-nav a');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                window.scrollTo({
                    top: targetSection.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // 英雄区域按钮点击效果
    const heroBtn = document.querySelector('.cyber-btn');
    if (heroBtn) {
        heroBtn.addEventListener('click', function() {
            // 添加点击涟漪效果
            const ripple = document.createElement('span');
            ripple.classList.add('ripple');
            this.appendChild(ripple);
            
            // 移除涟漪元素
            setTimeout(() => {
                ripple.remove();
            }, 600);
            
            // 滚动到关于 section
            const aboutSection = document.querySelector('#about');
            if (aboutSection) {
                window.scrollTo({
                    top: aboutSection.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    }
    
    // 添加鼠标移动视差效果
    document.addEventListener('mousemove', function(e) {
        const x = e.clientX / window.innerWidth;
        const y = e.clientY / window.innerHeight;
        
        const elements = document.querySelectorAll('.parallax-element');
        elements.forEach(el => {
            const speed = el.dataset.speed || 0.05;
            const xPos = (x - 0.5) * speed * 100;
            const yPos = (y - 0.5) * speed * 100;
            
            el.style.transform = `translate(${xPos}px, ${yPos}px)`;
        });
    });
    
    // 添加打字机效果到标题
    const neonText = document.querySelector('.neon-text');
    if (neonText) {
        const text = neonText.textContent;
        neonText.textContent = '';
        
        let i = 0;
        const typing = setInterval(() => {
            if (i < text.length) {
                neonText.textContent += text.charAt(i);
                i++;
            } else {
                clearInterval(typing);
            }
        }, 150);
    }
    
    // 添加服务卡片悬停音效（模拟）
    const serviceCards = document.querySelectorAll('.service-card');
    serviceCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            // 在实际项目中，这里会播放音效
            console.log('播放悬停音效');
        });
    });
    
    // 添加产品卡片悬停效果
    const productCards = document.querySelectorAll('.product-card');
    productCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.classList.add('hovered');
        });
        
        card.addEventListener('mouseleave', function() {
            this.classList.remove('hovered');
        });
    });
    
    // 添加滚动动画
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
                
                // 添加延迟动画效果
                if (entry.target.classList.contains('service-card')) {
                    const cards = document.querySelectorAll('.service-card');
                    cards.forEach((card, index) => {
                        setTimeout(() => {
                            card.classList.add('animated');
                        }, index * 200);
                    });
                }
            }
        });
    }, observerOptions);
    
    // 观察所有需要动画的元素
    const animatedElements = document.querySelectorAll('.service-card, .product-card, .contact-item, .about-content');
    animatedElements.forEach(el => {
        observer.observe(el);
    });
    
    // 添加打字机效果到关于我们的段落
    const aboutParagraphs = document.querySelectorAll('.about-content p');
    aboutParagraphs.forEach(paragraph => {
        const text = paragraph.textContent;
        paragraph.textContent = '';
        paragraph.style.opacity = '1';
        
        let i = 0;
        const typing = setInterval(() => {
            if (i < text.length) {
                paragraph.textContent += text.charAt(i);
                i++;
            } else {
                clearInterval(typing);
            }
        }, 30);
    });
});

// 窗口滚动事件
window.addEventListener('scroll', function() {
    const scrollPosition = window.scrollY;
    
    // 根据滚动位置调整导航栏透明度
    const header = document.querySelector('.cyber-header');
    if (header) {
        if (scrollPosition > 100) {
            header.style.backgroundColor = 'rgba(10, 10, 26, 0.9)';
        } else {
            header.style.backgroundColor = 'transparent';
        }
    }
    
    // 添加视差滚动效果到英雄区域
    const heroSection = document.querySelector('.hero-section');
    if (heroSection) {
        heroSection.style.backgroundPositionY = `${scrollPosition * 0.5}px`;
    }
});

// 添加粒子效果背景（简化版）
function createParticles() {
    const container = document.querySelector('.hero-section');
    if (!container) return;
    
    // 创建20个粒子
    for (let i = 0; i < 20; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        
        // 随机位置和大小
        const size = Math.random() * 5 + 2;
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        particle.style.left = `${Math.random() * 100}%`;
        particle.style.top = `${Math.random() * 100}%`;
        
        // 随机颜色
        const colors = ['#ff00ff', '#00ffff', '#39ff14', '#bc13fe'];
        particle.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        
        // 随机动画
        particle.style.animationDuration = `${Math.random() * 3 + 2}s`;
        particle.style.animationDelay = `${Math.random() * 2}s`;
        
        container.appendChild(particle);
    }
}

// 确保DOM加载完成后创建粒子
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', createParticles);
} else {
    createParticles();
}

// 添加黑客终端效果到控制台
function hackerConsoleEffect() {
    const messages = [
        "正在连接到服务器...",
        "身份验证成功",
        "访问权限已授予",
        "初始化系统...",
        "加载用户数据...",
        "安全协议已激活",
        "防火墙状态: 正常运行",
        "系统准备就绪"
    ];
    
    let i = 0;
    const interval = setInterval(() => {
        if (i < messages.length) {
            console.log(`%c${messages[i]}`, 'color: #00ff00; font-family: monospace;');
            i++;
        } else {
            clearInterval(interval);
        }
    }, 500);
}

// 数字雨效果
function initMatrixRain() {
    const canvas = document.getElementById('matrix-rain');
    const ctx = canvas.getContext('2d');
    
    // 设置canvas尺寸
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    // 数字字符
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%^&*()_+-=[]{}|;:,.<>?/"; 
    const charArray = chars.split("");
    
    // 字体大小和列数
    const fontSize = 14;
    const columns = canvas.width / fontSize;
    
    // 每列的下降位置
    const drops = [];
    for (let i = 0; i < columns; i++) {
        drops[i] = Math.floor(Math.random() * -100);
    }
    
    // 绘制函数
    function draw() {
        // 半透明黑色覆盖层，创建拖尾效果
        ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        ctx.fillStyle = '#00ff00'; // 绿色
        ctx.font = `${fontSize}px monospace`;
        
        for (let i = 0; i < drops.length; i++) {
            const text = charArray[Math.floor(Math.random() * charArray.length)];
            ctx.fillText(text, i * fontSize, drops[i] * fontSize);
            
            // 重置下降位置
            if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
                drops[i] = 0;
            }
            
            drops[i]++;
        }
    }
    
    // 每60毫秒绘制一次
    setInterval(draw, 60);
}

// 页面加载完成后显示终端效果和创建粒子
document.addEventListener('DOMContentLoaded', function() {
    createParticles();
    hackerConsoleEffect();
    initMatrixRain();
});

// 窗口大小改变时重新调整canvas尺寸
window.addEventListener('resize', function() {
    const canvas = document.getElementById('matrix-rain');
    if (canvas) {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
});