const config = window.CONFIG;

// Global variables
let noClickCount = 0;
let clickCounter = 0;
let typedString = '';
let mouseX = 0, mouseY = 0;
let skyHue = 340;
let backgroundMusic = null;
let penScratchSound = null;
let ttsUtterance = null;
let isTTSPlaying = false;
let quizCurrentQuestion = 0;
let quizScore = 0;
let quizAnswered = [];
let quizSkipped = false;

// Quiz Data
const quizData = [
    {
        question: "Where did we first meet?",
        options: ["A. School", "B. Church", "C. Online", "D. Through friends"],
        correctAnswer: "A",
        customAnswer: false
    },
    {
        question: "What month did we start talking?",
        options: ["A. January", "B. March", "C. June", "D. September"],
        correctAnswer: "A",
        customAnswer: false
    },
    {
        question: "Who said 'I like you' first?",
        options: ["A. Me", "B. You", "C. At the same time", "D. It just happened"],
        correctAnswer: "A",
        customAnswer: false
    },
    {
        question: "What's my favorite way to spend time with you?",
        options: ["A. Deep talks", "B. Watching movies", "C. Going out", "D. Just being together"],
        correctAnswer: "A",
        customAnswer: false
    },
    {
        question: "What is my favorite thing about you?",
        options: ["A. Your smile", "B. Your personality", "C. Your loyalty", "D. Your sense of humor"],
        correctAnswer: "D",
        customAnswer: false
    },
    {
        question: "What nickname do I call you the most?",
        options: ["A. Babe", "B. Love", "C. (Insert nickname)", "D. None"],
        customAnswer: true,
        expectedAnswer: "Pookie"
    },
    {
        question: "What is my biggest goal right now?",
        options: ["A. School", "B. Business", "C. Travel", "D. Financial stability"],
        correctAnswer: "D",
        customAnswer: false
    },
    {
        question: "What makes me upset the fastest?",
        options: ["A. Ignoring me", "B. Lying", "C. Disrespect", "D. Late replies"],
        correctAnswer: "D",
        customAnswer: false
    },
    {
        question: "What is my favorite food?",
        options: ["A. Pizza", "B. Chicken", "C. Ugali", "D. Burgers"],
        correctAnswer: "B",
        customAnswer: false
    },
    {
        question: "Where do I see us in 5 years?",
        options: ["A. Still dating", "B. Engaged", "C. Married", "D. Building a family"],
        correctAnswer: "C",
        customAnswer: false
    }
];

window.addEventListener('DOMContentLoaded', () => {
    applyTheme();
    initializeText();
    setupEventListeners();
    createFloatingElements();
    setupMusic();
    initParticleSystem();
    initSecretCodeDetection();
    startSkyColorCycle();
    initPenSound();
    initTTS();
    
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });
});

function initializeText() {
    document.querySelector('.name-highlight').textContent = config.herName;
    document.querySelector('.intro-line').innerHTML = `hey <span class="name-highlight">${config.herName}</span>`;
    document.querySelector('.intro-text').textContent = config.intro.text;
    document.querySelector('.start-btn').textContent = config.intro.button;

    // FIRST LETTER - Simple text (NO writing effect)
    const letterLines = document.querySelectorAll('#letterContent .handwritten');
    config.letter.lines.forEach((line, index) => {
        if (letterLines[index]) {
            letterLines[index].textContent = line; // Instant display
        }
    });
    
    document.querySelector('.continue-btn').textContent = 'continue 💌';
    document.getElementById('questionText').textContent = config.question.text;
    document.getElementById('yesBtn').textContent = config.question.yesBtn;
    document.getElementById('noBtn').textContent = config.question.noBtn;
    document.getElementById('celebrationTitle').textContent = config.celebration.title;
    document.getElementById('finalNote').textContent = config.celebration.finalNote;
    
    // Store HEARTFELT letter texts for later (celebration screen)
    window.heartfeltLines = config.celebration.letter;
}

