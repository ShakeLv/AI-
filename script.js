// 移动端菜单切换
const hamburger = document.querySelector('.hamburger');
const mobileMenu = document.querySelector('.mobile-menu');

if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
        mobileMenu.classList.toggle('active');
    });
}

// 工具列表视图切换
const gridViewBtn = document.querySelector('.view-btn.grid');
const listViewBtn = document.querySelector('.view-btn.list');
const toolGrid = document.querySelector('.tool-grid');
const toolList = document.querySelector('.tool-list');

if (gridViewBtn && listViewBtn && toolGrid && toolList) {
    gridViewBtn.addEventListener('click', () => {
        gridViewBtn.classList.add('active');
        listViewBtn.classList.remove('active');
        toolGrid.style.display = 'grid';
        toolList.style.display = 'none';
    });

    listViewBtn.addEventListener('click', () => {
        listViewBtn.classList.add('active');
        gridViewBtn.classList.remove('active');
        toolGrid.style.display = 'none';
        toolList.style.display = 'block';
    });
}

// 筛选器展开/收起功能
const filterHeaders = document.querySelectorAll('.filter-header');

filterHeaders.forEach(header => {
    header.addEventListener('click', () => {
        const content = header.nextElementSibling;
        header.classList.toggle('active');
        if (content.style.maxHeight) {
            content.style.maxHeight = null;
        } else {
            content.style.maxHeight = content.scrollHeight + 'px';
        }
    });
});

// 平滑滚动
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// 工具详情页标签切换
const tabButtons = document.querySelectorAll('.tab-btn');
const tabContents = document.querySelectorAll('.tab-content');

if (tabButtons.length > 0 && tabContents.length > 0) {
    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            // 移除所有活动状态
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));

            // 添加当前活动状态
            button.classList.add('active');
            const tabId = button.getAttribute('data-tab');
            document.getElementById(tabId).classList.add('active');
        });
    });
}

// 提交表单验证
const submitForm = document.getElementById('submit-form');

if (submitForm) {
    submitForm.addEventListener('submit', (e) => {
        let isValid = true;
        const nameInput = document.getElementById('tool-name');
        const urlInput = document.getElementById('tool-url');
        const descriptionInput = document.getElementById('tool-description');

        // 重置错误信息
        document.querySelectorAll('.error-message').forEach(el => el.textContent = '');

        // 验证工具名称
        if (!nameInput.value.trim()) {
            document.getElementById('name-error').textContent = '请输入工具名称';
            isValid = false;
        }

        // 验证工具URL
        if (!urlInput.value.trim()) {
            document.getElementById('url-error').textContent = '请输入工具官网URL';
            isValid = false;
        } else if (!isValidUrl(urlInput.value)) {
            document.getElementById('url-error').textContent = '请输入有效的URL';
            isValid = false;
        }

        // 验证工具描述
        if (!descriptionInput.value.trim()) {
            document.getElementById('description-error').textContent = '请输入工具描述';
            isValid = false;
        }

        if (!isValid) {
            e.preventDefault();
        }
    });
}

// URL验证函数
function isValidUrl(string) {
    try {
        new URL(string);
        return true;
    } catch (_) {
        return false;
    }
}

