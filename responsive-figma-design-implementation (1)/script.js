/**
 * ============================================
 * GUSHWORK ASSIGNMENT - SCRIPT.JS
 * Premium HDPE Pipes Landing Page
 * ============================================
 * 
 * Table of Contents:
 * 1. Sticky Header Functionality
 * 2. Mobile Menu Toggle
 * 3. Image Carousel with Zoom
 * 4. Versatile Applications Carousel
 * 5. Testimonials Carousel
 * 6. FAQ Accordion
 * 7. Manufacturing Process Steps
 * 8. Smooth Scroll for Anchor Links
 * ============================================
 */

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {

  /**
   * ============================================
   * 1. STICKY HEADER FUNCTIONALITY
   * ============================================
   * - Appears when scrolling past the first fold (hero section)
   * - Disappears when scrolling back up
   * - Uses smooth CSS transitions for animation
   * - Implements requestAnimationFrame for performance
   */
  (function initStickyHeader() {
    const stickyHeader = document.getElementById('stickyHeader');
    const heroSection = document.querySelector('.hero-section');
    
    // Exit if elements don't exist
    if (!stickyHeader || !heroSection) return;
    
    let lastScrollY = 0;
    let ticking = false;

    /**
     * Handle scroll behavior for sticky header
     * Shows header when scrolling down past hero
     * Hides header when scrolling up
     */
    function handleStickyHeader() {
      const currentScrollY = window.scrollY;
      // Get the bottom position of the hero section (first fold)
      const heroBottom = heroSection.offsetTop + heroSection.offsetHeight;

      if (currentScrollY > heroBottom) {
        // Past first fold: show sticky header only if scrolling down
        if (currentScrollY > lastScrollY) {
          // Scrolling down - show sticky header
          stickyHeader.classList.add('visible');
        } else {
          // Scrolling up - hide sticky header
          stickyHeader.classList.remove('visible');
        }
      } else {
        // Before or within the first fold - always hide sticky header
        stickyHeader.classList.remove('visible');
      }

      lastScrollY = currentScrollY;
      ticking = false;
    }

    // Use requestAnimationFrame for smooth performance
    window.addEventListener('scroll', function() {
      if (!ticking) {
        window.requestAnimationFrame(handleStickyHeader);
        ticking = true;
      }
    });
  })();


  /**
   * ============================================
   * 2. MOBILE MENU TOGGLE
   * ============================================
   * - Hamburger menu animation
   * - Shows/hides mobile navigation
   * - Closes menu when a link is clicked
   */
  (function initMobileMenu() {
    const mobileBtn = document.getElementById('mobileMenuBtn');
    const navLinks = document.getElementById('navLinks');
    
    if (!mobileBtn || !navLinks) return;

    // Toggle mobile menu on button click
    mobileBtn.addEventListener('click', function() {
      this.classList.toggle('active');
      navLinks.classList.toggle('open');
    });

    // Close menu when a navigation link is clicked
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        mobileBtn.classList.remove('active');
        navLinks.classList.remove('open');
      });
    });
  })();


  /**
   * ============================================
   * 3. IMAGE CAROUSEL WITH ZOOM FUNCTIONALITY
   * ============================================
   * - Navigate between product images using arrows or thumbnails
   * - Keyboard navigation support (left/right arrows)
   * - Hover zoom with lens indicator and magnified preview panel
   * - Zoom only active on desktop (>1080px)
   */
  (function initImageCarousel() {
    const carouselMain = document.getElementById('carouselMain');
    const zoomLens = document.getElementById('zoomLens');
    const zoomPreview = document.getElementById('zoomPreview');
    const zoomImage = document.getElementById('zoomImage');
    const prevBtn = document.getElementById('carouselPrev');
    const nextBtn = document.getElementById('carouselNext');
    
    if (!carouselMain) return;
    
    const images = carouselMain.querySelectorAll('.carousel-image');
    const thumbs = document.querySelectorAll('.carousel-thumb');
    
    let currentIndex = 0;
    const totalImages = images.length;

    // Zoom configuration
    const ZOOM_FACTOR = 2.5;  // Magnification level
    const LENS_SIZE = 150;    // Size of the lens in pixels

    /**
     * Switch to a specific image by index
     * @param {number} index - The image index to display
     */
    function goToImage(index) {
      // Wrap around for infinite loop effect
      if (index < 0) index = totalImages - 1;
      if (index >= totalImages) index = 0;

      // Update main images visibility
      images.forEach((img, i) => {
        if (i === index) {
          img.classList.remove('hidden');
          img.classList.add('active');
        } else {
          img.classList.add('hidden');
          img.classList.remove('active');
        }
      });

      // Update thumbnail active states
      thumbs.forEach((thumb, i) => {
        thumb.classList.toggle('active', i === index);
      });

      currentIndex = index;

      // Update zoom image source for the new image
      if (zoomImage) {
        zoomImage.src = images[currentIndex].src;
      }
    }

    // Arrow navigation event listeners
    if (prevBtn) {
      prevBtn.addEventListener('click', () => goToImage(currentIndex - 1));
    }
    if (nextBtn) {
      nextBtn.addEventListener('click', () => goToImage(currentIndex + 1));
    }

    // Thumbnail click navigation
    thumbs.forEach(thumb => {
      thumb.addEventListener('click', function() {
        goToImage(parseInt(this.dataset.index));
      });
      
      // Keyboard support for thumbnails (Enter/Space)
      thumb.addEventListener('keydown', function(e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          goToImage(parseInt(this.dataset.index));
        }
      });
    });

    // Keyboard navigation (left/right arrows) - only when carousel is focused
    document.addEventListener('keydown', function(e) {
      // Check if focus is within carousel area
      const isCarouselFocused = carouselMain.contains(document.activeElement) || 
                                 document.activeElement.classList.contains('carousel-thumb');
      
      if (isCarouselFocused) {
        if (e.key === 'ArrowLeft') {
          e.preventDefault();
          goToImage(currentIndex - 1);
        }
        if (e.key === 'ArrowRight') {
          e.preventDefault();
          goToImage(currentIndex + 1);
        }
      }
    });

    /**
     * Update ARIA attributes for thumbnails
     */
    function updateThumbAria() {
      thumbs.forEach((thumb, i) => {
        thumb.setAttribute('aria-selected', i === currentIndex ? 'true' : 'false');
      });
    }

    /**
     * ZOOM ON HOVER
     * Shows a lens overlay on the main image and a zoomed preview panel
     * Only active on desktop screens (width >= 1080px)
     */
    function handleMouseMove(e) {
      // Only show zoom on desktop
      if (window.innerWidth < 1080) return;
      if (!zoomLens || !zoomPreview || !zoomImage) return;

      const rect = carouselMain.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      // Check if mouse is within bounds
      const halfLens = LENS_SIZE / 2;
      if (x < 0 || y < 0 || x > rect.width || y > rect.height) {
        zoomLens.style.display = 'none';
        zoomPreview.style.display = 'none';
        return;
      }

      // Show lens and preview
      zoomLens.style.display = 'block';
      zoomPreview.style.display = 'block';

      // Position the lens (clamped to image boundaries)
      let lensX = Math.max(0, Math.min(x - halfLens, rect.width - LENS_SIZE));
      let lensY = Math.max(0, Math.min(y - halfLens, rect.height - LENS_SIZE));
      zoomLens.style.left = lensX + 'px';
      zoomLens.style.top = lensY + 'px';

      // Calculate zoom preview image dimensions
      const zoomWidth = rect.width * ZOOM_FACTOR;
      const zoomHeight = rect.height * ZOOM_FACTOR;
      zoomImage.style.width = zoomWidth + 'px';
      zoomImage.style.height = zoomHeight + 'px';

      // Position the zoomed image based on lens position
      const ratioX = (lensX + halfLens) / rect.width;
      const ratioY = (lensY + halfLens) / rect.height;
      const previewRect = zoomPreview.getBoundingClientRect();
      zoomImage.style.left = -(ratioX * zoomWidth - previewRect.width / 2) + 'px';
      zoomImage.style.top = -(ratioY * zoomHeight - previewRect.height / 2) + 'px';
    }

    /**
     * Hide zoom elements when mouse leaves the carousel
     */
    function handleMouseLeave() {
      if (zoomLens) zoomLens.style.display = 'none';
      if (zoomPreview) zoomPreview.style.display = 'none';
    }

    // Attach zoom event listeners
    carouselMain.addEventListener('mousemove', handleMouseMove);
    carouselMain.addEventListener('mouseleave', handleMouseLeave);

    // Initialize zoom image with first image source
    if (zoomImage && images[0]) {
      zoomImage.src = images[0].src;
    }
  })();


  /**
   * ============================================
   * 4. VERSATILE APPLICATIONS CAROUSEL
   * ============================================
   * - Horizontal scrolling carousel
   * - Navigation buttons for prev/next
   * - Smooth scroll behavior
   */
  (function initVersatileCarousel() {
    const carousel = document.getElementById('versatileCarousel');
    const prevBtn = document.getElementById('versatilePrev');
    const nextBtn = document.getElementById('versatileNext');
    
    if (!carousel || !prevBtn || !nextBtn) return;
    
    const scrollAmount = 324; // Card width (300px) + gap (24px)

    prevBtn.addEventListener('click', () => {
      carousel.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
    });

    nextBtn.addEventListener('click', () => {
      carousel.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    });
  })();


  /**
   * ============================================
   * 5. TESTIMONIALS CAROUSEL
   * ============================================
   * - Horizontal scrolling carousel for testimonial cards
   * - Navigation buttons for prev/next
   */
  (function initTestimonialsCarousel() {
    const carousel = document.getElementById('testimonialsCarousel');
    const prevBtn = document.getElementById('testimonialPrev');
    const nextBtn = document.getElementById('testimonialNext');
    
    if (!carousel || !prevBtn || !nextBtn) return;
    
    const scrollAmount = 384; // Card width (360px) + gap (24px)

    prevBtn.addEventListener('click', () => {
      carousel.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
    });

    nextBtn.addEventListener('click', () => {
      carousel.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    });
  })();


  /**
   * ============================================
   * 6. FAQ ACCORDION
   * ============================================
   * - Expandable/collapsible FAQ items
   * - Only one item open at a time (accordion behavior)
   * - Smooth max-height animation
   * - ARIA accessibility support
   */
  (function initFaqAccordion() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    if (!faqItems.length) return;

    faqItems.forEach(item => {
      const question = item.querySelector('.faq-question');
      
      if (!question) return;

      question.addEventListener('click', function() {
        const isOpen = item.classList.contains('open');

        // Close all other items (accordion behavior)
        faqItems.forEach(i => i.classList.remove('open'));

        // Toggle the clicked item
        if (!isOpen) {
          item.classList.add('open');
        }

        // Update aria-expanded for accessibility
        question.setAttribute('aria-expanded', !isOpen);
      });
      
      // Keyboard support: Enter/Space to toggle
      question.addEventListener('keydown', function(e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          this.click();
        }
      });
    });
  })();


  /**
   * ============================================
   * 7. MANUFACTURING PROCESS STEPS
   * ============================================
   * - Interactive step selection
   * - Updates the process image based on selected step
   * - Smooth fade transition for image change
   */
  (function initProcessSteps() {
    const steps = document.querySelectorAll('.process-step');
    const processImage = document.getElementById('processImage');
    
    if (!steps.length || !processImage) return;
    
    // Images for each manufacturing step
    const processImages = [
      'https://images.unsplash.com/photo-1581091226033-d5c48150dbaa?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1590846083693-f23fdede3a7e?w=800&h=600&fit=crop'
    ];

    // Add CSS transition for fade effect
    processImage.style.transition = 'opacity 0.3s ease';

    steps.forEach(step => {
      step.addEventListener('click', function() {
        const index = parseInt(this.dataset.step);

        // Update active step styling
        steps.forEach(s => s.classList.remove('active'));
        this.classList.add('active');

        // Update image with fade effect
        processImage.style.opacity = '0';
        setTimeout(() => {
          processImage.src = processImages[index];
          processImage.style.opacity = '1';
        }, 200);
      });
    });
  })();


  /**
   * ============================================
   * 8. SMOOTH SCROLL FOR ANCHOR LINKS
   * ============================================
   * - Smooth scrolling to sections when clicking nav links
   * - Works for all links starting with #
   */
  (function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function(e) {
        const targetId = this.getAttribute('href');
        
        // Skip if it's just "#"
        if (targetId === '#') return;

        e.preventDefault();
        const target = document.querySelector(targetId);
        
        if (target) {
          target.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
        }
      });
    });
  })();

});
