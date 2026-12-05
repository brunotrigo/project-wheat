const updateHeroFramePosition = (heroSection, heroVideoWrap) => {
  const heroRect = heroSection.getBoundingClientRect();
  const videoRect = heroVideoWrap.getBoundingClientRect();
  const top = videoRect.top - heroRect.top;
  const left = videoRect.left - heroRect.left;
  const remainingHeight = Math.max(0, heroSection.clientHeight - top);
  heroSection.style.setProperty("--hero-frame-top", `${top}px`);
  heroSection.style.setProperty("--hero-frame-left", `${left}px`);
  heroSection.style.setProperty(
    "--hero-frame-height",
    `${remainingHeight * 0.9}px`,
  );
};

const heroVideo = document.querySelector(".hero__video");
if (heroVideo) {
  heroVideo.playbackRate = 0.65;
  const heroVideoWrap = heroVideo.closest(".hero__video-wrap");
  const heroSection = heroVideo.closest(".hero");
  const usesHoverControl = window.matchMedia("(hover: hover)").matches;
  let isPointerOverVideo = !usesHoverControl;
  let isHeroVideoVisible = false;
  let timelineFrameId = 0;
  let previousTimelineTimestamp = 0;
  let timelineDirection = 0;
  let desiredTimelineTime = 0;
  let isSeekPending = false;
  let lastSeekTime = 0;
  let isMobilePlaying = false;

  heroVideo.addEventListener("seeking", () => {
    isSeekPending = true;
  });
  heroVideo.addEventListener("seeked", () => {
    isSeekPending = false;
  });

  if (heroVideoWrap && heroSection) {
    updateHeroFramePosition(heroSection, heroVideoWrap);
    window.addEventListener("resize", () =>
      updateHeroFramePosition(heroSection, heroVideoWrap),
    );
    if ("ResizeObserver" in window) {
      const heroFramePositionObserver = new ResizeObserver(
        () => updateHeroFramePosition(heroSection, heroVideoWrap),
      );
      heroFramePositionObserver.observe(heroVideoWrap);
      const heroContent = heroSection.querySelector(".container");
      if (heroContent) heroFramePositionObserver.observe(heroContent);
    }
  }

  const stopTimeline = () => {
    if (timelineFrameId) cancelAnimationFrame(timelineFrameId);
    timelineFrameId = 0;
    timelineDirection = 0;
  };

  const getTimelineDirection = () => {
    if (
      !isHeroVideoVisible ||
      document.visibilityState !== "visible" ||
      !Number.isFinite(heroVideo.duration)
    ) {
      return 0;
    }
    return isPointerOverVideo ? 1 : -1;
  };

  const updateTimeline = () => {
    if (usesHoverControl) {
      heroVideo.pause();
      const direction = getTimelineDirection();
      if (!direction) {
        stopTimeline();
        return;
      }

      if (!timelineFrameId) {
        desiredTimelineTime = heroVideo.currentTime;
      }
      const atStart = heroVideo.currentTime <= 0;
      const atEnd = heroVideo.currentTime >= heroVideo.duration;
      if ((direction > 0 && atEnd) || (direction < 0 && atStart)) {
        stopTimeline();
        heroVideo.currentTime = direction > 0 ? heroVideo.duration : 0;
        return;
      }

      timelineDirection = direction;
      if (timelineFrameId) return;
      previousTimelineTimestamp = performance.now();
      const tick = (timestamp) => {
        const desiredDirection = getTimelineDirection();
        if (!desiredDirection) {
          stopTimeline();
          return;
        }

        if (desiredDirection !== timelineDirection) {
          timelineDirection = desiredDirection;
          previousTimelineTimestamp = timestamp;
        }

        const elapsedSeconds = Math.min(
          (timestamp - previousTimelineTimestamp) / 1000,
          0.1,
        );
        previousTimelineTimestamp = timestamp;
        const duration = heroVideo.duration;
        desiredTimelineTime = Math.max(
          0,
          Math.min(
            duration,
            desiredTimelineTime +
              elapsedSeconds * heroVideo.playbackRate * timelineDirection,
          ),
        );

        const seekStep = heroVideo.playbackRate / 15;
        const seekDelta = Math.abs(desiredTimelineTime - heroVideo.currentTime);
        const seekTimeElapsed =
          timestamp - lastSeekTime >= 1000 / 15;
        if (
          !heroVideo.seeking &&
          !isSeekPending &&
          seekDelta >= seekStep &&
          seekTimeElapsed
        ) {
          lastSeekTime = timestamp;
          isSeekPending = true;
          heroVideo.currentTime = desiredTimelineTime;
        }

        if (
          (timelineDirection > 0 && desiredTimelineTime >= duration) ||
          (timelineDirection < 0 && desiredTimelineTime <= 0)
        ) {
          heroVideo.currentTime =
            timelineDirection > 0 ? duration : 0;
          stopTimeline();
          return;
        }

        timelineFrameId = requestAnimationFrame(tick);
      };
      timelineFrameId = requestAnimationFrame(tick);
      return;
    }

    stopTimeline();
    const canAutoPlay =
      isHeroVideoVisible && document.visibilityState === "visible";
    if (!canAutoPlay) {
      isMobilePlaying = false;
      heroVideo.pause();
      return;
    }
    if (isMobilePlaying && !heroVideo.paused) return;
    isMobilePlaying = true;
    heroVideo.play().catch((error) => {
      isMobilePlaying = false;
      if (error?.name !== "AbortError") {
        console.warn("Could not start Hero video playback.", error);
      }
    });
  };

  if (usesHoverControl && heroVideoWrap) {
    heroSection.addEventListener("pointermove", (event) => {
      if (event.pointerType !== "mouse") return;
      const bounds = heroVideoWrap.getBoundingClientRect();
      isPointerOverVideo =
        event.clientX >= bounds.left &&
        event.clientX <= bounds.right &&
        event.clientY >= bounds.top &&
        event.clientY <= bounds.bottom;
      heroVideoWrap.classList.toggle("is-hovered", isPointerOverVideo);
      updateTimeline();
    });
    heroSection.addEventListener("pointerleave", () => {
      isPointerOverVideo = false;
      heroVideoWrap.classList.remove("is-hovered");
      updateTimeline();
    });
  }

  heroVideo.addEventListener("loadedmetadata", () => {
    if (usesHoverControl) {
      heroVideo.pause();
      if (heroVideo.currentTime !== 0) heroVideo.currentTime = 0;
      updateTimeline();
    }
  });

  if ("IntersectionObserver" in window) {
    heroVideoWrap?.classList.add("is-animation-ready");
    const enterRatio = 0.3;
    const exitRatio = 0.1;

    heroVideo.pause();
    heroVideo.currentTime = 0;
    const heroVideoObserver = new IntersectionObserver(
      ([entry]) => {
        const isVisible = isHeroVideoVisible
          ? entry.isIntersecting && entry.intersectionRatio > exitRatio
          : entry.isIntersecting && entry.intersectionRatio >= enterRatio;
        if (isVisible === isHeroVideoVisible) return;

        isHeroVideoVisible = isVisible;
        if (isVisible) heroVideoWrap?.classList.add("is-entered");
        updateTimeline();
      },
      { threshold: [0, exitRatio, enterRatio] },
    );
    heroVideoObserver.observe(heroVideo);
    document.addEventListener("visibilitychange", () => {
      if (usesHoverControl) stopTimeline();
      else if (document.visibilityState !== "visible") {
        isMobilePlaying = false;
        heroVideo.pause();
      }
      updateTimeline();
    });
  }
}
