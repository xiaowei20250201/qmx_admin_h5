// src/utils/watermark-tiles.js
export default {
    install(Vue, options = {}) {
        const opt = Object.assign({
            text: (new Date().toLocaleString()), // 默认文字
            color: 'rgba(56, 96, 255, 0.3)',
            fontSize: 24,
            rotate: -20,
            tileWidth: 320,
            tileHeight: 140,
            zIndex: 2147483647,
            id: 'wm-tiles-global'
        }, options);

        let mo = null;
        let resizeHandler = null;

        function removeExisting() {
            const old = document.getElementById(opt.id);
            if (old) old.parentNode.removeChild(old);
            if (mo) { mo.disconnect(); mo = null; }
            if (resizeHandler) { window.removeEventListener('resize', resizeHandler); resizeHandler = null; }
        }

        function createTiles(text) {
            removeExisting();

            const container = document.createElement('div');
            container.id = opt.id;
            container.style.position = 'fixed';
            container.style.top = '0';
            container.style.left = '0';
            container.style.width = '100%';
            container.style.height = '100%';
            container.style.pointerEvents = 'none';
            container.style.zIndex = String(opt.zIndex);
            container.style.overflow = 'hidden';

            const w = window.innerWidth;
            const h = window.innerHeight;
            // start slightly negative to avoid edges cutoff
            for (let y = -opt.tileHeight; y < h + opt.tileHeight; y += opt.tileHeight) {
                for (let x = -opt.tileWidth; x < w + opt.tileWidth; x += opt.tileWidth) {
                    const d = document.createElement('div');
                    d.textContent = text;
                    d.style.position = 'absolute';
                    d.style.left = x + 'px';
                    d.style.top = y + 'px';
                    d.style.width = opt.tileWidth + 'px';
                    d.style.height = opt.tileHeight + 'px';
                    d.style.display = 'flex';
                    d.style.alignItems = 'center';
                    d.style.justifyContent = 'center';
                    d.style.transform = 'rotate(' + opt.rotate + 'deg)';
                    d.style.transformOrigin = 'center';
                    d.style.font = `bold ${opt.fontSize}px "Microsoft Yahei", Arial`;
                    d.style.color = opt.color; // 使用传入的 rgba 半透明颜色
                    d.style.textShadow = '0 0 2px rgba(0,0,0,0.2)'; // 给文字加轻微黑色阴影
                    d.style.opacity = '0.3'; // 再提升一点整体清晰度
                    d.style.whiteSpace = 'nowrap';
                    d.style.userSelect = 'none';
                    d.style.pointerEvents = 'none';
                    container.appendChild(d);
                }
            }

            document.body.appendChild(container);

            // 如果被移除则自动恢复
            mo = new MutationObserver(() => {
                if (!document.getElementById(opt.id)) {
                    // small timeout to avoid infinite quick loop
                    setTimeout(() => createTiles(text), 100);
                }
            });
            mo.observe(document.body, { childList: true });

            // resize 时重建
            resizeHandler = function() {
                createTiles(text);
            };
            window.addEventListener('resize', resizeHandler);

            // 给 Vue 原型方法用于外部更新/移除
            Vue.prototype.$updateWatermark = function(newText) {
                createTiles(newText || opt.text);
            };
            Vue.prototype.$removeWatermark = function() {
                removeExisting();
            };
        }
        setTimeout(() => createTiles(opt.text), 200);
    }
};
