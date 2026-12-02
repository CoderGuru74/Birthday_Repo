/* =========================================================================
   config.js  ·  "Your Name in Lights"  ·  Birthday-Website
   ========================================================================= */
   window.BDAY_CONFIG = {

    /* ---------- 1. Who it's for --------------------------------------------- */
    name: "Dodo",          // her name, the way you'd write it in a sentence
    nickname: "Betuuu",    // what you call her. "" = use her name instead
    lights: "HBD KITKAT",    // what the sign spells at the big moment (up to 20 letters)
    portrait: "assets/images/person.jpeg",  // her picture for the "Starring" slide. "" = none
  
    /* ---------- 2. Who it's from -------------------------------------------- */
    from: "Shubham",       // your name
    replyLink: "",         // optional: e.g. "https://wa.me/91XXXXXXXXXX"
  
    /* ---------- 3. Dates and clocks ----------------------------------------- */
    birthdayDate: "",      // optional: "YYYY-MM-DD" to lock with a countdown until midnight
    locale: "en-IN",       // date format
    clock: "12h",          // "12h" shows 12:03 AM, "24h" shows 00:03
  
    /* ---------- 4. The cake -------------------------------------------------- */
    age: null,             // optional: set a number like 19 for number candles, or null for plain candles
    candles: 5,            // how many plain candles when age is null (1 to 9)
  
    /* ---------- 5. Photos (1 to 12, any shape) ------------------------------- */
    photos: [
      { src: "assets/images/photo1.jpeg", caption: "" },
      { src: "assets/images/photo2.jpeg", caption: "" },
      { src: "assets/images/photo3.jpeg", caption: "" },
      { src: "assets/images/photo4.jpeg", caption: "" },
      { src: "assets/images/photo5.jpeg", caption: "" },
    ],
  
    /* ---------- 6. Music ----------------------------------------------------- */
    music: {
      src: "assets/audio/hbd.mp3",   // replace hbd.mp3 in assets/audio/ or update this filename
      volume: 0.9,
      nameAt: 50.36,
      beat: 0.673,
      songLength: 77.45
    },
  
    /* ---------- 7. Your message ---------------------------------------------- */
    // Grouped cleanly (4-5 lines per card) so each cue card reads smoothly without auto-splitting
    message: `
  There is someone...
  who makes my world a little more beautiful.
  Someone...
  whose smile can make my worst days better.
  And that someone is YOU, betuuu. ❤️
  
  Today is not just another day...
  Today is the day my favourite human was born.
  The day someone came into this world...
  who would eventually become my entire little world.
  
  I don't know how to explain...
  how much you actually mean to me.
  But I know one thing...
  I have never loved someone the way I love you.
  
  You are my favourite notification.
  My favourite conversation.
  My favourite person to annoy.
  And my favourite reason to smile. 🥹
  
  I know...
  things haven't been very easy lately.
  Maybe things are not going the way we imagined.
  Maybe there are things that are hurting us.
  
  But betuuu...
  I want you to know something.
  I am trying my best...
  because I want to see you happy.
  
  I don't want our difficult days...
  to make you forget how beautiful our love is.
  I don't promise a perfect life.
  But I want to keep trying...
  to make a beautiful one with you.
  
  I want to celebrate your little achievements.
  Listen to your endless stories.
  Annoy you for absolutely no reason.
  Hold your hand on difficult days.
  
  And remind you...
  that you are loved.
  Not just on your birthday.
  Not just when you are smiling.
  But even on those days when you don't feel like yourself.
  
  I wish I could collect...
  all the happiness in this world...
  and put it into your little hands.
  
  I wish you could see yourself...
  through my eyes for just one moment.
  Maybe then you would understand...
  how incredibly special you are to me.
  
  And if life ever asks me...
  what my favourite part of this journey was...
  I hope I can smile and say...
  It was the part where I met YOU.
  
  So here's to another year of you...
  another year of your beautiful smile...
  another year of your silly talks...
  and hopefully...
  many more birthdays together.
  
  Keep smiling, my princess.
  Keep dreaming, my little baby.
  Never stop being the adorable person you are.
  
  And whenever life gets difficult...
  remember that you don't have to face everything alone.
  I am here, betuuu. ❤️
  
  Lastly...
  Happy birthday to my first and favourite love.
  My princess.
  My dodoooo.
  My little bacchha.
  
  I LOVE YOUUUUU SOOOOO MUCHHHHH!
  And if I get to choose again...
  I'd still choose you.
  Every single time.
  Happiest birthday, my love. ❤️🧿
  `,
  
    /* ---------- 8. Analytics (optional) -------------------------------------- */
    googleAnalyticsId: "",   // cleared so no data goes to the original author
  
    /* ---------- 9. Every word on the screen ---------------------------------- */
    ui: {
      meta: {
        title: "Happy birthday, {name}"
      },
      chrome: {
        slate: "Scene {n} of {total}",
        soundHint: "(Sound on, if you can)",
        pauseMusic: "Pause music",
        playMusic: "Play music"
      },
      countdown: {
        slug: "INT. A DARK ROOM — NOT YET",
        lead: "Not yet, {nickname}.",
        line: "This room opens at midnight on your birthday.",
        oneDay: "{n} DAY",
        manyDays: "{n} DAYS",
        hint: "(Leave this open. It starts by itself.)",
        timerLabel: "Time left until midnight"
      },
      dark: {
        slug: "INT. A DARK ROOM — {time}",
        leadOfficial: "It’s officially your birthday, {name}.",
        leadToday: "It’s your birthday, {name}.",
        leadDefault: "Happy birthday, {name}.",
        line: "Every light in here is yours to turn on.",
        cordLabel: "Pull for the lights",
        cordAria: "Pull the cord to turn on the lights",
        cordHint: "(A tap works too.)",
        lightsUp: "(Lights up. It’s all for you.)",
        midnight: "(You came at midnight. Of course you did.)",
        playRecord: "Put the record on"
      },
      record: {
        playing: "(It’s your song today.)",
        blocked: "(No sound? Tap Play music, up top.)",
        missing: "(The record’s quiet tonight. The show goes on.)",
        projectorOn: "Turn on the projector"
      },
      projector: {
        starring: "STARRING",
        portraitAlt: "{name}",
        next: "Next photo",
        back: "Back",
        skip: "Skip to the cake",
        counter: "Photo {n} / {total}",
        photoAlt: "Photo {n} of {total}",
        captionHint: "(add a caption in config.js)",
        bringCake: "Bring out the cake"
      },
      cake: {
        enter: "(Candles first. Then a wish.)",
        strike: "Strike a match",
        strikeHint: "(Tap it, or swipe the match along the box.)",
        light: "Light the candles",
        lightHint: "(Touch the flame to each wick, or tap Light the candles.)",
        counter: "{n} of {total} lit",
        candleAria: "Light candle {n} of {total}",
        wish: "Make a wish. Take your time.",
        hold: "Hold to blow out the candles",
        holdLonger: "Hold it a little longer.",
        useMic: "or blow into your mic",
        micNote: "(Nothing is recorded.)",
        listening: "Blow now. I’m listening.",
        micFailed: "Couldn’t hear you. Hold the label instead."
      },
      peak: {
        title: "Happy birthday,",
        wishMade: "(Wish made at {time}. Don’t tell anyone.)",
        openCard: "Open your card",
        encore: "Light your name again",
        sr: "Happy birthday, {name}. Your name is in lights.",
        srCustom: "Happy birthday, {name}. The sign says {lights}."
      },
      card: {
        next: "Next card",
        back: "Back",
        counter: "{n} / {total}",
        cardLabel: "Card {n} of {total}",
        lightsOff: "Turn off the lights",
        readAll: "Read it all at once"
      },
      letter: {
        heading: "For {nickname}",
        stamp: "({date} · {time})",
        signoff: "— {from}",
        save: "Save it as a picture",
        saved: "(Saved. Look in your downloads.)",
        savedIos: "(Press and hold the picture to keep it.)",
        close: "Close",
        fileName: "a-letter-for-{name}"
      },
      curtain: {
        direction: "(The show’s over. One light stays on for you.)",
        title: "Happy birthday, {name}.",
        playbill: "Opening night · {date} · {time}",
        credit: "Lights, music and words by {from}.",
        replay: "Start from the top",
        relight: "or light the candles again",
        reply: "Write back to {from}",
        replyNoName: "Write back"
      },
      rehearsal: {
        heading: "REHEARSAL NOTES",
        start: "(Tap anywhere to start the show.)",
        roll: "(Rehearsal: {scene}. Tap anywhere to roll.)",
        photoFailed: "{file} didn’t load, so it’s skipped.",
        tooManyPhotos: "Only the first 12 photos are shown.",
        portraitFailed: "{file} didn’t load. The Starring slide shows the name only.",
        musicFailed: "{file} didn’t load. The show runs without music.",
        songSync: "Your song isn’t {seconds} seconds long, so the big moment restarts it from the top.",
        signTrimmed: "The sign fits 20 characters, so it shows “{lights}”.",
        signEmoji: "The sign can’t light up emoji (a heart works), so it shows “{lights}”.",
        signSmall: "On phones the sign comes out small. A shorter word, or two words, reads bigger.",
        dateInvalid: "birthdayDate “{value}” isn’t a date like 2026-12-01, so there’s no countdown.",
        cardSplit: "A card had more than 5 lines, so it was split to fit.",
        replyRefused: "replyLink should start with https://, so the Write back button is hidden.",
        missingText: "Some words are missing in config.js: {key}.",
        unknownWord: "{key} has {word}, which the page doesn’t know, so it’s left out. Check the spelling."
      }
    }
  };