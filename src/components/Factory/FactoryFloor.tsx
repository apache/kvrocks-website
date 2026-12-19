import React from 'react';

// The drawing and all motion paths use the original illustration's 1157 × 860 coordinates.
const cycle = 1.8;
const period = `${cycle}s`;

function Carton() {
  return (
    <g id="kv-carton">
      <path fill="#435b87" opacity=".26" d="M-28 0 1-17 38 3 9 20Z" />
      <path fill="#bd8848" d="M-28-33 0-17 2 15 0 16-28 0Z" />
      <path fill="#e3b86e" d="M0-17 28-33V0L0 16Z" />
      <path fill="#f4d488" d="M-28-33 0-49 28-33 0-17Z" />
      <path fill="#fff2d2" d="M-17-39-12-42 17-26 11-23ZM-17-26 12-42 17-39-11-23Z" />
      <path fill="#e8dbc9" d="M11-23 17-26V6L11 10Z" />
      <path fill="#d5baa1" d="M-17-26-11-23V10L-17 6Z" />
    </g>
  );
}

// Each belt starts and ends behind a machine. Stagger identical paths by one
// production cycle, so the first and last frame have exactly the same spacing.
function Parcels({path, count, infeed = false}: {path: string; count: number; infeed?: boolean}) {
  return (
    <>
      {Array.from({length: count}, (_, i) => (
        <g key={i}>
          <animateMotion
            path={path}
            dur={`${count * cycle}s`}
            begin={`-${i * cycle}s`}
            repeatCount="indefinite"
          />
          <use href="#kv-carton" />
          <use href="#kv-stamp">
            {infeed && (
              <animate
                attributeName="opacity"
                calcMode="discrete"
                values="0;1"
                keyTimes="0;.58"
                begin={`-${i * cycle}s`}
                dur={`${count * cycle}s`}
                repeatCount="indefinite"
              />
            )}
          </use>
        </g>
      ))}
    </>
  );
}

function Conveyor({id, surface, transform}: {id: string; surface: string; transform: string}) {
  return (
    <g>
      <clipPath id={id}>
        <path d={surface} />
      </clipPath>
      <g clipPath={`url(#${id})`}>
        <path d={surface} fill="#adbdd4" />
        <path
          d="M-60 0H440"
          transform={transform}
          stroke="#ddedff"
          strokeWidth="60"
          strokeDasharray="1.6 28.4">
          <animate
            attributeName="stroke-dashoffset"
            from="0"
            to="-90"
            dur={period}
            repeatCount="indefinite"
          />
        </path>
      </g>
    </g>
  );
}

function PackingArm() {
  const times = '0;.1;.2;.35;.5;.6;.75;.93;1';
  const angles = [-5, -4, 0, 7, 14, 17, 9, -3, -5];
  return (
    <g>
      <g transform="translate(296 320)">
        <g>
          <animateTransform
            attributeName="transform"
            type="rotate"
            values={angles.join(';')}
            keyTimes={times}
            dur={period}
            repeatCount="indefinite"
          />
          <g fill="none" strokeLinecap="round" strokeLinejoin="round">
            <path d="M11-3-3-57 11-114" stroke="#99b8ee" strokeWidth="34" />
            <path d="M0 0-14-53 0-111" stroke="#d9e8ff" strokeWidth="30" />
          </g>
          <circle cx="-14" cy="-53" r="10" fill="#92b6f8" />
          <circle cx="-17" cy="-52" r="7" fill="#1b61d9" />
          <g transform="translate(0 -111)">
            {/* Counter-rotate the wrist to keep the press vertical while it tracks a carton. */}
            <g>
              <animateTransform
                attributeName="transform"
                type="rotate"
                values={angles.map((a) => -a).join(';')}
                keyTimes={times}
                dur={period}
                repeatCount="indefinite"
              />
              <g fill="none" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9-4 60 25 85 65" stroke="#1c61dc" strokeWidth="24" />
                <path d="M0 0 51 29 76 69" stroke="#d7e8ff" strokeWidth="22" />
                <path d="M3-5 54 24 79 64" stroke="#b3caf4" strokeWidth="10" />
              </g>
              <circle r="13" fill="#98bdf8" />
              <circle cx="51" cy="29" r="10" fill="#90b8fb" />
              <g transform="translate(78 57)">
                <g>
                  <animateTransform
                    attributeName="transform"
                    type="translate"
                    keyTimes={times}
                    values="0 0;0 14;0 40;0 32;0 22;0 -4;0 -5;0 -4;0 0"
                    dur={period}
                    repeatCount="indefinite"
                  />
                  <path stroke="#397be0" strokeWidth="10" d="M0-18V26" />
                  <path stroke="#c8e8ff" strokeWidth="4" d="M-2-18V26" />
                  <ellipse fill="#144fc2" cy="26" rx="12" ry="5" />
                  <ellipse fill="#6da9f8" cy="23" rx="12" ry="5" />
                  <ellipse fill="#5effff" cy="29" rx="12" ry="5">
                    <animate
                      attributeName="opacity"
                      values="0;0;1;1;0;0"
                      keyTimes="0;.2;.25;.45;.5;1"
                      dur={period}
                      repeatCount="indefinite"
                    />
                  </ellipse>
                </g>
                <rect x="-12" y="-17" width="24" height="40" rx="8" fill="#125dd7" />
                <ellipse cy="-17" rx="12" ry="6" fill="#b7d6ff" />
                <path fill="#dfecff" d="M-16 3 Q0 15 16 3V18Q0 30-16 18Z" />
              </g>
            </g>
          </g>
        </g>
        <circle r="12" fill="#92b6f8" />
        <circle cx="-3" cy="2" r="9" fill="#1b61d9" />
      </g>
    </g>
  );
}

