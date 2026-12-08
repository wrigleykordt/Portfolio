//#region Standard Page Stuff
document.addEventListener("DOMContentLoaded", () => {
    //#region Header
    const headerHTML = `
    <header class="site-header" id="header">
        <div class="header-container">

            <a href="index.html" class="logo">Wrigley Kordt</a>

            <button type='button' class="menu-toggle" id="menu-toggle" aria-label="Toggle Menu" aria-expanded="false" aria-controls="nav-links">
            &#9776;
            </button>

            <nav class="nav-links" id="nav-links" aria-label="Main Navigation">
                <a href="index.html">Home</a>
                <div class="dropdown">
                    <button class="dropbtn" aria-expanded="false" aria-haspopup="true">
                    Work <span class="arrow">▾</span>
                    </button>
                    <div class="dropdown-content">
                        <a href="sketch.html">Sketch Comedy</a>
                        <a href="broadcast.html">Broadcast</a>
                        <a href="establishing-shot.html">Establishing Shot</a>
                    </div>
                </div>
                <a href="about.html">About</a>
                <a href="contact.html">Contact</a>
            </nav>
        </div>
    </header>
    `;
    //#endregion
    //#region Dan Button
    const danSectionHTML = `
        <section id="Dan-Button" class="Dan-Button">
            <div class="button-container" style="padding: 2rem;">
                <a id="SteelyDan" class="link-button">Try Clicking This!</a>
            <audio id="audio-player"></audio>
            <ul id="playlist" hidden>
                <li data-src="./music/BabylonSisters.wav">Babylon Sisters</li>
                <li data-src="./music/HeyNineteen.wav">Hey Nineteen</li>
                <li data-src="./music/GlamourProfession.wav">Glamour Profession</li>
                <li data-src="./music/Gaucho.wav">Gaucho</li>
                <li data-src="./music/TimeOutOfMind.wav">Time Out of Mind</li>
                <li data-src="./music/MyRival.wav">My Rival</li>
                <li data-src="./music/DoItAgain.wav">Do It Again</li>
                <li data-src="./music/TheFez.wav">The Fez</li>
                <li data-src="./music/ChainLightning.wav">Chain Lightning</li>
                <li data-src="./music/BlackCow.wav">Black Cow</li>
                <li data-src="./music/DeaconBlues.wav">Deacon Blues</li>
                <li data-src="./music/Josie.wav">Josie</li>
            </ul>
            </div>
        </section>
    `;
    //#endregion
    //#region Footer
    const footerHTML= `
        <footer style="padding-top: 2rem;" class="footer">
                <div class="container-two-columns" style="padding-bottom: 2rem;">
                <div class="container-two-columns">
                    <div class="column">
                        <p style="margin-bottom: 0.4rem;">My Work</p>
                        <a href="sketch.html" class="link" style=" display: block; font-size: 0.8rem; margin-bottom: 0.25rem;">Sketch Comedy</a>
                        <a href="broadcast.html" class="link" style="display: block; font-size: 0.8rem; margin-bottom: 0.25rem;">Broadcast</a>
                        <a href="establishing-shot.html" class="link" style="display: block; font-size: 0.8rem; margin-bottom: 0.25rem;">Establishing Shot</a>
                    </div>
                    <div class="column">
                        <p style="margin-bottom: 0.4rem;">Learn More</p>
                        <a href="about.html" class="link" style="display: block; font-size: 0.8rem; margin-bottom: 0.25rem;">About</a>
                        <a href="contact.html" class="link" style="display: block; font-size: 0.8rem; margin-bottom: 0.25rem;">Contact</a>
                        <a href="WrigleyKordt_Resume.pdf" target="_blank" class="link" style="display: block; font-size: 0.8rem; margin-bottom: 0.25rem;">Resume</a>
                    </div>
                </div>
                <div class="column">
                    <p hidden>Put Stuff Here?</p>
                </div>
            </div>
            <p style="font-size: 0.8rem; text-align: center;">&copy; 2026 Wrigley Kordt. All rights reserved.</p>
        </footer>
    `;
    //#endregion
    document.body.insertAdjacentHTML("afterbegin", headerHTML);
    document.body.insertAdjacentHTML("beforeend", danSectionHTML + footerHTML);

    const header = document.getElementById('header');
    const menuToggle = document.getElementById('menu-toggle');
    const navLinks = document.getElementById('nav-links');

// Transparent Header Transition
    if (header) {
        window.addEventListener('scroll', () => {
            if(window.scrollY > 100) {
                header.classList.add('scrolled');
                } else {
                    header.classList.remove('scrolled');
            }
        }, { passive: true });
    }
    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            const isExpanded = navLinks.classList.toggle('active');
            menuToggle.setAttribute('aria-expanded', isExpanded);
        });
    }
});
//#endregion

