document.addEventListener('keydown', (event) => {
    // Map for special keys
    const keyMap = {
        'Enter': '=',
        'Escape': 'C',
        '+': '+',
        '-': '-',
        '*': '×',
        '/': '÷',
        '.': '.',
    };

    let key = event.key;

    // Handle number keys (0-9)
    if (/^[0-9]$/.test(key)) {
        const button = document.querySelector(`button[data-value="${key}"]`);
        if (button) {
            button.click();
            button.classList.add('active');
            setTimeout(() => button.classList.remove('active'), 100);
        }
    }
    
    // Handle operator keys
    if (key in keyMap) {
        const button = document.querySelector(`button[data-value="${keyMap[key]}"]`);
        if (button) {
            button.click();
            button.classList.add('active');
            setTimeout(() => button.classList.remove('active'), 100);
        }
    }
});