// 模拟工具数据（实际项目中会从API获取）
const toolsData = [
    {
        id: 'chatgpt',
        name: 'ChatGPT',
        logo: 'https://via.placeholder.com/80',
        slogan: '强大的对话生成模型',
        description: 'ChatGPT是由OpenAI开发的强大对话生成模型，能够回答问题、生成文本、协助创作和提供信息。它支持多种语言，包括中文，并且可以用于各种场景，如内容创作、学习辅助、编程帮助等。',
        url: 'https://chatgpt.com',
        categories: ['聊天机器人', '内容生成'],
        tags: ['免费', '热门', '中文'],
        pricing: '免费增值',
        features: [
            '智能对话能力',
            '多轮对话支持',
            '内容生成功能',
            '代码生成能力',
            '知识问答'
        ],
        platforms: ['Web', 'iOS', 'Android'],
        languages: ['中文', '英文', '日文', '韩文'],
        screenshots: [
            'https://via.placeholder.com/600x400?text=ChatGPT+Screenshot+1',
            'https://via.placeholder.com/600x400?text=ChatGPT+Screenshot+2'
        ]
    },
    {
        id: 'midjourney',
        name: 'Midjourney',
        logo: 'https://via.placeholder.com/80',
        slogan: '顶尖的AI图像生成工具',
        description: 'Midjourney是一款顶尖的AI图像生成工具，通过文本描述创建惊人的视觉内容。它能够生成各种风格的图像，包括写实、插画、概念艺术等。Midjourney在创意设计、艺术创作和视觉内容生产方面具有广泛应用。',
        url: 'https://www.midjourney.com',
        categories: ['图像生成', '艺术创作'],
        tags: ['付费', '热门'],
        pricing: '付费',
        features: [
            '高质量图像生成',
            '多种艺术风格支持',
            '细节控制能力',
            '图像变体生成',
            '场景描述理解'
        ],
        platforms: ['Web', 'Discord'],
        languages: ['英文', '中文(部分支持)'],
        screenshots: [
            'https://via.placeholder.com/600x400?text=Midjourney+Screenshot+1',
            'https://via.placeholder.com/600x400?text=Midjourney+Screenshot+2'
        ]
    },
    {
        id: 'doubao',
        name: '豆包',
        logo: 'https://via.placeholder.com/80',
        slogan: '字节跳动开发的智能助手',
        description: '豆包是字节跳动开发的智能助手，支持多轮对话和内容生成。它针对中文用户进行了特别优化，能够更好地理解中文语境和文化背景，提供更符合中文用户需求的服务。',
        url: 'https://www.doubao.com',
        categories: ['聊天机器人', '内容生成'],
        tags: ['免费', '中文'],
        pricing: '免费',
        features: [
            '中文优化',
            '多轮对话支持',
            '内容生成功能',
            '知识问答',
            '生活助手'
        ],
        platforms: ['Web', 'iOS', 'Android'],
        languages: ['中文'],
        screenshots: [
            'https://via.placeholder.com/600x400?text=豆包+Screenshot+1',
            'https://via.placeholder.com/600x400?text=豆包+Screenshot+2'
        ]
    },
    {
        id: 'remio',
        name: 'Remio',
        logo: 'https://via.placeholder.com/80',
        slogan: '本地优先的 AI 记忆和个人知识库',
        description: 'Remio 是一款本地优先的 AI 记忆和个人知识库桌面应用，可以解析文件、网页、录音、邮件、消息、图片和笔记，并建立本地索引和向量，帮助用户快速检索聚焦的个人上下文，减少反复扫描文件夹或把整份文档放进 prompt 的 token 成本。',
        url: 'https://remio.ai/',
        categories: ['知识库', '效率工具'],
        tags: ['免费增值', '知识库', '本地优先'],
        pricing: '免费增值',
        features: [
            '多格式文件和网页解析',
            '本地索引和向量检索',
            '个人上下文快速召回',
            '适合研究、会议、邮件和资料管理'
        ],
        platforms: ['macOS', 'Windows'],
        languages: ['中文', '英文'],
        screenshots: [
            'https://via.placeholder.com/600x400?text=Remio+Screenshot+1',
            'https://via.placeholder.com/600x400?text=Remio+Screenshot+2'
        ]
    }
];

// 动态加载工具详情（如果是工具详情页）
const toolDetailPage = document.querySelector('.tool-detail-page');

