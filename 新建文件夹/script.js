// script.js
document.addEventListener('DOMContentLoaded', () => {
  const meteorContainer = document.querySelector('.meteor-container');
  const blessingContainer = document.querySelector('.blessing-container');
  
  // 祝福文本数组
  const blessings = [
    "学业进步，前程似锦！",
    "天天开心，好运连连！",
    "心想事成，万事如意！",
    "阖家幸福，平安喜乐！",
    "不负韶华，未来可期！",
    "一帆风顺，马到成功！",
    "乘风破浪，勇往直前！",
    "平安健康，喜乐长安！"
  ];

  // 创建流星函数（加快流星速度）
  function createMeteor() {
    const meteor = document.createElement('div');
    meteor.style.position = 'absolute';
    meteor.style.width = '2px';
    // 流星长度略减，视觉上更快速
    meteor.style.height = Math.random() * 80 + 30 + 'px';
    meteor.style.backgroundColor = 'white';
    meteor.style.opacity = Math.random() * 0.5 + 0.5;
    meteor.style.top = Math.random() * 100 + '%';
    meteor.style.left = Math.random() * 100 + '%';
    meteor.style.transformOrigin = 'top center';
    meteor.style.transform = `rotate(${Math.random() * 30 + 15}deg)`;
    // 流星动画时间缩短（0.5-1.5秒）
    meteor.style.animation = `meteor ${Math.random() * 1 + 0.5}s linear forwards`;
    
    meteorContainer.appendChild(meteor);
    
    // 动画结束后移除流星（时间同步缩短）
    setTimeout(() => {
      meteor.remove();
    }, 1500);
  }

  // 创建祝福文本函数（加快祝福显示速度）
  function createBlessing() {
    const blessing = document.createElement('div');
    blessing.className = 'blessing';
    blessing.textContent = blessings[Math.floor(Math.random() * blessings.length)];
    
    // 随机位置和样式
    blessing.style.left = Math.random() * 80 + 10 + '%';
    blessing.style.top = Math.random() * 80 + 10 + '%';
    blessing.style.fontSize = Math.random() * 12 + 16 + 'px';
    
    // 设置透明背景并添加字体效果
    blessing.style.backgroundColor = 'transparent';
    const shadowColor = `rgba(${Math.random() * 255}, ${Math.random() * 255}, ${Math.random() * 255}, 0.8)`;
    blessing.style.textShadow = `0 0 5px ${shadowColor}, 0 0 10px ${shadowColor}, 0 0 15px ${shadowColor}`;
    blessing.style.color = `rgba(${Math.random() * 255}, ${Math.random() * 255}, ${Math.random() * 255}, 0.9)`;
    
    // 祝福动画时间缩短（1-3秒）
    blessing.style.animationDuration = Math.random() * 2 + 1 + 's';
    
    blessingContainer.appendChild(blessing);
    
    // 动画结束后移除祝福（时间同步缩短）
    setTimeout(() => {
      blessing.remove();
    }, 3000);
  }

  // 添加流星动画样式
  const style = document.createElement('style');
  style.textContent = `
    @keyframes meteor {
      from {
        transform: rotate(${Math.random() * 30 + 15}deg) translateY(-100%);
        opacity: 1;
      }
      to {
        transform: rotate(${Math.random() * 30 + 15}deg) translateY(100vh);
        opacity: 0;
      }
    }
  `;
  document.head.appendChild(style);

  // 缩短创建间隔，增加出现频率
  setInterval(createMeteor, 150);  // 原300ms，加快一倍
  setInterval(createBlessing, 500); // 原1000ms，加快一倍
});