//#region Steely Dan Mode
document.addEventListener('DOMContentLoaded', () => {
    const button = document.getElementById('SteelyDan');
    const playlist = document.getElementById('playlist');
    const audioPlayer = document.getElementById('audio-player');
    const themeLink = document.getElementById('stylesheet');
    
    if (!button || !playlist || !audioPlayer || !themeLink) return;

    function playTrack(trackElement, startTime = 0) {
        if (!trackElement) return;

        Array.from(playlist.children).forEach(item => item.classList.remove('playing'));
        trackElement.classList.add('playing');

        const src = trackElement.getAttribute('data-src');
        audioPlayer.src = src;
        audioPlayer.currentTime = startTime;

        localStorage.setItem('danTrackSrc', src);

        const playPromise = audioPlayer.play();
        if (playPromise !== undefined) {
            playPromise.catch(() => {
                const resumeAudio = () => {
                    if (localStorage.getItem('DanMode') === 'true') {
                        audioPlayer.play().then(() => {
                            document.removeEventListener('click', resumeAudio);
                            document.removeEventListener('keydown', resumeAudio);
                            window.removeEventListener('scroll', resumeAudio);
                        }).catch(() => {
                        });
                    }
                };

                document.addEventListener('click', resumeAudio);
                document.addEventListener('keydown', resumeAudio);
                window.addEventListener('scroll', resumeAudio, { passive: true });
            });
        }
    }
    function shuffleAndPlay() {
        const items = Array.from(playlist.children);
        for (let i = items.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [items[i], items[j]] = [items[j], items[i]];
        }
        items.forEach(item => playlist.appendChild(item));

        playTrack(playlist.firstElementChild);
    }
    function enableDanMode(isPageLoad = false) {
        localStorage.setItem('DanMode', 'true');
        themeLink.setAttribute('href', 'style-sd.css');
        button.textContent = 'Take Me Back!';

        if (isPageLoad) {
            const savedSrc = localStorage.getItem('danTrackSrc');
            const savedTime = parseFloat(localStorage.getItem('danTrackTime')) || 0;
            const savedTrack = Array.from(playlist.children).find(
                li => li.getAttribute('data-src') === savedSrc
            );

            if (savedTrack) {
                playTrack(savedTrack, savedTime);
                return;
            }
        }
        shuffleAndPlay();
    }
    function disableDanMode() {
        localStorage.setItem('DanMode', 'false');
        localStorage.removeItem('danTrackSrc');
        localStorage.removeItem('danTrackTime');
        themeLink.setAttribute('href', 'style.css');
        button.textContent = 'Try Clicking This!';
        audioPlayer.pause();
        audioPlayer.currentTime = 0;
    }
    if (localStorage.getItem('DanMode') === 'true') {
        enableDanMode(true);
    }
    button.addEventListener('click', () => {
        const isCurrentlyDan = localStorage.getItem('DanMode') === 'true';
        if (isCurrentlyDan) {
            disableDanMode();
        } else {
            enableDanMode(false);
        }
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    audioPlayer.addEventListener('timeupdate', () => {
        if (localStorage.getItem('DanMode') === 'true') {
            localStorage.setItem('danTrackTime', audioPlayer.currentTime);
        }
    });
    audioPlayer.addEventListener('ended', () => {
        localStorage.setItem('danTrackTime', 0);
        const currentTrack = playlist.querySelector('.playing');
        const nextTrack = currentTrack ? currentTrack.nextElementSibling : null;

        if (nextTrack) {
            playTrack(nextTrack);
        } else {
            shuffleAndPlay();
        }
    });
});
//#endregion