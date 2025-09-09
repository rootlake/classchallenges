document.addEventListener('DOMContentLoaded', function() {
    const textInput = document.getElementById('textInput');
    const wordCountElement = document.getElementById('wordCount');
    const charCountElement = document.getElementById('charCount');
    const charCountNoSpacesElement = document.getElementById('charCountNoSpaces');

    function updateCounts() {
        const text = textInput.value;
        
        // Count characters (including spaces)
        const charCount = text.length;
        
        // Count characters (excluding spaces)
        const charCountNoSpaces = text.replace(/\s/g, '').length;
        
        // Count words
        const words = text.trim().split(/\s+/).filter(word => word.length > 0);
        const wordCount = text.trim() === '' ? 0 : words.length;
        
        // Update the display
        wordCountElement.textContent = wordCount;
        charCountElement.textContent = charCount;
        charCountNoSpacesElement.textContent = charCountNoSpaces;
    }

    // Add event listeners for real-time updates
    textInput.addEventListener('input', updateCounts);
    textInput.addEventListener('paste', function() {
        // Small delay to ensure pasted content is processed
        setTimeout(updateCounts, 10);
    });

    // Initialize counts on page load
    updateCounts();
});
