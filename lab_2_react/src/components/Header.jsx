import React from 'react';

function Header() {
    return (
        <header>
            <h1>Стремінська Ярослава</h1>
            <p>Студентка кафедри Кібербезпеки, Національний університет "Львівська політехніка"</p>
            <p>
                Електронна пошта: <a href="mailto:yaroslava.streminska@example.com">yaroslava.streminska@example.com</a> | 
                LinkedIn: <a href="https://linkedin.com" target="_blank" rel="noreferrer">профіль LinkedIn</a> | 
                GitHub: <a href="https://github.com" target="_blank" rel="noreferrer">профіль GitHub</a>
            </p>
        </header>
    );
}

export default Header;