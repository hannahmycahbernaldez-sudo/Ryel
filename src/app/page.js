"use client";

import { useState, useEffect } from "react";

export default function Home() {
  const [isOpen, setIsOpen] = useState(false);
  const [showSunflower, setShowSunflower] = useState(false);
  const [showHearts, setShowHearts] = useState(false);
  const [showChristmas, setShowChristmas] = useState(true);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentSong, setCurrentSong] = useState("/palagi.mp3");

  // SONG LIST
  const songs = [
    {
      title: "Palagi",
      artist: "TJ Monterde",
      file: "/palagi.mp3",
      cover: "/palagi.png",
    },
    {
      title: "Libu-libong Buwan",
      artist: "Kyle Raphael",
      file: "/libu.mp3",
      cover: "/libu.png",
    },
    {
      title: "Last Night on Earth",
      artist: "Green Day",
      file: "/last.mp3",
      cover: "/last.png",
    },
    {
      title: "Walong Bilyon",
      artist: "TJ Monterde",
      file: "/walo.mp3",
      cover: "/walo.png",
    },
    {
      title: "Bawat Piyesa",
      artist: "Munimuni",
      file: "/bawat.mp3",
      cover: "/bawat.png",
    },
    {
      title: "Tahanan",
      artist: "Munimuni",
      file: "/tahanan.mp3",
      cover: "/tahanan.png",
    },
    {
      title: "Your Universe",
      artist: "Rico Blanco",
      file: "/your.mp3",
      cover: "/your.png",
    },
    {
      title: "Sigurado",
      artist: "TJ Monterde",
      file: "/sigurado.mp3",
      cover: "/sigurado.png",
    },
    {
      title: "Balisong",
      artist: "Rivermaya",
      file: "/balisong.mp3",
      cover: "/balisong.png?v=2",
    },
  ];

  // CHRISTMAS CONFETTI
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowChristmas(false);
    }, 5500);

    return () => clearTimeout(timer);
  }, []);

  // AUTOMATICALLY PLAY MUSIC WHEN WEBSITE OPENS
  useEffect(() => {
    const audio = document.getElementById("backgroundMusic");

    if (audio) {
      audio.play()
        .then(() => {
          setIsPlaying(true);
        })
        .catch(() => {
          setIsPlaying(false);
          console.log("Autoplay was blocked. Please press Play Music.");
        });
    }
  }, []);

  const christmasConfetti = Array.from({ length: 40 }, (_, i) => ({
    left: `${(i * 17) % 100}%`,
    delay: `${(i % 10) * 0.15}s`,
    duration: `${3 + (i % 3)}s`,
  }));

  const handleExplore = () => {
    if (showSunflower) return;

    setShowSunflower(true);

    setTimeout(() => {
      setShowSunflower(false);

      document.getElementById("soundtrack")?.scrollIntoView({
        behavior: "smooth",
      });
    }, 1800);
  };

  const handleOpenLetter = () => {
    if (isOpen) return;

    setIsOpen(true);
    setShowHearts(true);

    setTimeout(() => {
      setShowHearts(false);
    }, 1800);
  };

  // MUSIC PLAY / PAUSE
  const handleMusic = () => {
    const audio = document.getElementById("backgroundMusic");

    if (!audio) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      audio.play()
        .then(() => {
          setIsPlaying(true);
        })
        .catch((error) => {
          console.log("Music playback failed:", error);
        });
    }
  };

  // PLAY A SELECTED SONG
  const handleSongPlay = (song) => {
    const audio = document.getElementById("backgroundMusic");

    if (!audio) return;

    if (currentSong === song.file && isPlaying) {
      audio.pause();
      setIsPlaying(false);
      return;
    }

    audio.src = song.file;
    audio.load();
    setCurrentSong(song.file);

    audio.play()
      .then(() => {
        setIsPlaying(true);
      })
      .catch((error) => {
        setIsPlaying(false);
        console.log("Music playback failed:", error);
      });
  };

  const sunflowerPositions = [
    ["-180px", "-220px"],
    ["-80px", "-280px"],
    ["80px", "-250px"],
    ["190px", "-180px"],
    ["260px", "-50px"],
    ["200px", "130px"],
    ["100px", "230px"],
    ["-100px", "250px"],
    ["-230px", "130px"],
    ["-270px", "-30px"],
    ["-150px", "40px"],
    ["40px", "-80px"],
    ["150px", "70px"],
    ["-40px", "150px"],
    ["280px", "220px"],
    ["-300px", "-200px"],
    ["30px", "-320px"],
    ["-40px", "300px"],
  ];

  const heartPositions = [
    ["-180px", "-220px"],
    ["-80px", "-280px"],
    ["80px", "-250px"],
    ["190px", "-180px"],
    ["260px", "-50px"],
    ["200px", "130px"],
    ["100px", "230px"],
    ["-100px", "250px"],
    ["-230px", "130px"],
    ["-270px", "-30px"],
    ["-150px", "40px"],
    ["40px", "-80px"],
    ["150px", "70px"],
    ["-40px", "150px"],
    ["280px", "220px"],
    ["-300px", "-200px"],
    ["30px", "-320px"],
    ["-40px", "300px"],
  ];

  return (
    <main className="min-h-screen bg-[#FFF8F5] text-[#5C3042]">

      {/* MERRY CHRISTMAS CONFETTI */}
      {showChristmas && (
        <div className="christmas-confetti-container">
          {christmasConfetti.map((item, index) => (
            <span
              key={index}
              className="christmas-confetti"
              style={{
                left: item.left,
                animationDelay: item.delay,
                animationDuration: item.duration,
              }}
            >
              MERRY CHRISTMAS, RYEL!
            </span>
          ))}
        </div>
      )}

      {/* NAVBAR */}
      <nav className="flex items-center justify-between px-8 py-6 md:px-16">
        <h2 className="text-2xl font-bold">
          for Ryel.
        </h2>

        <div className="hidden gap-8 text-sm md:flex">
          <a href="#home" className="transition hover:text-[#AD526F]">
            Home
          </a>
          <a href="#soundtrack" className="transition hover:text-[#AD526F]">
            Playlist
          </a>
          <a href="#about" className="transition hover:text-[#AD526F]">
            About
          </a>
          <a href="#memories" className="transition hover:text-[#AD526F]">
            Memories
          </a>
          <a href="#letter" className="transition hover:text-[#AD526F]">
            Letter
          </a>
        </div>
      </nav>

      {/* BACKGROUND MUSIC */}
      <audio
        id="backgroundMusic"
        src={currentSong}
        loop
        preload="auto"
        onEnded={() => setIsPlaying(false)}
        onPause={() => setIsPlaying(false)}
        onPlay={() => setIsPlaying(true)}
      />

      {/* MUSIC BUTTON */}
      <button
        onClick={handleMusic}
        className="fixed bottom-6 right-6 z-[150] flex items-center gap-2 rounded-full bg-[#AD526F] px-6 py-4 text-sm font-medium text-white shadow-xl transition duration-300 hover:-translate-y-1 hover:bg-[#91415F]"
      >
        {isPlaying ? (
          <>
            <span>❚❚</span>
            Pause Music
          </>
        ) : (
          <>
            <span>♫</span>
            Play Music
          </>
        )}
      </button>

      {/* HERO SECTION */}
      <section
        id="home"
        className="relative flex min-h-[80vh] flex-col items-center justify-center overflow-hidden bg-[url('/Ryel.png')] bg-cover bg-center bg-no-repeat px-6 text-center text-white"
      >
        <div className="absolute inset-0 bg-black/40"></div>

        <div className="relative z-10 flex w-full flex-col items-center">
          <p className="mb-6 text-xs tracking-[4px] text-white">
            A SPECIAL CHRISTMAS EDITION · 2026
          </p>

          <h1 className="text-center text-5xl font-bold leading-tight md:text-8xl">
            A Little Something,
            <br />
            <span className="font-serif italic text-[#FCE4EC]">
              Just for You.
            </span>
          </h1>

          <p className="mx-auto mt-6 w-full max-w-md text-center text-sm leading-7 text-white md:text-base">
            A little collection of moments, memories, and words that remind you how special you are to me.
          </p>

          <button
            onClick={handleExplore}
            disabled={showSunflower}
            className="mt-8 rounded-full bg-[#AD526F] px-8 py-4 text-white transition hover:-translate-y-1 hover:bg-[#91415F] disabled:opacity-70"
          >
            Explore 🌻
          </button>
        </div>
      </section>

      {/* SCATTERING SUNFLOWERS */}
      {showSunflower && (
        <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden">
          {sunflowerPositions.map(([x, y], index) => (
            <span
              key={index}
              className="sunflower-burst absolute left-1/2 top-1/2"
              style={{
                "--x": x,
                "--y": y,
                animationDelay: `${index * 0.035}s`,
              }}
            >
              🌻
            </span>
          ))}
        </div>
      )}

      {/*SOUNDTRACK SECTION */}
      <section
        id="soundtrack"
        className="bg-[#FCE4EC] px-5 py-20 md:px-20"
      >
        <div className="mb-10 text-center">
          <p className="mb-3 text-xs tracking-[4px] text-[#AD526F]">
            SONGS THAT REMIND ME OF YOU
          </p>

          <h2 className="text-4xl font-serif text-[#5C3042] md:text-5xl">
            My Playlist ♡
          </h2>
        </div>

        {/* 3 COLUMNS */}
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {songs.map((song) => (
            <div
            key={song.title}
            className="flex items-center gap-3 rounded-xl border border-[#AD526F] bg-[#FFF8F5] p-3 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
          >
              <img
                src={song.cover}
                alt={`${song.title} cover`}
                className="h-14 w-14 shrink-0 rounded-lg object-cover"
              />

              <div className="min-w-0 flex-1">
                <h3 className="truncate text-sm font-bold text-[#5C3042]">
                  {song.title}
                </h3>

                <p className="truncate text-xs text-[#AD526F]">
                  {song.artist || "Unknown Artist"}
                </p>
              </div>

              <button
                onClick={() => handleSongPlay(song)}
                aria-label={
                  currentSong === song.file && isPlaying
                    ? `Pause ${song.title}`
                    : `Play ${song.title}`
                }
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#AD526F] text-white transition hover:bg-[#91415F]"
              >
                {currentSong === song.file && isPlaying ? "❚❚" : "♫"}
              </button>
            </div>
          ))}
        </div>

        <p className="mt-10 text-center font-serif text-sm italic text-[#AD526F]">
          Every song has a story, and some of them remind me of you. ♡
        </p>
      </section>

      {/* ABOUT SECTION */}
      <section
        id="about"
        className="bg-[#FFF8F5] px-8 py-24 text-center md:px-32"
      >
        <p className="mb-3 text-xs tracking-[4px] text-[#AD526F]">
          A LITTLE INTRODUCTION
        </p>

        <h2 className="mb-6 text-4xl font-serif text-[#5C3042]">
          You Are Loved.
        </h2>

        <p className="mx-auto max-w-xl leading-8 text-[#80596A]">
          This little website is dedicated to you, Ryel. A person
          who makes my life more meaningful. Someone I
          appreciate more than words can explain.
        </p>
      </section>

      {/* MEMORIES SECTION */}
      <section
        id="memories"
        className="bg-[#FCE4EC] px-8 py-24 md:px-20"
      >
        <div className="mb-12 text-center">
          <p className="mb-3 text-xs tracking-[4px] text-[#AD526F]">
            LITTLE MOMENTS, BIG MEMORIES
          </p>

          <h2 className="text-4xl font-serif text-[#5C3042] md:text-5xl">
            Our Little Memories.
          </h2>

          <p className="mt-4 text-[#80596A]">
            Every picture holds a story worth remembering.
          </p>
        </div>

        <div className="mx-auto grid max-w-5xl gap-8 sm:grid-cols-2 lg:grid-cols-3">

          {/* MEMORY 1 */}
          <div className="rotate-[-2deg] rounded-sm bg-white p-4 shadow-lg transition hover:-translate-y-2 hover:rotate-0">
            <img
              src="/1.png"
              alt="Our memory one"
              className="h-64 w-full object-cover"
            />

            <h3 className="mt-4 text-center font-serif text-xl text-[#5C3042]">
              First Picture Together ♡
            </h3>

            <p className="mt-2 text-center text-sm text-[#A17C8C]">
              A moment I'll always treasure.
            </p>
          </div>

          {/* MEMORY 2 */}
          <div className="rotate-2 rounded-sm bg-white p-4 shadow-lg transition hover:-translate-y-2 hover:rotate-0">
            <img
              src="/2.png"
              alt="Our memory two"
              className="h-64 w-full object-cover"
            />

            <h3 className="mt-4 text-center font-serif text-xl text-[#5C3042]">
              Our First Samal ♡
            </h3>

            <p className="mt-2 text-center text-sm text-[#A17C8C]">
              Thank you for these memories.
            </p>
          </div>

          {/* MEMORY 3 */}
          <div className="-rotate-1 rounded-sm bg-white p-4 shadow-lg transition hover:-translate-y-2 hover:rotate-0">
            <img
              src="/3.png"
              alt="Our memory three"
              className="h-64 w-full object-cover"
            />

            <h3 className="mt-4 text-center font-serif text-xl text-[#5C3042]">
              Our First TJ Concert ♡
            </h3>

            <p className="mt-2 text-center text-sm text-[#A17C8C]">
              One of my favorite memories.
            </p>
          </div>

        </div>
      </section>

      {/* LETTER SECTION */}
      <section
        id="letter"
        className="bg-[#AD526F] px-8 py-24 text-center text-white"
      >
        <p className="mb-4 text-xs tracking-[4px] text-[#FCE4EC]">
          WORDS FROM MY HEART
        </p>

        <h2 className="mb-6 text-4xl font-serif">
          A Letter For You ♡
        </h2>

        <p className="mx-auto mb-8 max-w-xl leading-8 text-[#FCE4EC]">
          There are things I want you to know and appreciate about yourself.
        </p>

        {!isOpen ? (
          <button
            onClick={handleOpenLetter}
            className="rounded-full bg-[#FFF8F5] px-8 py-4 text-[#AD526F] transition hover:scale-105 hover:bg-[#FCE4EC]"
          >
            Open My Letter 💌
          </button>
        ) : (
          <div className="mx-auto max-w-2xl rounded-2xl bg-[#FFF8F5] p-8 text-left text-[#5C3042] shadow-2xl md:p-12">

            <p className="mb-6 text-sm text-[#AD526F]">
              DECEMBER 25, 2026
            </p>

            <h3 className="mb-6 text-3xl font-serif">
              To My Dearest Ryel,
            </h3>

            <p className="leading-8">
              Merry Christmas, my lablab! ❤️
              <br /><br />
              I just want to tell you nga na-appreciate tika kaayo. Every little thing nga gibuhat nimo pra nko, thank you kaayo.
              Thank you for making time para satoa. Thank you for being so understanding. Thank you for being so patient with me. Thank you kay ga huna2 ka sako kada lihok nimo.
              Thank you for always including me and for taking care of me.
              Also, please ayaw pagbag-o kung unsa ka sa ako. Please be more patient pa sakoa hehe.
              Please taasa pa imong pasensya hehe.
              <br /><br />
              Ayaw kalimot nga naa ra ko diri permi. Ayaw sariliha imong probs or anything nga naga-bother sa imo.
              Don't be too independent kay I'm here man.
              Unta dili ka makalimot nga naa ra ko dri andam maminaw sa imo hehe.
              Please ampingi imong kaugalingon kay ma worry kaayo ko if naa kay bation.
              <br /><br />
              I'm grateful for every
              memory we share, and I look forward
              to making more beautiful memories with you. More Christmas and New Years na i celebrate pa nato.
              And I hope na puhon, celebrating Christmas dili na inani ka bug-at.
              <br /><br />
              “Grief has no timeline. Take all the time you need. There's no right or wrong way to miss someone.”
              <br /><br />
              Wishing you happiness, joy and peace. I hope you always see how much you are loved and appreciated, not just by me but also by the people around you.
              May you never lose the good heart that makes you who you are. I hope ma heal ka from the things you don't always talk about.
              <br /><br />
              I appreciate you more than words can explain. I LOVE YOU ALWAYS AND FOREVER, Ryel.❤️
              <br /><br />
              With love,
            </p>

            <p className="mt-6 font-serif text-2xl italic text-[#AD526F]">
              Eight ♡
            </p>

          </div>
        )}
      </section>

      {/* SCATTERING HEARTS */}
      {showHearts && (
        <div className="pointer-events-none fixed inset-0 z-[100] overflow-hidden">
          {heartPositions.map(([x, y], index) => (
            <span
              key={index}
              className="heart-burst absolute left-1/2 top-1/2"
              style={{
                "--x": x,
                "--y": y,
                animationDelay: `${index * 0.035}s`,
              }}
            >
              {["❤️", "💕", "💗", "💖"][index % 4]}
            </span>
          ))}
        </div>
      )}

      {/* FOOTER */}
      <footer className="bg-[#FFF8F5] py-8 text-center text-sm text-[#AD526F]">
        Made with love ♡ · Christmas 2026
      </footer>

    </main>
  );
}