function Scanner() {
  return (
    <>
      {/* The carton reaches the centre of the gate two thirds into each cycle. */}
      <g>
        <animate
          attributeName="opacity"
          values="0;0;1;1;0;0"
          keyTimes="0;.38;.48;.8;.93;1"
          dur={period}
          repeatCount="indefinite"
        />
        <path d="M728 582 792 619V685L728 648Z" fill="#28faff" opacity=".22" />
        <g>
          <animateTransform
            attributeName="transform"
            type="translate"
            values="0 0;0 0;0 62;0 62"
            keyTimes="0;.38;.93;1"
            dur={period}
            repeatCount="indefinite"
          />
          <path d="m728 584 64 37" stroke="#25edff" strokeWidth="9" opacity=".55" />
          <path d="m728 584 64 37" stroke="#e6ffff" strokeWidth="3" />
        </g>
      </g>
      <use href="#kv-plant" clipPath="url(#kv-gantry)" />
      <path d="M823 660 839 651V662L823 671Z" fill="#2affbd">
        <animate
          attributeName="opacity"
          values="1;0;0;1;1"
          keyTimes="0;.12;.77;.87;1"
          dur={period}
          repeatCount="indefinite"
        />
      </path>
    </>
  );
}

function Signals() {
  return (
    <g>
      <g>
        <animateMotion
          path="M532 174V120Q532 104 548 95L665 27Q682 18 698 27L875 124Q891 133 891 152V234"
          rotate="auto"
          dur={period}
          repeatCount="indefinite"
        />
        <animate
          attributeName="opacity"
          values="0;1;1;0"
          keyTimes="0;.1;.9;1"
          dur={period}
          repeatCount="indefinite"
        />
        <ellipse cx="-6" rx="25" ry="18" fill="url(#kv-pulse)" />
        <circle r="6" fill="#f1ffff" />
      </g>
      {/* Data rising from the Spark, Kvrocks and RocksDB ports. */}
      {[
        [79, 251],
        [138, 257],
        [541, 206],
        [579, 181],
        [661, 195],
        [699, 224],
        [812, 256],
        [852, 266],
      ].map(([x, y], i) => (
        <path key={x} d={`M${x} ${y}v-27`} stroke="#a2ffff" strokeWidth="4" strokeLinecap="round">
          <animateTransform
            attributeName="transform"
            type="translate"
            from="0 0"
            to="0 -100"
            begin={`-${i * 0.55}s`}
            dur={period}
            repeatCount="indefinite"
          />
          <animate
            attributeName="opacity"
            values="0;1;0"
            begin={`-${i * 0.55}s`}
            dur={period}
            repeatCount="indefinite"
          />
        </path>
      ))}
      <g transform="matrix(1 .58 0 1 378 708)" stroke="#57efff" strokeWidth="4">
        {[24, 52, 32, 61, 29].map((height, i) => (
          <path key={i} d={`M${i * 6} 0V-${height}`}>
            <animateTransform
              attributeName="transform"
              type="scale"
              values="1 .3;1 1;1 .5;1 .8;1 .3"
              begin={`-${i * 0.25}s`}
              dur={period}
              repeatCount="indefinite"
            />
          </path>
        ))}
      </g>
    </g>
  );
}