if (toolDetailPage) {
    // 获取URL中的工具ID
    const urlParams = new URLSearchParams(window.location.search);
    const toolId = urlParams.get('id');

    if (toolId) {
        // 查找对应的工具数据
        const tool = toolsData.find(t => t.id === toolId);

        if (tool) {
            // 填充工具详情
            document.getElementById('tool-logo').src = tool.logo;
            document.getElementById('tool-name').textContent = tool.name;
            document.getElementById('tool-slogan').textContent = tool.slogan;
            document.getElementById('tool-description').textContent = tool.description;
            document.getElementById('tool-url').href = tool.url;
            document.title = `${tool.name} - AI工具导航`;

            // 填充标签
            const tagsContainer = document.getElementById('tool-tags');
            tool.tags.forEach(tag => {
                const tagElement = document.createElement('span');
                tagElement.className = `tag-${tag.toLowerCase().replace(/\s+/g, '-')}`;
                tagElement.textContent = tag;
                tagsContainer.appendChild(tagElement);
            });

            // 填充功能列表
            const featuresContainer = document.querySelector('.features-list');
            tool.features.forEach(feature => {
                const featureElement = document.createElement('div');
                featureElement.className = 'feature-item';
                featureElement.innerHTML = `<i class="fas fa-check-circle"></i><div><h4>${feature}</h4></div>`;
                featuresContainer.appendChild(featureElement);
            });

            // 填充规格信息
            document.getElementById('spec-pricing').textContent = tool.pricing;
            document.getElementById('spec-platforms').textContent = tool.platforms.join(', ');
            document.getElementById('spec-languages').textContent = tool.languages.join(', ');
            document.getElementById('spec-categories').textContent = tool.categories.join(', ');

            // 填充截图
            const screenshotsContainer = document.querySelector('.screenshots-grid');
            tool.screenshots.forEach(screenshot => {
                const screenshotElement = document.createElement('div');
                screenshotElement.className = 'screenshot-item';
                screenshotElement.innerHTML = `<img src="${screenshot}" alt="${tool.name}截图">`;
                screenshotsContainer.appendChild(screenshotElement);
            });
        } else {
            // 工具不存在
            toolDetailPage.innerHTML = '<div class="container"><h1>工具不存在</h1><p>很抱歉，您访问的工具不存在或已被移除。</p><a href="tools.html" class="btn">返回工具库</a></div>';
        }
    } else {
        // 没有提供工具ID
        toolDetailPage.innerHTML = '<div class="container"><h1>参数错误</h1><p>请提供有效的工具ID。</p><a href="tools.html" class="btn">返回工具库</a></div>';
    }
}

// 动态加载工具列表（如果是工具库页面）
const toolsPage = document.querySelector('.tools-page');

if (toolsPage) {
    const toolGridContainer = document.querySelector('.tool-grid');
    const toolListContainer = document.querySelector('.tool-list');

    // 清空容器
    if (toolGridContainer) toolGridContainer.innerHTML = '';
    if (toolListContainer) toolListContainer.innerHTML = '';

    // 加载工具数据
    toolsData.forEach(tool => {
        // 创建网格视图卡片
        if (toolGridContainer) {
            const toolCard = document.createElement('div');
            toolCard.className = 'tool-card';
            toolCard.innerHTML = `
                <div class="tool-logo">
                    <img src="${tool.logo}" alt="${tool.name}">
                </div>
                <div class="tool-info">
                    <h3>${tool.name}</h3>
                    <p>${tool.slogan}</p>
                    <div class="tool-tags">
                        ${tool.tags.map(tag => `<span class="tag-${tag.toLowerCase().replace(/\s+/g, '-')}">${tag}</span>`).join('')}
                    </div>
                </div>
                <div class="tool-actions">
                    <a href="tool-detail.html?id=${tool.id}" class="btn-visit">访问官网</a>
                </div>
            `;
            toolGridContainer.appendChild(toolCard);
        }

        // 创建列表视图项
        if (toolListContainer) {
            const toolListItem = document.createElement('div');
            toolListItem.className = 'tool-list-item';
            toolListItem.innerHTML = `
                <div class="tool-list-logo">
                    <img src="${tool.logo}" alt="${tool.name}">
                </div>
                <div class="tool-list-info">
                    <h3><a href="tool-detail.html?id=${tool.id}">${tool.name}</a></h3>
                    <p>${tool.slogan}</p>
                    <div class="tool-list-tags">
                        ${tool.tags.map(tag => `<span class="tag-${tag.toLowerCase().replace(/\s+/g, '-')}">${tag}</span>`).join('')}
                    </div>
                </div>
                <div class="tool-list-date">
                    2025-08-25
                </div>
            `;
            toolListContainer.appendChild(toolListItem);
        }
    });
}