function setupEventListeners() {
    document.getElementById('startBtn').addEventListener('click', () => {
        document.getElementById('introScreen').classList.add('hidden');
        document.getElementById('letterScreen').classList.remove('hidden');
    });

    document.getElementById('envelope').addEventListener('click', function() {
        screenFlash();
        this.classList.add('hidden');
        document.getElementById('letterContent').classList.remove('hidden');
        // NO writing effect here - first letter appears instantly
        
        if (!window.petalsStarted) {
            createPetals();
            window.petalsStarted = true;
        }
    });

    document.getElementById('continueBtn').addEventListener('click', () => {
        document.getElementById('letterScreen').classList.add('hidden');
        document.getElementById('questionScreen').classList.remove('hidden');
        createFloatingHearts();
    });

    document.getElementById('yesBtn').addEventListener('click', () => {
        document.getElementById('questionScreen').classList.add('hidden');
        document.getElementById('nameMergeScreen').classList.remove('hidden');
        setTimeout(() => {
            document.getElementById('mergedResult').classList.remove('hidden');
            document.getElementById('backToLetterBtn').style.display = 'block';
        }, 2500);
    });
    
    const noBtn = document.getElementById('noBtn');
    noBtn.addEventListener('click', function() {
        noClickCount++;
        
        const dialogues = [
            'eh? ..are you sure? 😳',
            'this is your final choice? 🤨',
            '*sigh* i respect that... NOT! 😤',
            'SAY YES ALREADY! 💢',
            'OKAY FINE I GIVE UP 💕'
        ];
        
        if (noClickCount <= dialogues.length) {
            this.textContent = dialogues[noClickCount - 1];
        }
        
        if (noClickCount === 4) {
            this.classList.add('yes-btn');
            this.style.background = 'var(--accent)';
            this.style.boxShadow = 'var(--glow-blue)';
        }
        
        if (noClickCount >= 5) {
            this.textContent = 'YES! 💕';
            this.removeEventListener('click', arguments.callee);
            this.addEventListener('click', startQuiz);
        }
        
        this.style.animation = 'shake 0.5s';
        setTimeout(() => this.style.animation = '', 500);
    });

    document.body.addEventListener('click', () => {
        clickCounter++;
        setTimeout(() => clickCounter--, 2000);
        
        if (clickCounter >= 10) {
            showSecretMessage("⚡ FUTURE YOU TWO SAY HI ⚡");
            clickCounter = 0;
        }
    });

    if (window.DeviceOrientationEvent) {
        window.addEventListener('deviceorientation', handleShake);
    }
    
    // TTS Controls
    const playTTSBtn = document.getElementById('playTTSBtn');
    const stopTTSBtn = document.getElementById('stopTTSBtn');
    
    if (playTTSBtn) {
        playTTSBtn.addEventListener('click', playTTS);
    }
    
    if (stopTTSBtn) {
        stopTTSBtn.addEventListener('click', stopTTS);
    }

    // Quiz Event Listeners
    const nextQuestionBtn = document.getElementById('nextQuestionBtn');
    if (nextQuestionBtn) {
        nextQuestionBtn.addEventListener('click', nextQuestion);
    }

    const submitCustomBtn = document.getElementById('submitCustomBtn');
    if (submitCustomBtn) {
        submitCustomBtn.addEventListener('click', submitCustomAnswer);
    }

    const unlockLetterBtn = document.getElementById('unlockLetterBtn');
    if (unlockLetterBtn) {
        unlockLetterBtn.addEventListener('click', () => {
            document.getElementById('quizResultScreen').classList.add('hidden');
            showCompatibilityPercentage();
        });
    }

    const continueToLetterBtn = document.getElementById('continueToLetterBtn');
    if (continueToLetterBtn) {
        continueToLetterBtn.addEventListener('click', () => {
            document.getElementById('compatibilityScreen').classList.add('hidden');
            celebrate();
        });
    }

    const retakeQuizBtn = document.getElementById('retakeQuizBtn');
    if (retakeQuizBtn) {
        retakeQuizBtn.addEventListener('click', () => {
            quizCurrentQuestion = 0;
            quizScore = 0;
            quizAnswered = [];
            quizSkipped = false;
            
            document.getElementById('quizResultScreen').classList.add('hidden');
            document.getElementById('quizScreen').classList.remove('hidden');
            showQuestion();
        });
    }

    const backToLetterBtn = document.getElementById('backToLetterBtn');
    if (backToLetterBtn) {
        backToLetterBtn.addEventListener('click', () => {
            document.getElementById('nameMergeScreen').classList.add('hidden');
            document.getElementById('quizScreen').classList.remove('hidden');
            document.getElementById('mergedResult').classList.add('hidden');
            document.getElementById('backToLetterBtn').style.display = 'none';
            showQuestion();
        });
    }


}

