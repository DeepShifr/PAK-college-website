(function() {
    const currentPath = window.location.pathname;
    const allTabs = document.querySelectorAll(".tabs-row .tab-link");
    if (allTabs.length) {
        let hasActive = false;
        for (let tab of allTabs) {
            const href = tab.getAttribute("href");
            if (href && (currentPath === href || (currentPath === "/" && href === "/home"))) {
                tab.classList.add("active");
                hasActive = true;
                break;
            }
            if (href && currentPath.startsWith(href) && href !== "/") {
                tab.classList.add("active");
                hasActive = true;
                break;
            }
        }
        if (!hasActive && !document.querySelector(".tabs-row .active")) {
            const homeLink = document.querySelector('.tabs-row a[href="/home"]');
            if (homeLink) homeLink.classList.add("active");
        }
    }

    const menuList = document.getElementById("mobileMenuList");

    function buildMobileMenu() {
        if (!menuList) return;
        const originalLinks = document.querySelectorAll(".tabs-row .tab-link");
        if (!originalLinks.length) return;
        menuList.innerHTML = "";
        originalLinks.forEach((link) => {
            const clone = link.cloneNode(true);
            clone.style.cssText = "";
            menuList.appendChild(clone);
        });
        const mobileLinks = menuList.querySelectorAll(".tab-link");
        originalLinks.forEach((orig, idx) => {
            if (mobileLinks[idx]) {
                if (orig.classList.contains("active"))
                    mobileLinks[idx].classList.add("active");
                else mobileLinks[idx].classList.remove("active");
            }
        });
    }

    const blueTopBar = document.getElementById("blueTopBar");
    const contentArea = document.getElementById("contentArea");
    const menuContainer = document.getElementById("mobileMenuContainer");
    const burgerBtn = document.getElementById("burgerMenuBtn");
    let isMobileMenuOpen = false;

    function updateMenuPosition() {
        if (!blueTopBar) return;
        const headerHeight = blueTopBar.offsetHeight;
        document.documentElement.style.setProperty("--mobile-menu-top", headerHeight + "px");
        if (menuContainer)
            menuContainer.style.setProperty("--mobile-menu-top", headerHeight + "px");
    }

    function openMobileMenu() {
        if (!menuContainer) return;
        updateMenuPosition();
        menuContainer.classList.add("active");
        isMobileMenuOpen = true;
        if (burgerBtn && window.innerWidth <= 768)
            burgerBtn.classList.add("active-burger");
    }

    function closeMobileMenu() {
        if (!menuContainer) return;
        menuContainer.classList.remove("active");
        isMobileMenuOpen = false;
        if (burgerBtn) burgerBtn.classList.remove("active-burger");
    }

    function toggleMobileMenu(e) {
        if (window.innerWidth > 768) return;
        e.stopPropagation();
        if (isMobileMenuOpen) closeMobileMenu();
        else openMobileMenu();
    }

    if (menuList) {
        menuList.addEventListener("click", (e) => {
            if (e.target.closest(".tab-link")) closeMobileMenu();
        });
    }

    document.addEventListener("click", function(e) {
        if (window.innerWidth > 768) return;
        if (isMobileMenuOpen) {
            const isClickOnBurger = burgerBtn && burgerBtn.contains(e.target);
            const isClickInMenu = menuContainer && menuContainer.contains(e.target);
            if (!isClickOnBurger && !isClickInMenu) closeMobileMenu();
        }
    });

    if (burgerBtn) burgerBtn.addEventListener("click", toggleMobileMenu);

    window.addEventListener("resize", () => {
        if (window.innerWidth > 768 && isMobileMenuOpen) closeMobileMenu();
        updateMenuPosition();
        updateContentMargin();
    });

    window.addEventListener("scroll", () => {
        updateMenuPosition();
        handleScrollCompact();
    });

    let scrollThreshold = 20;
    let isCompactMode = false;

    function handleScrollCompact() {
        const scrollY = window.scrollY || window.pageYOffset;
        const shouldBeCompact = scrollY > scrollThreshold;
        if (shouldBeCompact && !isCompactMode) {
            blueTopBar.classList.add("is-compact");
            isCompactMode = true;
            if (isMobileMenuOpen) updateMenuPosition();
        } else if (!shouldBeCompact && isCompactMode) {
            blueTopBar.classList.remove("is-compact");
            isCompactMode = false;
            if (isMobileMenuOpen) updateMenuPosition();
        }
    }

    function updateContentMargin() {
        if (contentArea && blueTopBar) {
            const headerHeight = blueTopBar.offsetHeight;
            contentArea.style.marginTop = headerHeight + 18 + "px";
        }
    }

    window.addEventListener("load", function() {
        buildMobileMenu();
        updateMenuPosition();
        updateContentMargin();
        if (window.scrollY > scrollThreshold && !isCompactMode) {
            blueTopBar.classList.add("is-compact");
            isCompactMode = true;
        } else if (window.scrollY <= scrollThreshold && isCompactMode) {
            blueTopBar.classList.remove("is-compact");
            isCompactMode = false;
        }
    });

    const logoImg = document.getElementById("mainLogo");
    if (logoImg) {
        logoImg.addEventListener("error", function() {
            this.onerror = null;
            this.src = "https://placehold.co/400x200?text=PAK";
        });
    }

    const themeToggle = document.getElementById("themeToggle");
    const mobileThemeToggle = document.getElementById("mobileThemeToggle");
    const body = document.body;

    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") {
        body.classList.add("dark-theme");
        if (themeToggle) themeToggle.checked = true;
    }

    function toggleTheme(checked) {
        if (checked) {
            body.classList.add("dark-theme");
            localStorage.setItem("theme", "dark");
        } else {
            body.classList.remove("dark-theme");
            localStorage.setItem("theme", "light");
        }
        if (themeToggle) themeToggle.checked = checked;
    }

    if (themeToggle) {
        themeToggle.addEventListener("change", function() {
            toggleTheme(this.checked);
        });
    }

    if (mobileThemeToggle) {
        mobileThemeToggle.addEventListener("click", function() {
            const isDark = body.classList.contains("dark-theme");
            toggleTheme(!isDark);
        });
    }

    (function initNewYearTheme() {
        const now = new Date();
        const month = now.getMonth();
        const day = now.getDate();

        const isDecember = month === 11 && day >= 1;
        const isJanuary  = month === 0  && day <= 29;
        const isNewYearPeriod = isDecember || isJanuary;

        const isDesktop = window.matchMedia("(min-width: 1024px)").matches;
        if (!isNewYearPeriod || !isDesktop) return;

        const overlay = document.createElement("div");
        overlay.className = "ny-overlay";
        overlay.setAttribute("aria-hidden", "true");

        const colors = ["red", "yellow", "blue", "green", "pink"];
        const garland = document.createElement("div");
        garland.className = "ny-garland";

        const strand = document.createElement("div");
        strand.className = "ny-garland-strand";
        strand.innerHTML =
            '<svg viewBox="0 0 1000 30" preserveAspectRatio="none">' +
            '<path d="M0,4 Q125,26 250,4 T500,4 T750,4 T1000,4" ' +
            'fill="none" stroke="#1a2a3a" stroke-width="2"/>' +
            '</svg>';
        garland.appendChild(strand);

        const bulbCount = 24;
        for (let i = 0; i < bulbCount; i++) {
            const t = (i + 0.5) / bulbCount;
            const x = t * 100;
            const y = 4 + Math.sin(t * Math.PI * 4) * 8 + 8;
            const bulb = document.createElement("span");
            bulb.className = "ny-bulb " + colors[i % colors.length];
            bulb.style.left = x + "%";
            bulb.style.top = y + "px";
            bulb.style.animationDelay = (Math.random() * 3).toFixed(2) + "s";
            bulb.style.animationDuration = (2.4 + Math.random() * 1.6).toFixed(2) + "s";
            garland.appendChild(bulb);
        }
        overlay.appendChild(garland);

        const FLAKE_COUNT = 30;
        const symbols = ["❄", "❅", "❆", "•"];
        for (let i = 0; i < FLAKE_COUNT; i++) {
            const flake = document.createElement("span");
            flake.className = "ny-snowflake";
            flake.textContent = symbols[Math.floor(Math.random() * symbols.length)];

            const size = 10 + Math.random() * 16;
            const left = Math.random() * 100;
            const duration = 8 + Math.random() * 12;
            const delay = -Math.random() * 20;
            const drift = (Math.random() * 120 - 60);

            flake.style.left = left + "vw";
            flake.style.fontSize = size + "px";
            flake.style.animationDuration = duration + "s";
            flake.style.animationDelay = delay + "s";
            flake.style.setProperty("--ny-drift", drift + "px");
            flake.style.opacity = (0.55 + Math.random() * 0.4).toFixed(2);

            overlay.appendChild(flake);
        }

        document.body.appendChild(overlay);
    })();

    const asciiArt = `
                                                       %=.. .-*%
                                                     %-         *
                                                    %.     =% .=*#
                                                    -         ====#
                                                   %:    .:=++*====#
                                                   =.   ..=    @=-#%
                                                   .=    .=   %+::-#@
                                                    *.   .:* %*----=+@
                                                     +    .:#=-=+++=-*
                                                      .    .=-:::::::*
                                                       #    *::::::::+
                           @==*%                 @@@@@  =  =+:======:=%
                           @-    =--==*+++==:.           .=:::::---::::=%
                            *:   =:.                     :+-:::::::::::-%
                            =::   .#+         .       .         :==*==%
                            #:..   =:..          :.:.            .-=#
                             %-..    +-:..            ......     .:+%
                              %+..     =-:..........:=#:.-:     ..-#
                              %=....      .=+++++++::+:=-.     .:.*
                                =.:...                       ..::+#
                                 *:::.:.                   ....:#@
                                   *-:=:.          ..  .:.::::-@
                                      ##.         .+..::.:.:*
                                        #.       :*:.:--#%%
                                         %-....:*-...:+@
                                           ###@    *+#
                                           #+*@    #+*
                                           %**@    *+*
                                           #+=@    #==@
                                           %+=#     +=**#*%
                                           *=====+% *=====*#
                                          *==+===*  #% #*++#
                                         @#
            `;
    console.log(asciiArt);
})();
