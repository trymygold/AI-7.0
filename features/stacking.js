/* features/stacking.js - Multi-Item / Stack Mode Plugin */

window.JewelsStacking = (function() {
    
    let isInitialized = false;

    function init() {
        if (isInitialized) return;

        // 1. Create the Toggle Button
        const container = document.querySelector('.controls-panel');
        const pillGroup = document.getElementById('jewelry-mode');
        
        if (container && pillGroup) {
            const stackBtn = document.createElement('button');
            stackBtn.id = "stacking-btn";
            stackBtn.className = "pill";
            stackBtn.innerHTML = "♾️ Mix & Match";
            stackBtn.style.marginBottom = "10px";
            stackBtn.style.border = "1px solid #d4af37";
            
            stackBtn.onclick = toggleStacking;

            // Insert it before the category pills
            container.insertBefore(stackBtn, pillGroup);
        }

        isInitialized = true;
        console.log("Jewels-Ai: Stacking Module Loaded");
    }

    function toggleStacking() {
        // Toggle global state
        window.JewelsState.stackingEnabled = !window.JewelsState.stackingEnabled;
        
        const btn = document.getElementById('stacking-btn');
        if (window.JewelsState.stackingEnabled) {
            btn.classList.add('accent');
            btn.innerHTML = "♾️ Mixing ON";
            if(window.showToast) window.showToast("Mix Mode ON: Items won't disappear!");
        } else {
            btn.classList.remove('accent');
            btn.innerHTML = "♾️ Mix & Match";
            if(window.showToast) window.showToast("Mix Mode OFF");
            
            // Optional: When turning off, maybe clear others? 
            // For now, we leave them until the next category switch cleans them up.
        }
    }

    // Run Init immediately
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

})();