// CELEBRATE FUNCTION - Triggers the heartfelt letter with quill + TTS
async function celelbateOld() {
    document.getElementById('questionScreen').classList.add('hidden');
    document.getElementById('celebrationScreen').classList.remove('hidden');
    
    document.getElementById('dateDetails').style.display = 'none';
    document.getElementById('memorySilhouettes').classList.remove('hidden');
    
    document.body.style.animation = 'rippleBg 2s ease';
    createRainbowGlow();
    
    // Setup heartfelt letter elements
    const heartfeltLines = document.querySelectorAll('#heartfeltLetter .heartfelt-handwritten');
    const quill = document.getElementById('heartfeltQuill');
    
    // Clear any existing text
    heartfeltLines.forEach(line => line.textContent = '');
    
    // Fade music to background volume
    if (backgroundMusic && config.music.backgroundVolume) {
        await fadeMusic(backgroundMusic, config.music.volume, config.music.backgroundVolume, 2000);
    }
    
    // Show quill
    quill.classList.remove('hidden');
    
    // Write each line slowly with pen
    for (let i = 0; i < window.heartfeltLines.length; i++) {
        if (heartfeltLines[i]) {
            await typeHeartfeltLine(heartfeltLines[i], window.heartfeltLines[i], quill, i);
        }
    }
    
    // Hide quill after writing
    quill.classList.add('hidden');
    
    // Show TTS controls
    document.getElementById('ttsControls').classList.remove('hidden');
    
    // Create heart explosions for effect
    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            createHeartExplosion();
        }, i * 50);
    }
}

// Write heartfelt letter line by line with pen - FIXED POSITIONING
function typeHeartfeltLine(element, text, quill, lineIndex) {
    return new Promise(resolve => {
        const words = text.split(' ');
        let wordIndex = 0;
        // RESTORED to original speed
        const penSpeed = config.writing?.penSpeed || 150;
        const wordDelay = config.writing?.wordDelay || 300;
        
        function typeWord() {
            if (wordIndex < words.length) {
                // Add word with space
                element.textContent += (wordIndex === 0 ? '' : ' ') + words[wordIndex];
                
                // FIXED: Position quill directly above the last character
                // Create range at the end of the text
                const range = document.createRange();
                const textNode = element.firstChild || element;
                if (textNode) {
                    try {
                        range.setStart(textNode, element.textContent.length - 1);
                        range.setEnd(textNode, element.textContent.length);
                        const rect = range.getBoundingClientRect();
                        
                        if (rect.width > 0) {
                            // Position quill directly above the last character (1-2px gap)
                            quill.style.left = (rect.left - 5) + 'px'; // Slightly left of character
                            quill.style.top = (rect.top - 30) + 'px'; // Directly above
                        } else {
                            // Fallback
                            const elementRect = element.getBoundingClientRect();
                            quill.style.left = (elementRect.left + (element.textContent.length * 12)) + 'px';
                            quill.style.top = (elementRect.top - 25) + 'px';
                        }
                    } catch (e) {
                        // Fallback if range fails
                        const elementRect = element.getBoundingClientRect();
                        quill.style.left = (elementRect.left + (element.textContent.length * 12)) + 'px';
                        quill.style.top = (elementRect.top - 25) + 'px';
                    }
                }
                
                // Play scratch sound
                if (penScratchSound) {
                    penScratchSound.currentTime = 0;
                    penScratchSound.volume = 0.1;
                    penScratchSound.play().catch(() => {});
                }
                
                wordIndex++;
                setTimeout(typeWord, wordDelay);
            } else {
                // Add extra delay between lines
                setTimeout(resolve, 500);
            }
        }
        
        typeWord();
    });
}

