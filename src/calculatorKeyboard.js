document.addEventListener('DOMContentLoaded', () => {
    const keyMappings = {
        // Numbers
        '0': '0', '1': '1', '2': '2', '3': '3', '4': '4',
        '5': '5', '6': '6', '7': '7', '8': '8', '9': '9',
        // Numpad numbers
        'Numpad0': '0', 'Numpad1': '1', 'Numpad2': '2', 'Numpad3': '3',
        'Numpad4': '4', 'Numpad5': '5', 'Numpad6': '6', 'Numpad7': '7',
        'Numpad8': '8', 'Numpad9': '9',
        // Operators
        '+': '+', 'NumpadAdd': '+',
        '-': '-', 'NumpadSubtract': '-',
        '*': '×', 'NumpadMultiply': '×',
        '/': '÷', 'NumpadDivide': '÷',
        '.': '.', 'NumpadDecimal': '.',
        'Enter': '=', 'NumpadEnter': '=',
        'Escape': 'C',
        'Backspace': '⌫',
        '%': '%'
    };

    document.addEventListener('keydown', (event) => {
        const key = event.key;
        const code = event.code;
        
        // Check if the key is mapped
        const value = keyMappings[key] || keyMappings[code];
        
        if (value) {
            event.preventDefault();
            const button = document.querySelector(`button[data-value="${value}"]`);
            if (button) {
                button.click();
                button.classList.add('active');
            }
        }
    });

    document.addEventListener('keyup', (event) => {
        const key = event.key;
        const code = event.code;
        
        const value = keyMappings[key] || keyMappings[code];
        
        if (value) {
            const button = document.querySelector(`button[data-value="${value}"]`);
            if (button) {
                button.classList.remove('active');
            }
        }
    });
});