// Leave the buildings and conveyor chassis in place. The cutouts remove the
// painted arm and the parts of the original cartons above the belt surfaces.
export default function FactoryFloor({artwork}: {artwork: string}) {
  return (
    <>
      <defs>
        <image id="kv-plant" href={artwork} width="1157" height="860" />
        <linearGradient id="kv-interior" x2="0" y2="1">
          <stop stopColor="#114dcc" />
          <stop offset="1" stopColor="#73a9f7" />
        </linearGradient>
        <radialGradient id="kv-pulse" cx=".6" r=".55">
          <stop stopColor="#eaffff" />
          <stop offset=".5" stopColor="#47ffff" stopOpacity=".65" />
          <stop offset="1" stopColor="#32fbff" stopOpacity="0" />
        </radialGradient>
        <Carton />
        <g id="kv-stamp">
          <path d="M-12-33 0-40 12-33 0-26Z" fill="#2167cf" />
          <path d="m-5-33 4 2 6-4" fill="none" stroke="#fff" strokeWidth="2" />
        </g>
        <clipPath id="kv-floor">
          <path
            clipRule="evenodd"
            d="
            M0 0H1157V860H0Z
            M255 178H432V314L255 410Z
            M347 488 377 470 408 488V507L347 537Z
            M440 436 471 419 501 436V459L440 490Z
            M429 552 460 533 492 551V587L429 555Z
            M511 600 542 581 574 599V634L511 607Z
            M606 656 638 636 669 653V696L606 666Z
            M731 629 761 612 792 629V672L731 704Z"
          />
        </clipPath>
        <clipPath id="kv-inlet">
          <path d="M248 371 458 259V357L248 468Z" />
        </clipPath>
        <clipPath id="kv-outlet">
          <path d="M300 760V394H478Q478 357 502 365Q527 374 539 411V482H825V520L897 558V764Z" />
        </clipPath>
        <clipPath id="kv-gantry">
          <path d="M674 540 708 521 802 574 815 596 835 609V769H800V699L796 655 800 633 800 622 674 551Z" />
        </clipPath>
      </defs>
      <use href="#kv-plant" clipPath="url(#kv-floor)" />
      <path fill="#d8e8ff" d="M249 367 343 315 371 330V341L249 408Z" />
      <path fill="#8eb4f6" d="M259 370 347 321 358 326 269 375Z" />
      <path stroke="#2462cc" strokeWidth="3" d="m263 371 89-49" />
      <path fill="#1659cf" d="M290 324h33v31l-13 7-20-11z" />
      <path fill="#b7ccf2" d="M290 324h20v38l-20-11z" />
      <path fill="url(#kv-interior)" d="M430 309V269L461 279V347Z" />
      <Conveyor
        id="kv-infeed"
        surface="M248 408 474 284V341L248 464Z"
        transform="matrix(1 -.55 1 .55 248 437)"
      />
      <g clipPath="url(#kv-inlet)">
        <Parcels path="M176 477 536 279" count={4} infeed />
      </g>
      <path fill="#c0d8ff" d="M430 278V266L474 290V341L458 350V293Z" />
      <path fill="#e2edff" d="M430 266 445 257 474 274V290Z" />
      <PackingArm />
      <path d="M420 418 463 393 478 401V472L420 439Z" fill="#e8f5ff" />
      <path d="M435 418 447 411 459 418 447 425Z" fill="#bcf0ff" />
      <path d="M478 390Q478 352 509 369Q531 382 538 408V450H478Z" fill="url(#kv-interior)" />
      <path d="M816 516 829 521V605L816 614Z" fill="#e4eeff" />
      <path d="M827 520 896 558 827 601Z" fill="url(#kv-interior)" />
      <Conveyor
        id="kv-discharge"
        surface="M310 546Q310 531 322 524L539 403V456L367 551Q354 560 358 577L314 552Q310 550 310 546Z"
        transform="matrix(-1 .555 1 .555 539 430)"
      />
      <Conveyor
        id="kv-return"
        surface="M366 562 418 532 722 708Q735 716 731 731L683 759Q686 743 670 734Z"
        transform="matrix(1 .577 -1 .577 368 533)"
      />
      <Conveyor
        id="kv-delivery"
        surface="M685 686 897 555V610L744 700Q734 705 731 722L726 712Z"
        transform="matrix(1 -.595 1 .595 690 707)"
      />
      <g clipPath="url(#kv-outlet)">
        <Parcels
          path="M578 409 394 513 Q364 530 394 547 L655 696 Q683 712 711 696 L963 547"
          count={9}
        />
      </g>
      <Scanner />
      <Signals />
    </>
  );
}