// TTS Functions - IMPROVED to handle emojis
function initTTS() {
    if (!window.speechSynthesis) {
        console.log('TTS not supported');
        return;
    }
    
    // Pre-create utterance
    ttsUtterance = new SpeechSynthesisUtterance();
    ttsUtterance.rate = config.writing?.ttsRate || 0.95;
    ttsUtterance.pitch = config.writing?.ttsPitch || 0.85;
    ttsUtterance.lang = 'en-US';
    
    // Try to set voice - prioritize male voices
    window.speechSynthesis.onvoiceschanged = () => {
        const voices = window.speechSynthesis.getVoices();
        
        // Try to find a male voice first
        let preferredVoice = voices.find(v => 
            v.name.includes('Male') || 
            v.name.includes('man') || 
            v.name.includes('Google US English') ||
            v.name.includes('Samantha') === false && v.name.includes('male')
        );
        
        // Fallback to any voice if male not found
        if (!preferredVoice && voices.length > 0) {
            preferredVoice = voices[0];
        }
        
        if (preferredVoice) {
            ttsUtterance.voice = preferredVoice;
        }
    };
}

// Remove emojis from text for TTS
function removeEmojis(text) {
    return text.replace(/[\u{1F600}-\u{1F64F}]|[\u{1F300}-\u{1F5FF}]|[\u{1F680}-\u{1F6FF}]|[\u{1F700}-\u{1F77F}]|[\u{1F780}-\u{1F7FF}]|[\u{1F800}-\u{1F8FF}]|[\u{1F900}-\u{1F9FF}]|[\u{1FA00}-\u{1FA6F}]|[\u{1FA70}-\u{1FAFF}]|[\u{2702}-\u{27B0}]|[\u{24C2}-\u{1F251}]/gu, '');
}

function playTTS() {
    if (!window.speechSynthesis || !window.heartfeltLines) return;
    
    // Stop any ongoing TTS
    window.speechSynthesis.cancel();
    
    // Combine all lines and remove emojis
    const fullText = window.heartfeltLines.join('. ') + '. ' + config.celebration.finalNote;
    const cleanText = removeEmojis(fullText);
    
    ttsUtterance.text = cleanText;
    
    // Events
    ttsUtterance.onstart = () => {
        isTTSPlaying = true;
        document.getElementById('playTTSBtn').classList.add('hidden');
        document.getElementById('stopTTSBtn').classList.remove('hidden');
        
        // Ensure music stays at background volume
        if (backgroundMusic) {
            backgroundMusic.volume = config.music.backgroundVolume || 0.1;
        }
    };
    
    ttsUtterance.onend = () => {
        isTTSPlaying = false;
        document.getElementById('playTTSBtn').classList.remove('hidden');
        document.getElementById('stopTTSBtn').classList.add('hidden');
        
        // Restore music volume
        if (backgroundMusic) {
            backgroundMusic.volume = config.music.volume || 0.3;
        }
    };
    
    ttsUtterance.onerror = () => {
        isTTSPlaying = false;
        document.getElementById('playTTSBtn').classList.remove('hidden');
        document.getElementById('stopTTSBtn').classList.add('hidden');
    };
    
    window.speechSynthesis.speak(ttsUtterance);
}

function stopTTS() {
    if (window.speechSynthesis) {
        window.speechSynthesis.cancel();
    }
    isTTSPlaying = false;
    document.getElementById('playTTSBtn').classList.remove('hidden');
    document.getElementById('stopTTSBtn').classList.add('hidden');
    
    // Restore music volume
    if (backgroundMusic) {
        backgroundMusic.volume = config.music.volume || 0.3;
    }
}

