document.addEventListener('DOMContentLoaded', () => {
    const container = document.querySelector('.canvas-container');
    
    // Create instruction button
    const instructionButton = document.createElement('button');
    instructionButton.className = 'instruction-button';
    instructionButton.innerHTML = '?';
    
    // Create popup
    const popup = document.createElement('div');
    popup.className = 'instruction-popup';
    popup.innerHTML = `
        <h3>Keyboard Controls</h3>
        <ul>
            <li>Numbers: 0-9 (main keyboard & numpad)</li>
            <li>Operators: +, -, *, /</li>
            <li>Equal: Enter</li>
            <li>Clear: Escape</li>
            <li>Delete: Backspace</li>
            <li>Decimal: .</li>
            <li>Percentage: %</li>
        </ul>
    `;
    
    // Add elements to container
    container.appendChild(instructionButton);
    container.appendChild(popup);
    
    // Toggle popup on button click
    instructionButton.addEventListener('click', () => {
        popup.classList.toggle('show');
    });
    
    // Close popup when clicking outside
    document.addEventListener('click', (e) => {
        if (!popup.contains(e.target) && !instructionButton.contains(e.target)) {
            popup.classList.remove('show');
        }
    });
});
