// 获取页面元素
const fileInput = document.getElementById('fileInput');
const selectBtn = document.getElementById('selectBtn');
const uploadBtn = document.getElementById('uploadBtn');
const previewImg = document.getElementById('previewImg');
const uploadTips = document.getElementById('uploadTips');
const statusText = document.getElementById('statusText');

// 点击选择图片按钮，唤起文件选择框
selectBtn.addEventListener('click', () => {
    fileInput.click();
});

// 选择图片后：预览+格式+大小校验 【这个逻辑保留，按钮能点击=图片合格】
fileInput.addEventListener('change', function() {
    const file = this.files[0];
    resetStatus(); // 重置所有状态
    if (!file) return;

    // 校验1：图片大小 ≤ 5MB
    const maxSize = 5 * 1024 * 1024;
    if (file.size > maxSize) {
        statusText.style.color = '#e53e3e';
        statusText.innerHTML = '❌ 图片过大！请选择小于5MB的图片';
        this.value = '';
        return;
    }

    // 校验2：图片格式 仅支持JPG/PNG/JPEG
    const allowType = ['image/jpg', 'image/jpeg', 'image/png'];
    if (!allowType.includes(file.type)) {
        statusText.style.color = '#e53e3e';
        statusText.innerHTML = '❌ 格式错误！仅支持JPG/PNG格式';
        this.value = '';
        return;
    }

    // 校验通过：显示图片预览 + 启用【上传按钮】
    const reader = new FileReader();
    reader.onload = function(e) {
        previewImg.src = e.target.result;
        previewImg.classList.remove('hide');
        uploadTips.classList.add('hide');
        uploadBtn.disabled = false; // 按钮可用，能点击了
    }
    reader.readAsDataURL(file);
});

// ✅ ✅ 核心修改：点击【上传按钮】→ 立刻弹出闲鱼客服弹窗 无任何延迟 ✅ ✅
uploadBtn.addEventListener('click', function() {
    const file = fileInput.files[0];
    if (!file) return;

    // 禁用按钮防止重复点击弹窗
    this.disabled = true;
    selectBtn.disabled = true;
    statusText.innerHTML = ""; // 清空所有提示文字

    // ========== 立即创建【闲鱼客服领取】弹窗（无任何等待） ==========
    const mask = document.createElement('div');
    mask.style.position = 'fixed';
    mask.style.top = '0';
    mask.style.left = '0';
    mask.style.width = '100vw';
    mask.style.height = '100vh';
    mask.style.backgroundColor = 'rgba(0,0,0,0.7)';
    mask.style.zIndex = '9999';
    mask.style.display = 'flex';
    mask.style.alignItems = 'center';
    mask.style.justifyContent = 'center';
    mask.style.backdropFilter = 'blur(3px)';

    // 弹窗主体样式
    const popup = document.createElement('div');
    popup.style.width = '92%';
    popup.style.maxWidth = '420px';
    popup.style.backgroundColor = '#ffffff';
    popup.style.borderRadius = '15px';
    popup.style.padding = '35px 25px';
    popup.style.textAlign = 'center';
    popup.style.boxShadow = '0 6px 30px rgba(0,0,0,0.3)';

    // 弹窗内容 - 核心文案：找客服领取福利
    popup.innerHTML = `
        <h3 style="color: #FF7D00; margin:0 0 18px 0; font-size: 20px; font-weight: bold;">✅ 上传成功</h3>
        <p style="color: #333; font-size: 16px; line-height: 1.7; margin:0 0 25px 0;">请联系闲鱼客服，领取你的红包福利</p>
        <a href="https://www.goofish.com/contact" target="_blank" style="display: inline-block; padding: 12px 30px; background: #FF7D00; color: #fff; border-radius: 8px; text-decoration: none; font-weight: bold; font-size: 16px; margin:0 0 20px 0;">点击联系客服领取</a>
        <button id="closePopup" style="padding: 9px 20px; border: 1px solid #ddd; background: #f9f9f9; border-radius: 6px; cursor: pointer; font-size: 15px;">关闭</button>
    `;

    // 把弹窗添加到页面
    mask.appendChild(popup);
    document.body.appendChild(mask);

    // 关闭弹窗功能 - 点击关闭按钮
    document.getElementById('closePopup').addEventListener('click', () => {
        document.body.removeChild(mask);
        resetStatus(); // 关闭弹窗后重置表单，可重新上传
    });

    // 关闭弹窗功能 - 点击遮罩层空白处也能关闭
    mask.addEventListener('click', (e) => {
        if (e.target === mask) {
            document.body.removeChild(mask);
            resetStatus(); // 关闭弹窗后重置表单
        }
    });
});

// 重置页面所有状态的公共方法
function resetStatus() {
    previewImg.classList.add('hide');
    uploadTips.classList.remove('hide');
    uploadBtn.disabled = true;
    selectBtn.disabled = false;
    statusText.innerHTML = '';
    fileInput.value = '';
    // 移除残留的弹窗遮罩
    const mask = document.querySelector('div[style*="rgba(0,0,0,0.7)"]');
    if (mask) document.body.removeChild(mask);
}