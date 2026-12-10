(() => {
  const screen = document.getElementById('intro-screen');
  const wrap = screen?.querySelector('.intro-character-wrap');
  const main = wrap?.querySelector('.intro-character:not(.ghost)');
  if (!screen || !wrap || !main) return;

  const style = document.createElement('style');
  style.textContent = `
    .intro-character-wrap {
      height: min(58vh, 540px) !important;
      width: min(78vw, 760px) !important;
      bottom: 0 !important;
      animation: zakStillArrival 6.8s cubic-bezier(.18,.72,.2,1) both !important;
      filter: drop-shadow(0 22px 42px #000e) !important;
    }
    .intro-character-wrap .intro-character.ghost,
    .intro-character-wrap .intro-blink { display:none !important; }
    .intro-character-wrap > .intro-character:not(.ghost) {
      object-fit:contain !important;
      image-rendering:auto;
      filter:none !important;
    }
    .intro-glitch-gif {
      position:fixed;
      z-index:5;
      left:50%;
      top:16%;
      width:min(28vw,260px);
      max-height:48vh;
      height:auto;
      object-fit:contain;
      transform:translateX(-50%);
      opacity:0;
      pointer-events:none;
      filter:drop-shadow(0 0 26px #a95bff66);
      animation:zakGifCut 6.8s steps(1,end) both;
    }
    @keyframes zakStillArrival {
      0% { opacity:0; transform:translateX(-50%) translateY(2%) scale(1.01); filter:blur(0); }
      8%,34% { opacity:1; transform:translateX(-50%) translateY(0) scale(1.035); filter:blur(0); }
      43%,100% { opacity:0; transform:translateX(-50%) translateY(-1%) scale(1.06); filter:blur(0); }
    }
    @keyframes zakGifCut {
      0%,36% { opacity:0; }
      38%,78% { opacity:1; }
      86%,100% { opacity:0; }
    }
    .intro-screen.leaving .intro-glitch-gif { animation:zakGifExit .95s steps(6,end) both; }
    @keyframes zakGifExit {
      0% { opacity:1; transform:translateX(-50%) scale(1); filter:none; }
      35% { opacity:.85; transform:translateX(calc(-50% - 12px)) skewX(-4deg); filter:hue-rotate(80deg); }
      70% { opacity:.4; transform:translateX(calc(-50% + 15px)) scale(1.08); filter:contrast(2) saturate(2); }
      100% { opacity:0; transform:translateX(-50%) scale(1.2); filter:blur(6px); }
    }
    @media(max-width:760px) {
      .intro-character-wrap { height:min(54vh,500px) !important; width:90vw !important; }
      .intro-glitch-gif { width:min(62vw,240px); top:23%; max-height:42vh; }
    }
  `;
  document.head.appendChild(style);

  main.src = '/assets/zak-intro-hq.webp';
  const gif = document.createElement('img');
  gif.className = 'intro-glitch-gif';
  gif.src = '/assets/zak-glitch.webp';
  gif.alt = '';
  gif.setAttribute('aria-hidden','true');
  screen.appendChild(gif);
})();