// Music fade function
function fadeMusic(audio, from, to, duration) {
    return new Promise(resolve => {
        if (!audio) return resolve();
        
        const steps = 20;
        const stepTime = duration / steps;
        const stepValue = (to - from) / steps;
        let currentStep = 0;
        
        audio.volume = from;
        
        const interval = setInterval(() => {
            currentStep++;
            if (currentStep <= steps) {
                audio.volume = from + (stepValue * currentStep);
            } else {
                clearInterval(interval);
                resolve();
            }
        }, stepTime);
    });
}

function initPenSound() {
    const scratch = document.getElementById('penScratch');
    if (scratch) {
        penScratchSound = scratch;
    } else {
        penScratchSound = new Audio();
        penScratchSound.src = 'music1/scratch.mp3';
    }
}

function setupMusic() {
    if (!config.music.enabled) return;
    
    backgroundMusic = new Audio();
    backgroundMusic.src = config.music.url;
    backgroundMusic.loop = true;
    backgroundMusic.volume = config.music.volume || 0.3;
    backgroundMusic.type = 'audio/mpeg';
    
    // Try to play on first user interaction
    const playMusic = () => {
        if (backgroundMusic) {
            backgroundMusic.play()
                .then(() => {
                    console.log('Music started playing');
                    document.body.removeEventListener('click', playMusic);
                })
                .catch(e => {
                    console.log('Music autoplay blocked:', e.message);
                    // Music will still be ready to play on next interaction
                });
        }
    };
    
    document.body.addEventListener('click', playMusic, { once: false });
}

function screenFlash() {
    const flash = document.createElement('div');
    flash.className = 'flash-overlay flash-active';
    document.body.appendChild(flash);
    setTimeout(() => flash.remove(), 300);
}

function createPetals() {
    setInterval(() => {
        const petal = document.createElement('div');
        petal.className = 'petal';
        petal.style.left = Math.random() * 100 + '%';
        petal.style.animationDuration = 3 + Math.random() * 4 + 's';
        petal.style.animationDelay = Math.random() * 2 + 's';
        petal.style.background = `hsl(${340 + Math.random() * 20}, 70%, 70%)`;
        document.body.appendChild(petal);
        setTimeout(() => petal.remove(), 7000);
    }, 300);
}

function initParticleSystem() {
    const canvas = document.getElementById('particleCanvas');
    if (!canvas) return;
    
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    const ctx = canvas.getContext('2d');
    let particles = [];
    
    setInterval(() => {
        particles.push({
            x: mouseX || Math.random() * canvas.width,
            y: mouseY || Math.random() * canvas.height,
            size: Math.random() * 3 + 1,
            speedX: (Math.random() - 0.5) * 2,
            speedY: (Math.random() - 0.5) * 2,
            life: 1
        });
        
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        particles = particles.filter(p => p.life > 0);
        
        particles.forEach(p => {
            p.x += p.speedX;
            p.y += p.speedY;
            p.life -= 0.01;
            
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(255, 105, 180, ${p.life})`;
            ctx.fill();
            
            ctx.beginPath();
            ctx.arc(p.x - 2, p.y - 2, p.size * 0.3, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(255, 255, 255, ${p.life})`;
            ctx.fill();
        });
        
    }, 1000/60);
}

function initSecretCodeDetection() {
    document.addEventListener('keydown', (e) => {
        typedString += e.key.toLowerCase();
        
        if (typedString.includes('bankai')) {
            heartBeamAttack();
            typedString = '';
        }
        
        if (typedString.includes(config.herName.toLowerCase() + 'chan')) {
            activateKawaiiMode();
            typedString = '';
        }
        
        if (typedString.length > 20) {
            typedString = typedString.slice(-20);
        }
    });
}

function heartBeamAttack() {
    for (let i = 0; i < 100; i++) {
        setTimeout(() => {
            createHeartExplosion();
        }, i * 20);
    }
    showSecretMessage(config.anime.secretCodes.bankai);
}

