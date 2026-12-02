if (window.parent !== window && new URLSearchParams(location.search).has('editor')) {
  document.querySelector('.reserve-header a').href = './index.html' + location.search;
  document.querySelector('.reserve-skip').href = './index.html' + location.search + '#top';
}

document.querySelector('.reserve-button').addEventListener('click', () => {
  const status = document.querySelector('.reserve-status');
  status.textContent = 'Preview only. Payment is not enabled.';
  status.hidden = false;
});

// ImpactShake reference: https://remocn.dev/docs/camera/impact-shake.md
const prices = document.querySelector('.reserve-prices');
const impactTime = 7 * 1000 / 30;

function playPriceImpact() {
  prices.animate([
    { opacity: 0, transform: 'translateY(-34px) scaleY(1.04)', easing: 'cubic-bezier(.68,.05,.95,.6)', offset: 0 },
    { opacity: 1, transform: 'translateY(0) scale(1.018,.94)', transformOrigin: 'center bottom', offset: .35 },
    { opacity: 1, transform: 'translate(-5px,-3px) rotate(-.35deg)', offset: .43 },
    { transform: 'translate(4px,1px) rotate(.24deg)', offset: .51 },
    { transform: 'translate(-2px,-1px) rotate(-.14deg)', offset: .59 },
    { transform: 'translateX(1px)', offset: .68 },
    { transform: 'none', offset: 1 },
  ], { duration: impactTime / .35 });

  // Spread four overlapping puffs from each bottom corner, on the same impact beat.
  const edge = prices.offsetLeft;
  const base = prices.offsetTop + prices.offsetHeight;
  for (const direction of [-1, 1]) {
    for (const [index, distance] of [22, 34, 46, 57].entries()) {
      const puff = document.createElement('span');
      puff.className = 'reserve-impact-dust';
      puff.setAttribute('aria-hidden', 'true');
      const x = direction < 0 ? edge + 21 : edge + prices.offsetWidth - 21;
      puff.style.left = (x - 27 - direction * index * 4) + 'px';
      puff.style.top = (base - 20 - index * 3) + 'px';
      prices.parentElement.append(puff);
      const burst = puff.animate([
        { opacity: 0, transform: 'scale(.28)' },
        { opacity: .92 - index * .1, transform: 'translate(' + direction * 10 + 'px,-5px) scale(.85)', offset: .2 },
        { opacity: 0, transform: 'translate(' + direction * distance + 'px,-' + (14 + index * 7) + 'px) scale(1.65)' },
      ], { delay: impactTime + index * 28, duration: 470 + index * 45, easing: 'ease-out', fill: 'backwards' });
      burst.finished.then(() => puff.remove(), () => puff.remove());
    }
  }
}

let automaticPlayback;
let played = false;

function schedulePriceImpact() {
  clearTimeout(automaticPlayback);
  if (played || document.hidden) return;
  automaticPlayback = setTimeout(() => {
    if (document.hidden) return;
    prices.scrollIntoView({ block: 'center', behavior: 'instant' });
    played = true;
    playPriceImpact();
  }, 500);
}

window.addEventListener('pageshow', schedulePriceImpact);
document.addEventListener('visibilitychange', schedulePriceImpact);
