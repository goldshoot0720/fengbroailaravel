<svg class="home-landscape" aria-hidden="true" focusable="false" viewBox="0 0 900 260" preserveAspectRatio="xMaxYMax meet">
    <defs>
        <linearGradient id="mist">
            <stop stop-color="var(--sky)" />
            <stop offset=".5" stop-color="var(--sky)" stop-opacity="0" />
        </linearGradient>
        <path id="fir" d="M0 0l-5 15 3-1-6 12 4-1-7 13 6-2-9 13 12-2v7h4v-7l12 2-9-13 6 2-7-13 4 1-6-12 3 1Z"/>
    </defs>
    <circle cx="592" cy="101" r="62" fill="var(--sun)" />
    <path fill="var(--ridge)" d="M0 140L153 93 185 101 245 79 267 85 311 70 340 86 398 59 421 65 444 51 526 95 559 98 605 126 684 91 722 79 802 39 900 88V260H0Z"/>
    <path fill="var(--hills)" d="M0 133L147 120 258 89 333 112 365 109 420 131 460 125 527 145 612 158 680 128 732 120 825 76 900 55V260H0Z"/>
    <path fill="var(--lake)" d="M0 158H900V260H0Z"/>
    <path fill="var(--light)" d="M528 161h121l-92 4zm24 11h73l-19 3zm-31 10h123l-80 4zm43 15h58l-24 3zm-59 12h134l-65 4z"/>
    <path fill="var(--forest)" d="M0 95Q177 87 309 142L403 156 478 178 301 182 436 204 546 242 741 260H0ZM900 89L837 101 745 153 659 170 900 173Z"/>
    <g fill="var(--pine)">
        <path d="M900 137L808 179 748 186 684 215 600 231 525 260H900Z"/>
        <?php foreach ([[697,176,.65],[725,146,1],[744,153,.75],[790,103,1.6],[816,126,1],[843,54,2.3],[879,89,1.6],[897,32,2.7]] as [$x,$y,$scale]): ?>
            <use href="#fir" transform="translate(<?= $x ?> <?= $y ?>) scale(<?= $scale ?>)"/>
        <?php endforeach; ?>
    </g>
    <path fill="none" stroke="var(--pine)" stroke-width="2.5" stroke-linecap="round" d="M478 32q10 0 15 7 4-8 14-10m-3 23q7 0 10 5 4-6 10-7m-71-5q6 0 9 4 2-5 8-6"/>
    <path fill="url(#mist)" d="M0 0H900V260H0Z"/>
</svg>