function activateKawaiiMode() {
    document.body.style.filter = 'hue-rotate(90deg) brightness(1.2)';
    showSecretMessage(config.anime.secretCodes.kawaii);
    setTimeout(() => {
        document.body.style.filter = '';
    }, 5000);
}

function showSecretMessage(text) {
    const msg = document.getElementById('secretMessage');
    msg.textContent = text;
    msg.classList.remove('hidden');
    msg.style.animation = 'popIn 0.5s ease';
    setTimeout(() => {
        msg.classList.add('hidden');
    }, 3000);
}

function startSkyColorCycle() {
    setInterval(() => {
        skyHue = (skyHue + 0.1) % 360;
        document.body.style.background = `linear-gradient(135deg, 
            hsl(${skyHue}, 70%, 90%), 
            hsl(${skyHue + 20}, 70%, 85%))`;
    }, 100);
}

function createRainbowGlow() {
    const text = document.querySelectorAll('.celebration-screen h2, .final-note');
    text.forEach(el => {
        el.style.animation = 'rainbowGlow 3s infinite';
    });
}

function handleShake(event) {
    if (event.gamma > 20 || event.beta > 20) {
        heartBeamAttack();
    }
}

function createFloatingElements() {
    const container = document.querySelector('.floating-elements');
    config.floatingEmojis.forEach(emoji => {
        const el = document.createElement('div');
        el.innerHTML = emoji;
        el.style.position = 'absolute';
        el.style.left = Math.random() * 100 + '%';
        el.style.animation = `float ${10 + Math.random() * 20}s linear infinite`;
        el.style.fontSize = (1 + Math.random() * 2) + 'rem';
        el.style.opacity = 0.3 + Math.random() * 0.3;
        container.appendChild(el);
    });
}

function createFloatingHearts() {
    setInterval(() => {
        if (!document.getElementById('questionScreen').classList.contains('hidden')) {
            const heart = document.createElement('div');
            heart.innerHTML = '💕';
            heart.style.position = 'fixed';
            heart.style.left = Math.random() * 100 + '%';
            heart.style.bottom = '0';
            heart.style.fontSize = '1.5rem';
            heart.style.animation = 'floatUp 4s ease-in forwards';
            heart.style.pointerEvents = 'none';
            heart.style.zIndex = '999';
            document.body.appendChild(heart);
            
            setTimeout(() => heart.remove(), 4000);
        }
    }, 500);
}

function createHeartExplosion() {
    for (let i = 0; i < 5; i++) {
        const heart = document.createElement('div');
        heart.innerHTML = ['💖', '💝', '💗', '💓', '💕'][Math.floor(Math.random() * 5)];
        heart.style.position = 'fixed';
        heart.style.left = '50%';
        heart.style.top = '50%';
        heart.style.fontSize = (1 + Math.random() * 2) + 'rem';
        heart.style.animation = `explode ${1 + Math.random()}s ease-out forwards`;
        heart.style.pointerEvents = 'none';
        document.body.appendChild(heart);
        
        setTimeout(() => heart.remove(), 2000);
    }
}

function applyTheme() {
    const root = document.documentElement;
    root.style.setProperty('--primary', config.colors.primary);
    root.style.setProperty('--secondary', config.colors.secondary);
    root.style.setProperty('--accent', config.colors.accent);
    root.style.setProperty('--bg-start', config.colors.backgroundStart);
    root.style.setProperty('--bg-end', config.colors.backgroundEnd);
    root.style.setProperty('--text-dark', config.colors.textDark);
    root.style.setProperty('--text-light', config.colors.textLight);
}

// QUIZ FUNCTIONS
function startQuiz() {
    document.getElementById('questionScreen').classList.add('hidden');
    document.getElementById('quizScreen').classList.remove('hidden');
    quizCurrentQuestion = 0;
    quizScore = 0;
    quizAnswered = [];
    showQuestion();
    createFloatingHearts();
}

