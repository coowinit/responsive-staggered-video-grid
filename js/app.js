(() => {
  const videos = [...document.querySelectorAll('.js-hover-video')];

  if (!videos.length) return;

  const canHover = window.matchMedia('(hover: hover) and (pointer: fine)');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  const resetVideo = (video) => {
    video.pause();

    try {
      video.currentTime = 0;
    } catch (_) {
      // 元数据尚未载入时，无需强制重置。
    }
  };

  const markReady = (video) => {
    resetVideo(video);
    video.classList.add('is-ready');
  };

  videos.forEach((video) => {
    const media = video.closest('.service-card__media');
    if (!media) return;

    video.muted = true;
    video.controls = false;

    // 与参考网站一致：不使用 poster，视频首帧就是静态封面。
    if (video.readyState >= 2) {
      markReady(video);
    } else {
      video.addEventListener('loadeddata', () => markReady(video), { once: true });
    }

    media.addEventListener('mouseenter', () => {
      if (!canHover.matches || reduceMotion.matches) return;

      const playPromise = video.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {});
      }
    });

    media.addEventListener('mouseleave', () => {
      resetVideo(video);
    });
  });

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      videos.forEach(resetVideo);
    }
  });
})();
