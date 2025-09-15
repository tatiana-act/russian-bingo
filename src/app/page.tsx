// app/page.tsx
'use client';

import { useState, useEffect } from 'react';
import Image from "next/image";
import Hints from "@/hints";
const russianLetters = [
    'А', 'Б', 'В', 'Г', 'Д', 'Е', 'Ё', 'Ж', 'З', 'И', 'Й', 'К', 'Л', 'М', 'Н', 'О', 'П', 'Р', 'С', 'Т', 'У', 'Ф', 'Х', 'Ц', 'Ч', 'Ш', 'Щ', 'Ъ', 'Ы', 'Ь', 'Э', 'Ю', 'Я'
];

function shuffleArray(array: string[]) {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
}

export default function Home() {
    const [shuffledLetters, setShuffledLetters] = useState<string[]>([]);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isPlaying, setIsPlaying] = useState(false);
    const [viewedLetters, setViewedLetters] = useState<string[]>([]);

    useEffect(() => {
        resetSession();
    }, []);

    const resetSession = () => {
        const shuffled = shuffleArray(russianLetters);
        setShuffledLetters(shuffled);
        setCurrentIndex(0);
        setViewedLetters([])
    };

    const playAudio = () => {
        if (isPlaying) {
            return
        }
        setIsPlaying(true);
        const audio = new Audio(Hints.get(shuffledLetters[currentIndex])?.Voice || '');
        audio.play().catch(error => {
            setIsPlaying(false);
            console.error('Playback failed:', error)
        });
        audio.onended = () => {
            setIsPlaying(false);
        }
    };

    const nextLetter = () => {
        if (currentIndex < shuffledLetters.length - 1) {
            setCurrentIndex(currentIndex + 1);
            setViewedLetters([...viewedLetters,shuffledLetters[currentIndex]])
        } else {
            alert('You have completed all letters! Reset to start over.');
        }
    };

    if (shuffledLetters.length === 0) {
        return <div>Loading...</div>;
    }

    // Common button style for pushable effect
    const buttonStyle = {
        margin: '10px',
        padding: '10px 20px',
        fontSize: '1rem',
        backgroundColor: '#f0f0f0',
        border: '1px solid #ccc',
        borderRadius: '4px',
        boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1), 0 1px 3px rgba(0, 0, 0, 0.08)',
        cursor: 'pointer',
        transition: 'transform 0.1s, box-shadow 0.1s',
    };

    const buttonHoverStyle = {
        ...buttonStyle,
        backgroundColor: '#e0e0e0',
    };

    const buttonActiveStyle = {
        ...buttonStyle,
        transform: 'translateY(2px)',
        boxShadow: 'inset 0 2px 4px rgba(0, 0, 0, 0.1)',
    };

    const buttonDisabledStyle = {
        ...buttonStyle,
        backgroundColor: '#f0f0f0',
        color: '#aaa',
        cursor: 'not-allowed',
        boxShadow: 'none',
    };

    return (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100vh', fontSize: '2rem' }}>
            <div>Russian Letters Flashcards</div>
            <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', justifyContent: 'center', height: 'max-content', width: '100%' }}>
                <div style={{ width: '30%', position: 'relative' }}>
                    <Image
                        src={Hints.get(shuffledLetters[currentIndex])?.Pic || ''}
                        alt={shuffledLetters[currentIndex]}
                        layout="intrinsic"
                        width={186}
                        height={268}
                    />
                </div>
                <div style={{ width: '70%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
                    <div style={{ fontSize: '2rem' }}>
                        Hint: {Hints.get(shuffledLetters[currentIndex])?.Hint}
                    </div>
                    <button onClick={playAudio} disabled={isPlaying} style={{ margin: '10px', padding: '10px 20px' }}>
                        Play Audio
                    </button>
                </div>
            </div>
            <div>
                Counter: {currentIndex + 1} / {russianLetters.length}
            </div>
            <button onClick={nextLetter} disabled={isPlaying} style={{ margin: '10px', padding: '10px 20px' }}>
                Next Letter
            </button>
            <div>
                Previous letters: {viewedLetters.join(', ')}
            </div>
            <button onClick={resetSession} disabled={isPlaying} style={{ margin: '10px', padding: '10px 20px' }}>
                Reset Session
            </button>
        </div>
    );
}