function showQuestion() {
    if (quizCurrentQuestion >= quizData.length) {
        showQuizResults();
        return;
    }

    const question = quizData[quizCurrentQuestion];
    const progressPercent = ((quizCurrentQuestion) / quizData.length) * 100;
    
    document.getElementById('progressBar').style.width = progressPercent + '%';
    document.getElementById('currentQuestion').textContent = quizCurrentQuestion + 1;
    document.getElementById('quizQuestionText').textContent = question.question;
    document.getElementById('quizFeedback').classList.add('hidden');
    
    const optionsContainer = document.getElementById('quizOptions');
    optionsContainer.innerHTML = '';

    if (question.customAnswer) {
        document.getElementById('customAnswerInput').classList.remove('hidden');
        optionsContainer.style.display = 'none';
    } else {
        document.getElementById('customAnswerInput').classList.add('hidden');
        optionsContainer.style.display = 'grid';
        
        question.options.forEach((option, index) => {
            const btn = document.createElement('button');
            btn.className = 'cute-btn quiz-option-btn';
            btn.textContent = option;
            btn.dataset.answer = String.fromCharCode(65 + index);
            btn.addEventListener('click', () => selectAnswer(btn.dataset.answer, btn));
            optionsContainer.appendChild(btn);
        });
    }

    document.getElementById('customInput').value = '';
    document.getElementById('quizQuestionContainer').classList.remove('fadeOut');
    document.getElementById('quizQuestionContainer').classList.add('fadeIn');
}

function selectAnswer(answer, button) {
    const question = quizData[quizCurrentQuestion];
    const isCorrect = answer === question.correctAnswer;
    
    quizAnswered.push({
        question: question.question,
        userAnswer: answer,
        correct: isCorrect
    });

    if (isCorrect) {
        quizScore++;
        button.classList.add('correct-answer');
        document.getElementById('feedbackText').textContent = '✨ Correct! You know me so well! ✨';
        document.getElementById('feedbackText').classList.add('correct-feedback');
    } else {
        button.classList.add('incorrect-answer');
        const correctOption = question.options[question.correctAnswer.charCodeAt(0) - 65];
        document.getElementById('feedbackText').textContent = `Oh no! The answer was ${correctOption}`;
        document.getElementById('feedbackText').classList.remove('correct-feedback');
    }

    document.getElementById('quizOptions').querySelectorAll('.quiz-option-btn').forEach(btn => {
        btn.disabled = true;
    });

    document.getElementById('quizFeedback').classList.remove('hidden');
}

function submitCustomAnswer() {
    const userAnswer = document.getElementById('customInput').value.trim();
    const question = quizData[quizCurrentQuestion];
    const isCorrect = userAnswer.toLowerCase() === question.expectedAnswer.toLowerCase();

    quizAnswered.push({
        question: question.question,
        userAnswer: userAnswer,
        correct: isCorrect
    });

    if (isCorrect) {
        quizScore++;
        document.getElementById('feedbackText').textContent = '✨ Correct! That\'s exactly what I call you! ✨';
        document.getElementById('feedbackText').classList.add('correct-feedback');
    } else {
        document.getElementById('feedbackText').textContent = `Oh no! I call you "${question.expectedAnswer}"... remember? 💕`;
        document.getElementById('feedbackText').classList.remove('correct-feedback');
    }

    document.getElementById('customAnswerInput').classList.add('hidden');
    document.getElementById('quizFeedback').classList.remove('hidden');
    document.getElementById('submitCustomBtn').disabled = true;
    document.getElementById('customInput').disabled = true;
}

function nextQuestion() {
    quizCurrentQuestion++;
    showQuestion();
}

