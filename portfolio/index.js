



window.addEventListener('load', () => {
  const frogAnimation = document.querySelector(".frog-animation");
  const frogFrame = frogAnimation?.querySelector(".frog-animation__frame");
  const animationToggle = document.getElementById("animation-toggle");
  const introSection = document.getElementById("intro-section");
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let frogIsVisible = !("IntersectionObserver" in window);
  let frogFrameIndex = 0;
  let frogTimer = 0;
  const framePrefix = frogAnimation?.dataset.framePrefix;
  const frogFrames = framePrefix
    ? Array.from({ length: 5 }, (_, index) => {
        const frame = new Image();
        frame.src = new URL(`${framePrefix}${index}.png`, document.baseURI).href;
        return frame;
      })
    : [];

  const stopFrogAnimation = () => {
    window.clearInterval(frogTimer);
    frogTimer = 0;
  };
  const updateAnimationState = () => {
    const animationsEnabled = animationToggle?.checked ?? true;
    const animationsActive =
      animationsEnabled &&
      document.visibilityState === "visible" &&
      !prefersReducedMotion.matches;
    introSection?.classList.toggle("animations-paused", !animationsActive);

    if (
      !frogFrame ||
      !frogFrames.length ||
      !animationsActive ||
      !frogIsVisible
    ) {
      stopFrogAnimation();
      return;
    }

    if (!frogTimer) {
      frogTimer = window.setInterval(() => {
        frogFrameIndex = (frogFrameIndex + 1) % frogFrames.length;
        frogFrame.src = frogFrames[frogFrameIndex].src;
      }, 500);
    }
  };

  if (frogAnimation && "IntersectionObserver" in window) {
    const frogObserver = new IntersectionObserver(([entry]) => {
      frogIsVisible = entry.isIntersecting;
      updateAnimationState();
    });
    frogObserver.observe(frogAnimation);
  }

  if (animationToggle) {
    animationToggle.addEventListener("change", updateAnimationState);
  }
  document.addEventListener("visibilitychange", updateAnimationState);
  window.addEventListener("pagehide", stopFrogAnimation);
  window.addEventListener("pageshow", updateAnimationState);
  prefersReducedMotion.addEventListener("change", updateAnimationState);
  updateAnimationState();

  const correspondenceproject = document.getElementById("correspondenceproject");
  const reassigncasesproject = document.getElementById("reassigncasesproject");
  const decisionevaluationsproject = document.getElementById("decisionevaluationsproject");
  const hearingproject = document.getElementById("hearingproject");
  const designsystemproject = document.getElementById("designsystemproject");
  const jargonproject = document.getElementById("jargonproject");
  const datagenproject = document.getElementById("datagenproject");
  const onboardingproject = document.getElementById("onboardingproject");
  const xdappproject = document.getElementById("xdappproject");
  const scannerproject = document.getElementById("scannerproject");
  const reach4helpproject = document.getElementById("reach4helpproject");



  ProjectAnimation(reassigncasesproject);
  ProjectAnimation(correspondenceproject);
  ProjectAnimation(decisionevaluationsproject);
  ProjectAnimation(hearingproject);
  ProjectAnimation(designsystemproject);
  ProjectAnimation(jargonproject);
  ProjectAnimation(xdappproject);
  ProjectAnimation(datagenproject);
  ProjectAnimation(onboardingproject);
  ProjectAnimation(scannerproject);
  ProjectAnimation(reach4helpproject);

  const hobbyInventory = document.querySelector(".hobby-inventory");
  if (hobbyInventory) {
    const hobbyItems = hobbyInventory.querySelectorAll(".hobby-inventory__item");
    const descriptionTitle = hobbyInventory.querySelector(".hobby-inventory__description-title");
    const descriptionText = hobbyInventory.querySelector(".hobby-inventory__description-text");
    const descriptionAction = hobbyInventory.querySelector(".hobby-inventory__description-action");

    descriptionAction.addEventListener("click", () => {
      if (descriptionAction.dataset.link) {
        window.location.assign(descriptionAction.dataset.link);
      }
    });

    hobbyItems.forEach((item) => {
      item.addEventListener("click", () => {
        hobbyItems.forEach((hobbyItem) => hobbyItem.setAttribute("aria-pressed", "false"));
        item.setAttribute("aria-pressed", "true");
        descriptionTitle.textContent = item.querySelector(".hobby-inventory__item-name").textContent;
        descriptionText.textContent = item.dataset.description;
        descriptionAction.dataset.link = item.dataset.link || "";
        descriptionAction.hidden = !descriptionAction.dataset.link;
      });
    });
  }

});

function ProjectAnimation(projectname) {
  if (!projectname) return;

  projectname.addEventListener("mouseover", () => {
    projectname.classList.add('imganimationover');
    projectname.classList.remove('imganimationleave');
  });
  projectname.addEventListener("mouseleave", () => {
    projectname.classList.add('imganimationleave');
    projectname.classList.remove('imganimationover');
  });
}
