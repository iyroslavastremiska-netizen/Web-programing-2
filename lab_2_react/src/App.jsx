import React from 'react';
import Header from './components/Header';
import Education from './components/Education';
import Experience from './components/Experience';
import Footer from './components/Footer';

function App() {
    return (
        <>
            <Header />
            <hr />
            <main>
                <Education />
                <Experience />
            </main>
            <hr />
            <Footer />
        </>
    );
}

export default App;