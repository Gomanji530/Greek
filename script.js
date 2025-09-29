// 在这里手动输入十二个点的坐标
const points = [
    { x: 500, y: 360 },
    { x: 470, y: 385 },
    { x: 500, y: 350 },
    { x: 480, y: 360 },
    { x: 470, y: 350 },
    { x: 473, y: 367 },
    { x: 550, y: 420 },
    { x: 550, y: 150 },
    { x: 770, y: 200 },
    { x: 20, y: 260 },
    { x: 400, y: 420 },
    { x: 300, y: 500 }
];

// 获取画布元素并设置上下文
const canvas = document.getElementById('map-canvas');
const ctx = canvas.getContext('2d');

// 设置画布大小与地图图片相同
const mapImage = document.getElementById('map-image');
// 等待图片加载完成
mapImage.onload = function () {
    canvas.width = mapImage.width;
    canvas.height = mapImage.height;
    // 绘制点和曲线
    drawPointsAndLines(points);
    // 添加鼠标交互事件
    addMouseInteractions(points);
};

// 绘制点和曲线的函数
// 绘制点和曲线的函数
function drawPointsAndLines(points) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.strokeStyle = '#973532';
    ctx.fillStyle = '#973532';
    ctx.lineWidth = 2;
    ctx.beginPath();
    // 定义点的半径，可根据需求修改此值来改变点的大小
    const pointRadius = 2; 
    // 连接点
    for (let i = 0; i < points.length; i++) {
        if (i === 0) {
            ctx.moveTo(points[i].x, points[i].y);
        } else {
            ctx.lineTo(points[i].x, points[i].y);
        }
        // 绘制点，使用 pointRadius 作为半径
        ctx.arc(points[i].x, points[i].y, pointRadius, 0, 2 * Math.PI);
        ctx.fillStyle = 'rgba(0, 0, 0, 0)'; 
        ctx.fill();
    }
    ctx.stroke();
}


// 添加鼠标交互事件的函数
function addMouseInteractions(points) {
    const tooltip = document.createElement('div');
    tooltip.classList.add('tooltip');
    document.body.appendChild(tooltip);

    const hoverImage = document.getElementById('hover-image');
    // 定义每个点对应的文本
    const pointTexts = ['   1.Nemean Lion\n location: Nemea\n Description: Hercules\'s first task was to kill the lion of Nemean. The lion possessed an invulnerable skin, and Hercules eventually strangled the lion with his own brute strength, then fashioned a armor from the lion\'s skin as his trademark.', '     2.Lernaean Hydra  Location:Lerna Marsh   Description: Hercules needs to kill a hydra-headed basilica, Hydra, and every time Hercules cuts off a head, a new one grows. With the help of his nephew Iolaus, he sealed the snake\'s severed head with fire, and finally succeeded in killing Hydra', '    3.Ceryneian Hind  Location: The Sacred Forest of Artemis    Description: Hercules is asked to capture a sacred, gold-horned doe, the divine beast of the goddess Artemis. In order not to harm the deer, Hercules spent a year hunting it down, eventually capturing it alive and bringing it back to Mycenae.', '     4.Erymanthian Boar   Location: Mount Erymanthos   Description: Hercules needs to capture a huge boar. He drove the boar into heavy snow, trapped it, tied it up and brought it back to Mycenae.', '     5.Augean Stables  Location: Elis   Description: "Hercules\' task was to clean the cattle pens of King Augeas, which had not been cleaned for decades, and Hercules skillfully directed the river into the cattle pens, using the current to clean the cattle pens in a day.', '     6.Stymphalian Birds   Location: Lake Stymphalia   Description: Hercules was sent to exterminate the ogre birds that were wreaking havoc around Lake Steenfaros. These birds have copper beaks and metallic feathers and can shoot like arrows. Hercules startled the birds with castanets provided by the goddess Athena, and then shot them with bows and arrows.', '     7.Cretan Bull   Location: Crete  Description: Hercules needs to capture a sacred bull that was once the sacrifice of King Minos of Crete, but became a catastrophic beast when released. Hercules subdued the bull and took it back to Mycenae.', '     8.Mares of Diomedes   Location: Thrace   Description: Hercules was sent to capture the four man-eating horses of King Diomedes of Thrace. He tamed the horses by killing the king and feeding the king\'s body to them, and brought them back to Mycenae.', '     9.Belt of Hippolyta      Location: Amazon      Description: Hercules was asked to take her sacred belt from Hippolyta, queen of the Amazon. Although the Queen was initially willing to surrender the belt peacefully, the goddess Hera interfered, provoking the Amazons to fight, and Hercules was eventually forced to fight them and take the belt.', '     10.Cattle of Geryon    Location: Eutia      Description: "Hercules\' task is to seize his herd of gods from the three-headed giant Gramion. Hercules defeated the giants, the herders, and the two-headed dogs that guarded the herd and succeeded in bringing the herd back.', '     11.Apples of the Hesperides     Location: Roughly at the far western end of North Africa or the Mediterranean Sea      Description: "Hercules was asked to take the golden apple from the garden of Hesperides. The garden is guarded by the dragon Radon. Hercules succeeded in obtaining the golden Apple by working with the giant Atlas.', '    12.Cerberus of Hell     Location: The Underworld     Description: "Hercules\' final task was to bring back Cerberus, the three vicious dogs, from the underworld. Hercules overpowered Cerberus without using any weapons, brought him back to the surface, showed him to Eurystheus, and sent him back to the underworld.'];
    const pointImages = [
        'image1.jpg',
        'image2.jpg',
        'image3.jpg',
        'image4.jpg',
        'image5.jpg',
        'image6.jpg',
        'image7.jpg',
        'image8.jpg',
        'image9.jpg',
        'image10.jpg',
        'image11.jpg',
        'image12.jpg'
    ];
    
    canvas.addEventListener('mousemove', function (e) {
        const rect = canvas.getBoundingClientRect();
        const mouseX = e.clientX - rect.left;
        const mouseY = e.clientY - rect.top;
        let isOverPoint = false;

        // 检查鼠标是否悬停在点上
        for (let i = 0; i < points.length; i++) {
            const dx = mouseX - points[i].x;
            const dy = mouseY - points[i].y;
            const distance = Math.sqrt(dx * dx + dy * dy);
            if (distance <= 5) {
                isOverPoint = true;
                tooltip.style.display = 'block';
                tooltip.style.left = e.clientX + 'px';
                tooltip.style.top = e.clientY + 'px';
                // 显示对应点的文本
                tooltip.innerHTML = pointTexts[i].replace(/\n/g, '<br>');

                // 显示对应的图片
                hoverImage.src = pointImages[i];
                hoverImage.style.display = 'block';
                hoverImage.style.left = (e.clientX + 10) + 'px';
                hoverImage.style.top = (e.clientY + tooltip.offsetHeight + 10) + 'px';
                break;
            }
        }

        if (!isOverPoint) {
            tooltip.style.display = 'none';
            hoverImage.style.display = 'none';
        }
    });

    canvas.addEventListener('mouseout', function () {
        tooltip.style.display = 'none';
        hoverImage.style.display = 'none';
    });
}