import { ref, onMounted, onUnmounted, nextTick } from "vue";

export interface ParallaxOptions {
  speed?: number;
  direction?: "up" | "down" | "left" | "right";
  trigger?: "scroll" | "hover" | "mousemove" | "on-load";
  offset?: number;
  bounds?: { min: number; max: number };
  easing?: "linear" | "ease" | "ease-in" | "ease-out" | "ease-in-out";
}

export interface ParallaxElement {
  element: HTMLElement;
  options: ParallaxOptions;
  id: string;
  onLoadApplied?: boolean;
}

export const useParallax = () => {
  const elements = ref<ParallaxElement[]>([]);
  const isScrolling = ref(false);
  const scrollY = ref(0);
  const mouseX = ref(0);
  const mouseY = ref(0);
  const windowHeight = ref(0);
  const windowWidth = ref(0);

  let rafId: number | null = null;
  let scrollTimeout: NodeJS.Timeout | null = null;

  // Initialize parallax system
  const init = () => {
    updateWindowDimensions();
    updateScrollPosition();
    bindEvents();
    requestAnimationFrame(updateParallax);
  };

  // Update window dimensions
  const updateWindowDimensions = () => {
    windowHeight.value = window.innerHeight;
    windowWidth.value = window.innerWidth;
  };

  // Update scroll position
  const updateScrollPosition = () => {
    scrollY.value = window.pageYOffset || document.documentElement.scrollTop;
  };

  // Bind event listeners
  const bindEvents = () => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", updateWindowDimensions, {
      passive: true,
    });
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
  };

  // Remove event listeners
  const unbindEvents = () => {
    window.removeEventListener("scroll", handleScroll);
    window.removeEventListener("resize", updateWindowDimensions);
    window.removeEventListener("mousemove", handleMouseMove);
  };

  // Handle scroll events
  const handleScroll = () => {
    isScrolling.value = true;
    updateScrollPosition();

    if (scrollTimeout) {
      clearTimeout(scrollTimeout);
    }

    scrollTimeout = setTimeout(() => {
      isScrolling.value = false;
    }, 150);
  };

  // Handle mouse movement
  const handleMouseMove = (event: MouseEvent) => {
    mouseX.value = event.clientX;
    mouseY.value = event.clientY;
  };

  // Register parallax element
  const registerElement = (
    element: HTMLElement,
    options: ParallaxOptions = {}
  ): string => {
    const id = `parallax-${Date.now()}-${Math.random()}`;

    const defaultOptions: ParallaxOptions = {
      speed: 0.5,
      direction: "up",
      trigger: "scroll",
      offset: 0,
      bounds: { min: -200, max: 200 },
      easing: "linear",
    };

    const mergedOptions = { ...defaultOptions, ...options };

    const parallaxElement: ParallaxElement = {
      element,
      options: mergedOptions,
      id,
      onLoadApplied: false,
    };

    elements.value.push(parallaxElement);

    // Apply on-load effects immediately if trigger is 'on-load'
    if (mergedOptions.trigger === "on-load") {
      applyOnLoadEffect(parallaxElement);
    }

    return id;
  };

  // Apply on-load effect immediately
  const applyOnLoadEffect = (parallaxElement: ParallaxElement) => {
    if (parallaxElement.onLoadApplied) return;

    const { element, options } = parallaxElement;
    const offset = calculateOffset(element, options);

    let transform = "";

    switch (options.direction) {
      case "up":
        transform = `translateY(${-offset}px)`;
        break;
      case "down":
        transform = `translateY(${offset}px)`;
        break;
      case "left":
        transform = `translateX(${-offset}px)`;
        break;
      case "right":
        transform = `translateX(${offset}px)`;
        break;
    }

    element.style.transform = transform;
    element.style.willChange = "transform";
    parallaxElement.onLoadApplied = true;
  };

  // Unregister parallax element
  const unregisterElement = (id: string) => {
    const index = elements.value.findIndex((el) => el.id === id);
    if (index > -1) {
      elements.value.splice(index, 1);
    }
  };

  // Calculate parallax offset
  const calculateOffset = (
    element: HTMLElement,
    options: ParallaxOptions
  ): number => {
    const rect = element.getBoundingClientRect();
    const elementTop = rect.top + scrollY.value;
    const elementHeight = rect.height;
    const viewportProgress =
      (scrollY.value - elementTop + windowHeight.value) /
      (windowHeight.value + elementHeight);

    let offset = 0;

    switch (options.trigger) {
      case "scroll":
        offset = (viewportProgress - 0.5) * (options.speed || 0.5) * 100;
        break;
      case "mousemove": {
        const centerX = windowWidth.value / 2;
        const centerY = windowHeight.value / 2;
        const deltaX = mouseX.value - centerX;
        const deltaY = mouseY.value - centerY;

        if (options.direction === "left" || options.direction === "right") {
          offset = deltaX * (options.speed || 0.5) * 0.1;
        } else {
          offset = deltaY * (options.speed || 0.5) * 0.1;
        }
        break;
      }
      case "on-load":
        // Apply immediate effect based on speed and direction
        offset = (options.speed || 0.5) * 50;
        break;
      case "hover": {
        // For hover, we'll check if the element is being hovered
        const isHovered = element.matches(":hover");
        offset = isHovered ? (options.speed || 0.5) * 30 : 0;
        break;
      }
    }

    // Apply bounds
    if (options.bounds) {
      offset = Math.max(
        options.bounds.min,
        Math.min(options.bounds.max, offset)
      );
    }

    return offset + (options.offset || 0);
  };

  // Update parallax transformations
  const updateParallax = () => {
    elements.value.forEach(({ element, options }) => {
      const offset = calculateOffset(element, options);

      let transform = "";

      switch (options.direction) {
        case "up":
          transform = `translateY(${-offset}px)`;
          break;
        case "down":
          transform = `translateY(${offset}px)`;
          break;
        case "left":
          transform = `translateX(${-offset}px)`;
          break;
        case "right":
          transform = `translateX(${offset}px)`;
          break;
      }

      element.style.transform = transform;
      element.style.willChange = "transform";
    });

    rafId = requestAnimationFrame(updateParallax);
  };

  // Reveal elements on scroll
  const revealOnScroll = (threshold = 0.4) => {
    const elements = document.querySelectorAll(
      ".reveal-up, .reveal-left, .reveal-right, .reveal-scale"
    );

    elements.forEach((element) => {
      const rect = element.getBoundingClientRect();
      const elementTop = rect.top;
      const elementHeight = rect.height;
      const triggerPoint = windowHeight.value * (1 - threshold);

      if (elementTop < triggerPoint && elementTop + elementHeight > 0) {
        element.classList.add("is-revealed");
      }
    });
  };

  // Apply on-load effects to elements with on-load classes
  const applyOnLoadClasses = () => {
    const onLoadElements = document.querySelectorAll(
      ".onload-fade-in, .onload-slide-up, .onload-slide-down, .onload-slide-left, .onload-slide-right, .onload-scale, .onload-rotate"
    );

    onLoadElements.forEach((element) => {
      const htmlElement = element as HTMLElement;

      // Add the base on-load class to trigger CSS animations
      htmlElement.classList.add("is-loaded");

      // Apply specific transform effects based on class
      if (htmlElement.classList.contains("onload-fade-in")) {
        htmlElement.style.opacity = "1";
      }

      if (htmlElement.classList.contains("onload-slide-up")) {
        htmlElement.style.transform = "translateY(0)";
      }

      if (htmlElement.classList.contains("onload-slide-down")) {
        htmlElement.style.transform = "translateY(0)";
      }

      if (htmlElement.classList.contains("onload-slide-left")) {
        htmlElement.style.transform = "translateX(0)";
      }

      if (htmlElement.classList.contains("onload-slide-right")) {
        htmlElement.style.transform = "translateX(0)";
      }

      if (htmlElement.classList.contains("onload-scale")) {
        htmlElement.style.transform = "scale(1)";
      }

      if (htmlElement.classList.contains("onload-rotate")) {
        htmlElement.style.transform = "rotate(0deg)";
      }
    });
  };

  // Deep scroll effects
  const updateDeepScroll = () => {
    const deepScrollElements = document.querySelectorAll(".deep-scroll");

    deepScrollElements.forEach((element) => {
      const htmlElement = element as HTMLElement;
      const rect = htmlElement.getBoundingClientRect();
      const elementTop = rect.top;
      const elementHeight = rect.height;
      const scrollProgress = Math.max(
        0,
        Math.min(
          1,
          (windowHeight.value - elementTop) /
            (windowHeight.value + elementHeight)
        )
      );

      const offset = scrollProgress * 50;
      const contentOffset = scrollProgress * 25;

      htmlElement.style.setProperty("--deep-scroll-offset", `${offset}px`);
      htmlElement.style.setProperty(
        "--deep-scroll-content-offset",
        `${contentOffset}px`
      );
    });
  };

  // Update ecosystem parallax
  const updateEcosystemParallax = () => {
    const ecosystemElements = document.querySelectorAll(
      ".ecosystem-card-parallax"
    );

    ecosystemElements.forEach((element, index) => {
      const htmlElement = element as HTMLElement;
      const rect = htmlElement.getBoundingClientRect();
      const elementTop = rect.top;
      const elementHeight = rect.height;
      const scrollProgress = Math.max(
        0,
        Math.min(
          1,
          (windowHeight.value - elementTop) /
            (windowHeight.value + elementHeight)
        )
      );

      const offset =
        Math.sin(scrollProgress * Math.PI) * 20 * (index % 2 === 0 ? 1 : -1);

      htmlElement.style.setProperty("--card-parallax-offset", `${offset}px`);
    });
  };

  // Text parallax effects
  const updateTextParallax = () => {
    const textElements = document.querySelectorAll(".text-parallax");

    textElements.forEach((element) => {
      const htmlElement = element as HTMLElement;
      const rect = htmlElement.getBoundingClientRect();
      const elementTop = rect.top;
      const elementHeight = rect.height;
      const scrollProgress = Math.max(
        0,
        Math.min(
          1,
          (windowHeight.value - elementTop) /
            (windowHeight.value + elementHeight)
        )
      );

      const offset = (scrollProgress - 0.5) * 30;

      htmlElement.style.setProperty("--text-parallax-offset", `${offset}px`);
    });
  };

  // Cursor follow effect
  const initCursorFollow = () => {
    const cursor = document.createElement("div");
    cursor.className = "cursor-follow";
    document.body.appendChild(cursor);

    document.addEventListener("mousemove", (e) => {
      cursor.style.transform = `translate(${e.clientX - 10}px, ${e.clientY - 10}px)`;
    });
  };

  // Magnetic effect
  const initMagneticElements = () => {
    const magneticElements = document.querySelectorAll(".magnetic-element");

    magneticElements.forEach((element) => {
      const htmlElement = element as HTMLElement;
      htmlElement.addEventListener("mouseenter", () => {
        htmlElement.style.transform = "scale(1.05)";
      });

      htmlElement.addEventListener("mouseleave", () => {
        htmlElement.style.transform = "scale(1)";
      });

      htmlElement.addEventListener("mousemove", (e) => {
        const rect = htmlElement.getBoundingClientRect();
        const mouseEvent = e as MouseEvent;
        const x = mouseEvent.clientX - rect.left - rect.width / 2;
        const y = mouseEvent.clientY - rect.top - rect.height / 2;

        htmlElement.style.transform = `translate(${x * 0.1}px, ${y * 0.1}px) scale(1.05)`;
      });
    });
  };

  // Main update function
  const update = () => {
    revealOnScroll();
    updateDeepScroll();
    updateEcosystemParallax();
    updateTextParallax();
  };

  // Initialize when component mounts
  onMounted(async () => {
    await nextTick();
    init();
    initCursorFollow();
    initMagneticElements();
    applyOnLoadClasses(); // Apply on-load classes on mount

    // Add scroll listener for reveal effects
    window.addEventListener("scroll", update, { passive: true });
  });

  // Cleanup when component unmounts
  onUnmounted(() => {
    unbindEvents();
    if (rafId) {
      cancelAnimationFrame(rafId);
    }
    if (scrollTimeout) {
      clearTimeout(scrollTimeout);
    }
    window.removeEventListener("scroll", update);

    // Remove cursor follow element
    const cursor = document.querySelector(".cursor-follow");
    if (cursor) {
      cursor.remove();
    }
  });

  return {
    // State
    elements,
    isScrolling,
    scrollY,
    mouseX,
    mouseY,
    windowHeight,
    windowWidth,

    // Methods
    registerElement,
    unregisterElement,
    applyOnLoadEffect,
    applyOnLoadClasses,
    revealOnScroll,
    updateDeepScroll,
    updateEcosystemParallax,
    updateTextParallax,
    initCursorFollow,
    initMagneticElements,
    update,
  };
};
