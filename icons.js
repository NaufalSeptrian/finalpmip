/**
 * UR WORLD - Icons Loader (FIXED - Complete Icons)
 * Memuat sprite ikon SVG ke semua halaman
 */

(function() {
    'use strict';
    
    // Cek apakah ikon sudah ada
    if (document.querySelector('.svg-icons')) {
        console.log('Icons already loaded');
        return;
    }
    
    // DEFINISI LENGKAP SEMUA IKON
    const SVG_ICONS = `
<svg class="svg-icons" style="display: none;" xmlns="http://www.w3.org/2000/svg">
    <defs>
        <!-- Navigation & UI Icons -->
        <symbol id="icon-home" viewBox="0 0 24 24" fill="none">
            <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            <polyline points="9 22 9 12 15 12 15 22" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        </symbol>

        <symbol id="icon-arrow-left" viewBox="0 0 24 24" fill="none">
            <line x1="19" y1="12" x2="5" y2="12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
            <polyline points="12 19 5 12 12 5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        </symbol>

        <symbol id="icon-arrow-right" viewBox="0 0 24 24" fill="none">
            <line x1="5" y1="12" x2="19" y2="12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
            <polyline points="12 5 19 12 12 19" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        </symbol>

        <symbol id="icon-menu" viewBox="0 0 24 24" fill="none">
            <line x1="3" y1="12" x2="21" y2="12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
            <line x1="3" y1="6" x2="21" y2="6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
            <line x1="3" y1="18" x2="21" y2="18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
        </symbol>

        <symbol id="icon-close" viewBox="0 0 24 24" fill="none">
            <line x1="18" y1="6" x2="6" y2="18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
            <line x1="6" y1="6" x2="18" y2="18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
        </symbol>

        <!-- User & Profile Icons -->
        <symbol id="icon-user" viewBox="0 0 24 24" fill="none">
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            <circle cx="12" cy="7" r="4" stroke="currentColor" stroke-width="2"/>
        </symbol>

        <symbol id="icon-camera" viewBox="0 0 24 24" fill="none">
            <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            <circle cx="12" cy="13" r="4" stroke="currentColor" stroke-width="2"/>
        </symbol>

        <!-- Subject Icons -->
        <symbol id="icon-atom" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="1" fill="currentColor"/>
            <ellipse cx="12" cy="12" rx="10" ry="3" stroke="currentColor" stroke-width="2"/>
            <ellipse cx="12" cy="12" rx="3" ry="10" stroke="currentColor" stroke-width="2" transform="rotate(60 12 12)"/>
            <ellipse cx="12" cy="12" rx="3" ry="10" stroke="currentColor" stroke-width="2" transform="rotate(120 12 12)"/>
        </symbol>

        <symbol id="icon-dna" viewBox="0 0 24 24" fill="none">
            <path d="M2 15c3.3 0 6-2.7 6-6v-2c0-3.3 2.7-6 6-6s6 2.7 6 6v2c0 3.3 2.7 6 6 6M2 9c3.3 0 6 2.7 6 6v2c0 3.3 2.7 6 6 6s6-2.7 6-6v-2c0-3.3 2.7-6 6-6" stroke="currentColor" stroke-width="2"/>
            <path d="M8 15h8M8 9h8" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
        </symbol>

        <!-- Module Icons -->
        <symbol id="icon-book" viewBox="0 0 24 24" fill="none">
            <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        </symbol>

        <symbol id="icon-book-open" viewBox="0 0 24 24" fill="none">
            <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        </symbol>

        <symbol id="icon-clipboard" viewBox="0 0 24 24" fill="none">
            <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            <rect x="8" y="2" width="8" height="4" rx="1" ry="1" stroke="currentColor" stroke-width="2"/>
        </symbol>

        <!-- Quiz & Progress Icons -->
        <symbol id="icon-check-circle" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2"/>
            <path d="M9 12l2 2 4-4" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        </symbol>

        <symbol id="icon-check" viewBox="0 0 24 24" fill="none">
            <polyline points="20 6 9 17 4 12" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        </symbol>

        <symbol id="icon-x-circle" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2"/>
            <line x1="15" y1="9" x2="9" y2="15" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
            <line x1="9" y1="9" x2="15" y2="15" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
        </symbol>

        <!-- Achievement & Stats Icons -->
        <symbol id="icon-award" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="8" r="7" stroke="currentColor" stroke-width="2"/>
            <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        </symbol>

        <symbol id="icon-trophy" viewBox="0 0 24 24" fill="none">
            <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6M18 9h1.5a2.5 2.5 0 0 0 0-5H18" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M6 9h12v3a6 6 0 0 1-12 0z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M8 22h8M12 19v3" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
        </symbol>

        <symbol id="icon-star" viewBox="0 0 24 24" fill="none">
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        </symbol>

        <symbol id="icon-target" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2"/>
            <circle cx="12" cy="12" r="6" stroke="currentColor" stroke-width="2"/>
            <circle cx="12" cy="12" r="2" stroke="currentColor" stroke-width="2"/>
        </symbol>

        <symbol id="icon-trending-up" viewBox="0 0 24 24" fill="none">
            <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            <polyline points="17 6 23 6 23 12" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        </symbol>

        <symbol id="icon-zap" viewBox="0 0 24 24" fill="none">
            <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        </symbol>

        <symbol id="icon-brain" viewBox="0 0 24 24" fill="none">
            <path d="M9.5 2a2.5 2.5 0 0 1 5 0c0 1.5-.5 2.5-1 3.5 1 1 1.5 2 1.5 4.5v2c0 2-2 3-4 3s-4-1-4-3v-2c0-2.5.5-3.5 1.5-4.5-.5-1-1-2-1-3.5z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M12 2v20" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
        </symbol>

        <!-- Settings Icons -->
        <symbol id="icon-settings" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="3" stroke="currentColor" stroke-width="2"/>
            <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" stroke="currentColor" stroke-width="2"/>
        </symbol>

        <symbol id="icon-log-out" viewBox="0 0 24 24" fill="none">
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        </symbol>

        <symbol id="icon-edit" viewBox="0 0 24 24" fill="none">
            <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        </symbol>
    </defs>
</svg>
`;

    // Load icons on DOM ready
    function loadIcons() {
        // Double check
        if (document.querySelector('.svg-icons')) {
            console.log('Icons sprite already exists');
            return;
        }
        
        // Create container
        const div = document.createElement('div');
        div.innerHTML = SVG_ICONS.trim();
        
        // Insert at start of body
        if (document.body) {
            document.body.insertBefore(div.firstChild, document.body.firstChild);
            console.log('%c✓ UR WORLD Icons Loaded Successfully', 'color: #22c55e; font-weight: bold; font-size: 12px;');
            
            // Verify icons loaded
            const iconSprite = document.querySelector('.svg-icons');
            if (iconSprite) {
                const symbolCount = iconSprite.querySelectorAll('symbol').length;
                console.log(`%c✓ ${symbolCount} icons available`, 'color: #3b82f6; font-size: 11px;');
            }
        } else {
            console.error('Body not found, retrying...');
            setTimeout(loadIcons, 100);
        }
    }

    // Load based on document state
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', loadIcons);
    } else {
        loadIcons();
    }

})();