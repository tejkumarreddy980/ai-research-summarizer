
document.addEventListener('DOMContentLoaded', () => {
    const summarizeBtn = document.getElementById('summarize-btn');
    const resetBtn = document.getElementById('reset-btn');
    const loader = document.getElementById('loader');
    const inputZone = document.getElementById('input-zone');
    const summaryView = document.getElementById('summary-view');
    const summaryContent = document.getElementById('summary-content');
    const hero = document.querySelector('.hero-section');
    const avatar = document.getElementById('avatar-img');

    // Set Premium Avatar (Path from generated image)
    avatar.style.backgroundImage = "url('C:/Users/tejku/.gemini/antigravity/brain/c9705f8c-2443-41b9-8bbe-6dca5a985a3e/user_avatar_premium_1775831220309.png')";
    avatar.style.backgroundSize = "cover";
    avatar.style.backgroundPosition = "center";

    const mockSummary = `
        <p style="margin-bottom: 1.5rem;">This paper introduces a novel framework for enhancing <strong>computational efficiency</strong> in Large Language Models (LLMs) by utilizing dynamic sparse attention mechanisms. The researchers demonstrate that by selectively focusing on 15% of the most relevant tokens, the model maintains 98% accuracy while reducing inference latency by nearly 40%.</p>
        
        <h4 style="color: white; margin-bottom: 0.5rem; font-family: 'Outfit';">Key Takeaways:</h4>
        <ul style="padding-left: 1.2rem; margin-bottom: 1.5rem;">
            <li>Introduces the <strong>"Nova-Sparse"</strong> algorithm for token filtering.</li>
            <li>Reduces VRAM requirements for 70B parameter models by roughly 30GB.</li>
            <li>Outperforms existing FlashAttention-2 benchmarks in batch processing scenarios.</li>
        </ul>

        <h4 style="color: white; margin-bottom: 0.5rem; font-family: 'Outfit';">Scientific Significance:</h4>
        <p>This approach paves the way for running highly complex reasoning models on consumer-grade hardware, effectively democratizing access to state-of-the-art AI technology.</p>
    `;

    summarizeBtn.addEventListener('click', () => {
        // Show loading state
        loader.style.display = 'flex';
        
        // Simulate AI Thinking
        setTimeout(() => {
            loader.style.display = 'none';
            inputZone.style.display = 'none';
            hero.style.display = 'none';
            
            summaryView.style.display = 'block';
            summaryContent.innerHTML = mockSummary;
        }, 2500);
    });

    resetBtn.addEventListener('click', () => {
        summaryView.style.display = 'none';
        inputZone.style.display = 'grid';
        hero.style.display = 'block';
        document.getElementById('paper-text').value = '';
    });

    // Simple Drag & Drop Visualization
    const dropZone = document.getElementById('drop-zone');
    
    ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
        dropZone.addEventListener(eventName, preventDefaults, false);
    });

    function preventDefaults (e) {
        e.preventDefault();
        e.stopPropagation();
    }

    ['dragenter', 'dragover'].forEach(eventName => {
        dropZone.addEventListener(eventName, () => {
            dropZone.classList.add('highlight');
            dropZone.style.borderColor = 'var(--primary)';
        }, false);
    });

    ['dragleave', 'drop'].forEach(eventName => {
        dropZone.addEventListener(eventName, () => {
            dropZone.style.borderColor = 'var(--glass-border)';
        }, false);
    });

    dropZone.addEventListener('drop', () => {
        summarizeBtn.click();
    });
});