function showQuizResults() {
    document.getElementById('quizScreen').classList.add('hidden');
    document.getElementById('quizResultScreen').classList.remove('hidden');
    
    const percentage = Math.round((quizScore / quizData.length) * 100);
    const passed = quizScore >= 9;

    document.getElementById('scoreText').textContent = `You got ${quizScore} out of ${quizData.length} correct!`;
    document.getElementById('scorePercent').textContent = percentage + '%';

    const resultTitle = document.getElementById('resultTitle');
    const resultMessage = document.getElementById('resultMessage');
    const unlockBtn = document.getElementById('unlockLetterBtn');
    const retakeBtn = document.getElementById('retakeQuizBtn');

    if (passed) {
        resultTitle.textContent = '✨ You Unlocked The Letter! ✨';
        resultMessage.textContent = 'You know me inside and out! 💕 Click below to read what I have to say...';
        resultMessage.classList.add('success-message');
        unlockBtn.style.display = 'block';
        retakeBtn.style.display = 'none';
        
        // Add celebration effects
        for (let i = 0; i < 30; i++) {
            setTimeout(() => {
                createHeartExplosion();
            }, i * 50);
        }
    } else {
        resultTitle.textContent = 'Oh no! 💔';
        resultMessage.textContent = `You got ${quizScore}/10. You need at least 9 to unlock my letter. Try again! ❤️`;
        resultMessage.classList.remove('success-message');
        unlockBtn.style.display = 'none';
        retakeBtn.style.display = 'block';
    }

    // Show score circle animation
    const scoreCircle = document.querySelector('.score-circle');
    scoreCircle.classList.add('score-reveal');
}

function showCompatibilityPercentage() {
    document.getElementById('quizResultScreen').classList.add('hidden');
    document.getElementById('compatibilityScreen').classList.remove('hidden');
    
    const compatPercentage = config.compatibility.percentage;
    const compatMessage = config.compatibility.messages[Math.floor(Math.random() * config.compatibility.messages.length)];
    
    // Animate the meter fill
    setTimeout(() => {
        const meterFill = document.getElementById('meterFill');
        meterFill.style.width = compatPercentage + '%';
    }, 50);
    
    // Animate the percentage number
    setTimeout(() => {
        animatePercentage(compatPercentage);
    }, 300);
    
    // Show message after percentage fills
    setTimeout(() => {
        document.getElementById('compatMessage').textContent = compatMessage;
    }, 1300);
    
    // Create celebratory heart explosions
    for (let i = 0; i < 20; i++) {
        setTimeout(() => {
            createHeartExplosion();
        }, (i * 40) + 600);
    }
}

function animatePercentage(finalPercent) {
    const percentElement = document.getElementById('compatPercent');
    let currentPercent = 0;
    const increment = finalPercent / 15;
    
    const interval = setInterval(() => {
        currentPercent += increment;
        if (currentPercent >= finalPercent) {
            percentElement.textContent = finalPercent + '%';
            clearInterval(interval);
        } else {
            percentElement.textContent = Math.round(currentPercent) + '%';
        }
    }, 30);
}

function celebrate() {
    document.getElementById('celebrationScreen').classList.remove('hidden');
    
    document.getElementById('dateDetails').style.display = 'none';
    document.getElementById('memorySilhouettes').classList.remove('hidden');
    
    document.body.style.animation = 'rippleBg 2s ease';
    createRainbowGlow();
    
    // Setup heartfelt letter elements
    const heartfeltLines = document.querySelectorAll('#heartfeltLetter .heartfelt-handwritten');
    const quill = document.getElementById('heartfeltQuill');
    
    // Clear any existing text
    heartfeltLines.forEach(line => line.textContent = '');
    
    // Fade music to background volume
    if (backgroundMusic && config.music.backgroundVolume) {
        fadeMusic(backgroundMusic, config.music.volume, config.music.backgroundVolume, 2000);
    }
    
    // Show quill
    quill.classList.remove('hidden');
    
    // Write each line slowly with pen (async)
    async function writeLines() {
        for (let i = 0; i < window.heartfeltLines.length; i++) {
            if (heartfeltLines[i]) {
                await typeHeartfeltLine(heartfeltLines[i], window.heartfeltLines[i], quill, i);
            }
        }
        
        // Hide quill after writing
        quill.classList.add('hidden');
        
        // Show TTS controls
        document.getElementById('ttsControls').classList.remove('hidden');
    }
    
    writeLines();
}
