const CONFIG = {
    herName: "pookie",
    fromName: "keith",
    
    intro: {
        line: "hey",
        text: "i made something for you",
        button: "open it 💫"
    },

    // FIRST LETTER - Simple asking out (NO QUILL, NO TTS)
    letter: {
        lines: [
            "i've been thinking...",
            "you're kind of amazing",
            "and i'd love to take you out",
            "like on a real date",
            "so here goes nothing..."
        ]
    },

    question: {
        text: "so what do you say?",
        yesBtn: "yes, i'd love to 💕",
        noBtn: "hmm"
    },

    // SECOND LETTER - Heartfelt confession (QUILL + PAPER + TTS + MUSIC FADE)
    celebration: {
        title: "she said yes 🥹",
        letter: [
            "Heyyy my pretty girl🥺💕...",
            "i don't know where to start honestly😭...",
            "but i want you to know that you make me the happiest guy in the entire universe🥹❤️",
            "you light my world more than anything else,",
            "you're so precious to me and wouldn't imagine a single day without you in my life🥺❤️",
            "I don't need a perfect life🥹",
            "I just need a life with you in it😭❤️",
            "you're literally all I've ever wanted,",
            "and i want us to build something strong together🥹",
            "and make sure you always have that beautiful smile on your face🥹💕...",
            "always remember that Keith loves youu so muchh my pookie🥺",
            "so so much🥹❤️"
        ],
        finalNote: "can't wait for our date ❤️"
    },

    colors: {
        primary: "#FFB6C1",
        secondary: "#FF69B4",
        accent: "#FF1493",
        backgroundStart: "#FFF0F5",
        backgroundEnd: "#FFE4E1",
        textDark: "#4A4A4A",
        textLight: "#FFFFFF"
    },

    floatingEmojis: ['✨', '💫', '⭐', '🌸', '🌙', '⚡', '🔥', '💥'],

    compatibility: {
        percentage: 100,
        title: "✨ Calculating Our Compatibility ✨",
        messages: [
            "Our hearts are perfectly aligned... 💕",
            "You complete me in every way 🥰",
            "We're meant to be together forever 💫",
            "100% Pure Love & Destiny ✨"
        ]
    },

    music: {
        enabled: true,
        url: "music1/song.mp3",
        volume: 0.15,
        backgroundVolume: 0.02 // changed to 15%
    },

    // WRITING SETTINGS - Celebration letter only
    writing: {
        enabled: true,
        penSpeed: 200,
        wordDelay: 400,
        silenceDuration: 5000,
        fadeDuration: 3000,
        paperTexture: true,
        quillEmoji: "🪶",
        ttsEnabled: true,
        ttsRate: 0.9,
        ttsPitch: 1.1,
        ttsVoice: "Google UK English Female",
        quillOffsetX: 5,
        quillOffsetY: -5,
        handwrittenFont: "'Caveat', 'Dancing Script', 'Homemade Apple', cursive",
        typewriterSound: true,
        typewriterSoundUrl: "music1/typewriter.mp3" // add this file
    }
};

window.CONFIG = CONFIG;