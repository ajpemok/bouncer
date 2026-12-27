'use strict';
window.SCRIPT = {
  ask: ['What name is it under?'],
  badName: ['A real name, please.'],
  oddName: ['Come again?', 'Spell it properly, please.'],
  writtenDown: ["I'll just write that down."],
  somebody: ['I have somebody here.'],
  moment: ['One moment.'],
  checking: ['Let me check the list.'],
  naming: ['I have {a} {name} here.', '{spelt}.'],
  waiting: ["I'm checking with Anthony."],
  idle: ['Nice shoes.', 'Busy night.', 'Cold one tonight.', 'Mind the rope, please.', "They're thinking about it.",
    "Not up to me, I'm afraid.", 'Good song, this one.', "Shouldn't be long.", 'Thank you for waiting.'],

  passing: ["I'll pass it on."],

  letIn: ["You're on the list."],
  turnedAway: ["You're not on the list."],
  wise: ['Good choice.'],
  left: ['Have a good night.'],
  leftLate: ['You were on the list.', "It's closed again now."],
  noAnswer: ["They're not answering.", 'Try again in {wait}.'],
  unavailable: ["Can't check right now."],
  unavailableFor: ["Can't check right now.", 'Try again in {wait}.'],

  endings: {
    left: [
      { panel: 'leaving' },
      { panel: 'steps', captions: ['Twelve steps.'] },
      { panel: 'lookback', captions: ['You look back.'], says: ['Still here.'], back: 'Turn around.' }
    ],
    refused: [
      { panel: 'leaving' },
      { panel: 'crash' },
      { panel: 'corner', captions: ['Somebody stayed.'], end: true }
    ],
    pushed: [
      { panel: 'push', captions: ["He doesn't move..."], unseen: 'Huh?', pause: 2.7 },
      { panel: 'thud' },
      { panel: 'fallen', says: ['Mind the step.'], end: true }
    ]
  },

  choices: {
    name: "It's",
    nameHint: 'your name',
    line: 'Say:',
    lineHint: 'your line',
    leave: "Ah sorry, I'll leave.",
    withdraw: "Never mind, I'll leave.",
    later: "I'll come back.",
    goAway: "Fine, I'll leave.",
    push: 'Try to push past.'
  },
  sayIt: 'Say It',
  yourChoice: 'Your Choice',
  timeLeft: 'Time Left',
  ticket: 'NO. {number}',
  theEnd: 'The End',
  card: {
    title: 'Guest',
    more: 'More',
    less: 'Less',
    system: 'System', browser: 'Browser', 
    screen: 'Screen', language: 'Language', timezone: 'Time Zone', clock: 'Local Time'
  }
};

window.SHADES = { door: ['shade-door.webp', [-0.75, 0.9254, 1.9298, 0.315]], cuffs: ['shade-cuffs.webp', [-0.75, 0.9254, 1.9298, 0.3147]] };

window.panelsFor = rain => {
  const EYES = {
    'ask-man.webp': { box: [0.41107, 0.16795, 0.14528, 0.02589], half: 'ask-man-half.webp', shut: 'ask-man-shut.webp' },
    'wait-man.webp': { box: [0.34006, 0.147, 0.13977, 0.0318], half: 'wait-man-half.webp', shut: 'wait-man-shut.webp' },
    'later-man.webp': { box: [0.26861, 0.12034, 0.1335, 0.0437], half: 'later-man-half.webp', shut: 'later-man-shut.webp' },
    'shut-man.webp': { box: [0.40028, 0.16147, 0.1576, 0.03326], half: 'shut-man-half.webp', shut: 'shut-man-shut.webp' },
  };
  const coats = {
    'ask-man.webp': { lit: ['ask-man-lit.webp', [0.3577, 0, 0.6, 0.6928]], shoulders: [[0.22, 0.405], [0.74, 0.368]] },
    'moment-man.webp': { lit: ['moment-man-lit.webp', [0.342, 0.0006, 0.6175, 0.6867]], shoulders: [[0.315, 0.353], [0.754, 0.373]] },
    'shut-man.webp': { lit: ['shut-man-lit.webp', [0.3494, 0, 0.6457, 0.6875]], shoulders: [[0.214, 0.391], [0.754, 0.375]] },
    'wait-man.webp': { lit: ['wait-man-lit.webp', [0.3415, 0, 0.6203, 0.6686]], shoulders: [[0.288, 0.328], [0.668, 0.261]] },
    'later-man.webp': { lit: ['later-man-lit.webp', [0.3366, 0, 0.6497, 0.6927]], shoulders: [[0.16, 0.431], [0.6, 0.221]] },
    'ear-man.webp': { lit: ['ear-man-lit.webp', [0.3924, 0, 0.3536, 0.6988]], shoulders: [[0.224, 0.813]] },
    'push-man.webp': { shoulders: [[0.243, 0.394], [0.783, 0.4]] }
  };

  const { tall, wide } = rain;
  const light = ([file, lit, lone]) => ({ [file]: { lit, lone } });
  const rope = ['rope.webp', 'still', 0, [0.045, 0.69, 0.8, 0.3141]];

  function portrait(view, file, box, { head, mouth, hand, rail, down = 0, ...rest }) {
    const { word, parts = [word], lamp = [0.7675, 0.29, 0.17] } = view;
    const background = view.street || rain.sorry, [headline, ...signs] = parts;
    const [x, y, w, h] = box, { shoulders, lit } = coats[file];
    const keep = [[lamp[0] - 0.06, lamp[1] - 0.06, 0.12, 0.12], headline];
    if (hand) keep.push(hand);
    const layers = [[background[0], 'far'], [file, 'breathe', 0, [x, y + down, w, h]]];
    if (rail) layers.push(rail);
    return {
      word, headline, keep: [...keep, ...signs], light: [lamp], lights: { ...light(background), [file]: { lit } },
      head: [head[0], head[1] + down, head[2], head[3]], mouth: [mouth[0], mouth[1] + down],
      layers, shoulders, eyes: EYES, say: [['left', -0.25]], ...rest
    };
  }
  const street = (file, box, rest) => portrait(wide, file, box, {
    place: 'main', size: [1600, 1000], focus: [0.4, 0.1], lines: 3, rail: rope,
    near: { past: { width: 0.24, focus: [0.77, 0.5] } }, ...rest
  });
  const close = (file, box, rest) => portrait(tall, file, box, {
    size: [800, 1120], focus: [0.5, 0], width: 1, most: 1.4, ...rest
  });
  const corner = (file, box, rest) => street(file, box, { say: [['left', -0.2], ['left', -1.15], ['left', 0.6]], ...rest });
  const watching = (file, box, rest) => close(file, box, { say: [['left', -0.1], ['left', -1.1], ['left', 0.55]], ...rest });

  const asking = {
    rain: true,
    tall: close('ask-man.webp', [0.1035, 0.3311, 1.0128, 0.6733], { down: tall.lower?.ask ?? 0.03, head: [0.595, 0.456, 0.132, 0.127], mouth: [0.6, 0.512] }),
    wide: street('ask-man.webp', [0.106, 0.2491, 0.5997, 0.893], { head: [0.397, 0.415, 0.078, 0.168], mouth: [0.4, 0.489] })
  };
  const halt = street('moment-man.webp', [0.0449, 0.255, 0.7031, 0.8994], {
    rail: null, head: [0.4, 0.409, 0.079, 0.157], mouth: [0.401, 0.478], hand: [0.124, 0.544, 0.122, 0.344]
  });

  function walking(view, size, lamp, him, visitor) {
    const head = [him[0] + him[2] / 2, him[1] + him[3] * 0.057, 0.0247, 0.0298];
    return {
      size, light: [lamp], lights: light(view.leaving), head, mouth: [head[0], him[1] + him[3] * 0.1],
      say: [['left', -1]], keep: [him, visitor],
      layers: [[view.leaving[0], 'still'], ['left-man.webp', 'still', 0, him], ['left-visitor.webp', 'walk', 0, visitor]]
    };
  }
  return {
    door: {
      rain: true,
      tall: { size: [800, 1480], focus: [0.5, 0.3], width: 1, corners: ['top left', 'bottom right'] },
      wide: { place: 'first', size: [1600, 1000], focus: [0.4, 0.2], corners: ['top left', 'bottom left'] }
    },
    ask: asking,
    moment: {
      rain: true,
      tall: close('moment-man.webp', [0.0237, 0.3363, 1.1806, 0.6742], {
        head: [0.62, 0.452, 0.132, 0.118], mouth: [0.621, 0.503], hand: [0.157, 0.553, 0.205, 0.258]
      }),
      wide: halt
    },
    list: {
      size: [800, 440], mouth: [-0.12, 0.2], head: [-0.12, 0.2, 0.1, 0.2], say: [['right', 0]], layers: [['list.webp', 'pop']],
      tall: { focus: [0.5, 0.4], width: 0.9, side: 'right' },
      wide: { place: 'close', focus: [0.6, 0.5] }
    },
    ear: {
      size: [800, 760], head: [0.546, 0.619, 0.188, 0.263], mouth: [0.54, 0.762], voice: 'radio', say: [['left', -1]], rain: true,
      light: [[0.8867, 0.1368, 0.18]], lights: { ...light(rain.ear), 'ear-man.webp': { lit: coats['ear-man.webp'].lit } },
      shoulders: coats['ear-man.webp'].shoulders,
      layers: [[rain.ear[0], 'far'], ['ear-man.webp', 'breathe', 0, [-0.2222, 0.356, 1.5556, 0.6528]]],
      sound: { text: 'BZZT', at: [0.86, 0.53] },
      tall: { focus: [0.6, 0.6], width: 1 },
      wide: { place: 'close', focus: [0.5, 0.6], sound: { text: 'BZZT', at: [0.79, 0.42] } }
    },
    ticket: {
      size: [800, 560], layers: [['ticket.webp', 'pop']], light: [[0.95, 0.13, 0.12]],
      number: { box: [0.3, 0.35, 0.44, 0.28], tilt: 0 },
      tall: { focus: [0.5, 0.45], width: 0.8, side: 'left' },
      wide: { place: 'close', focus: [0.52, 0.48] }
    },
    wait: {
      rain: true,
      tall: watching('wait-man.webp', [0.2098, 0.3366, 0.9178, 0.6683], { head: [0.648, 0.456, 0.132, 0.118], mouth: [0.594, 0.52] }),
      wide: corner('wait-man.webp', [0.1577, 0.2567, 0.5421, 0.8841], { head: [0.417, 0.415, 0.078, 0.156], mouth: [0.386, 0.501] })
    },
    later: {
      rain: true,
      tall: watching('later-man.webp', [0.293, 0.3452, 0.8172, 0.6595], { head: [0.624, 0.45, 0.12, 0.107], mouth: [0.578, 0.488] }),
      wide: corner('later-man.webp', [0.2187, 0.2814, 0.4827, 0.8725], { head: [0.414, 0.42, 0.071, 0.141], mouth: [0.39, 0.47] })
    },
    talk: { ...asking, wide: { ...asking.wide, near: { past: { width: 0.24, focus: [0.77, 0.82] } } } },
    open: {
      tall: {
        size: [800, 880], focus: [0.5, 0.4], width: 1, head: [0.585, 0.185, 0.105, 0.135], mouth: [0.6, 0.262],
        say: [['right', 1.9, -2.2]], keep: [[0.2, 0.24, 0.19, 0.17], [0.2, 0.41, 0.13, 0.3]],
        sound: { text: 'CLICK', at: [0.2, 0.1] }, end: [0.3, 0.9], light: [[0, 0.3, 0.5]], layers: [[tall.open, 'still']]
      },
      wide: {
        place: 'end', size: [1600, 1000], focus: [0.56, 0.08], head: [0.741, 0.13, 0.06, 0.12], mouth: [0.735, 0.18],
        say: wide.keep ? [['right', 1.9, -2.2]] : [['left', 0]], keep: wide.keep,
        sound: { text: 'CLICK', at: [0.475, 0.43] }, light: [[0.12, 0.4, 0.4]], layers: [[wide.open, 'still']]
      }
    },
    shut: {
      rain: true,
      tall: close('shut-man.webp', [0.0868, 0.3243, 0.9463, 0.6801], {
        down: tall.lower?.shut ?? 0.034, head: [0.54, 0.452, 0.127, 0.128], mouth: [0.56, 0.511],
        rail: ['rope.webp', 'still', 0, [-0.0059, 0.8301, 1.0198, 0.1788]]
      }),
      wide: street('shut-man.webp', [0.1198, 0.24, 0.5603, 0.902], {
        place: 'end', head: [0.388, 0.409, 0.075, 0.169], mouth: [0.4, 0.487], rail: ['rope.webp', 'still', 0, [0.0527, 0.7329, 0.6953, 0.273]]
      })
    },
    leaving: {
      place: 'all', focus: [0.5, 0.6], width: 1, rain: true,
      tall: walking(tall, [800, 900], [0.9463, 0.3562, 0.13], [0.7297, 0.5836, 0.1793, 0.4167], [0.0807, 0.6097, 0.1893, 0.4217]),
      wide: walking(wide, [800, 1248], [0.9395, 0.358, 0.13], [0.6953, 0.5428, 0.2021, 0.3387], [0.0128, 0.5617, 0.2244, 0.3605])
    },
    steps: {
      place: 'all', size: [800, 440], focus: [0.5, 0.62], width: 0.86, side: 'right', rain: true, sound: { text: 'TAP', at: [0.7, 0.62] },
      layers: [[rain.steps, 'still'], ['left-visitor.webp', 'walk', 0, [0.1236, -0.7316, 0.388, 1.7671]]]
    },
    lookback: {
      place: 'all', size: [800, 940], focus: [0.5, 0.5], width: 1, rain: true, corners: ['top right'], say: [['left', 0, 3.5]],
      figures: [['door-later.webp', [0, 0, 1, 1], [rain.later, [0, 0, 1, 1]]]],
      tall: { behind: tall.behind, far: [-0.42, 0.03, 1.65, 0.8777] },
      wide: { behind: wide.behind, size: [1360, 860], focus: [0.5, 0.25], say: [['right', 2, 3.5]], far: [0.1, 0.05, 0.94, 0.9291] }
    },
    crash: {
      place: 'all', size: [800, 440], focus: [0.5, 0.48], width: 0.86, side: 'right', rain: true,
      sound: { text: 'CRASH', at: [0.56, 0.44], how: ['large'] }, layers: [[rain.crash, 'still']]
    },
    corner: {
      place: 'all', size: [800, 940], focus: [0.5, 0.5], width: 1, rain: true, corners: ['top right'], end: [0.78, 0.92],
      ...cuffs('cuffs-man.webp', 'cuffs-man-lit.webp'),
      tall: { behind: tall.behind, far: [-0.42, 0.03, 1.65, 0.8777] },
      wide: { behind: wide.behind, size: [1360, 860], focus: [0.5, 0.5], end: [0.2, 0.86], far: [0.17, 0.02, 0.73, 0.7215] }
    },
    push: {
      place: 'all', size: [800, 900], focus: [0.5, 0], width: 1, rain: true, corners: ['bottom right'], head: [0.5, 0.21, 0.13, 0.17],
      sound: { text: '?', at: [0.735, 0.12], how: ['late'] }, light: [rain.push], lights: light(tall.street), shoulders: coats['push-man.webp'].shoulders,
      layers: [[tall.street[0], 'far', 0, [-0.1, -0.36, 1.12, 1.3933]], ['push-man.webp', 'breathe', 0, [0, 0.0044, 1, 0.9956]]]
    },
    thud: {
      place: 'all', size: [800, 440], focus: [0.5, 0.48], width: 0.86, side: 'right', sound: { text: 'THUD', at: [0.5, 0.48], how: ['large'] }, layers: [['thud.webp', 'still']]
    },
    fallen: {
      place: 'all', focus: [0.5, 0], width: 1, rain: true,
      tall: {
        size: [800, 956], say: [['left', 0.2]], end: [0.5, 0.955], head: [0.3597, 0.15, 0.0361, 0.043], mouth: [0.3556, 0.1826],
        light: [[0.9354, 0.3733, 0.1]], keep: [[0.1736, 0.2081, 0.3889, 0.6105], tall.sign, [0.8056, 0.2233, 0.1493, 0.093]],
        lights: light(tall.fallen), layers: [[tall.fallen[0], 'still']]
      },
      wide: {
        size: [1360, 860], say: [['left', 0.2, 5]], end: [0.2, 0.72], head: [0.473, 0.0556, 0.0212, 0.0478], mouth: [0.4706, 0.0917],
        light: [[0.8117, 0.3036, 0.06]], keep: [[0.3636, 0.1202, 0.2288, 0.6783], wide.sign, [0.7353, 0.137, 0.0878, 0.1034]],
        lights: light(wide.fallen), layers: [[wide.fallen[0], 'still']]
      }
    },
    sorry: {
      rain: true,
      tall: portrait(rain, 'moment-man.webp', [-0.1417, 0.3752, 1.3889, 0.5552], {
        size: [800, 1600], most: 1.35, focus: [0.5, 0], width: 1,
        head: [0.56, 0.471, 0.156, 0.097], mouth: [0.561, 0.513], hand: [0.015, 0.554, 0.241, 0.212]
      }),
      wide: halt
    }
  };
};

const TALL = { light: [[0.9582, 0.4242, 0.1798]], house: { box: [0.7454, 0.3129, 0.216, 0.0447] } };
const WIDE = { light: [[0.625, 0.324, 0.07]], house: { box: [0.5421, 0.1958, 0.0841, 0.0515] } };

const cuffs = (man, coat, visitor = 'dazed.webp', light = 'dazed-lit.webp') => ({ figures: [
  [man, [-0.0234, 0.0105, 1.0467, 0.9895], [coat, [0.1208, 0, 0.8792, 0.9967]]],
  [visitor, [0.275, 0.64, 0.3563, 0.32], [light, [0.1005, 0.119, 0.4049, 0.7596]]]
] });

window.FRONTS = {};

window.FRONTS['tesla'] = {
  captions: ['A garage, half open.', "Somebody's charging."], action: 'Look under the door.', name: 'Tesla',
  rain: {
    colour: '#ff9254', edge: [0.264, 0.535, 0.553, 0.535, 0.78], earEdge: [0, 0.75, 0.64, 0.75, 1.12], highEdge: [0.077, 0.45, 0.588, 0.45, 0.643],
    tall: {
      edge: [0.416, 0.491, 0.818, 0.491, 0.717], walk: [0.408, 0.631, 0.814, 0.627, 0.895], landing: [0.493, 0.537, 0.839, 0.537, 0.747],
      street: ['tesla-street-tall.webp', ['tesla-street-tall-lit.webp', [0.3667, 0, 0.6333, 0.7917]], ['tesla-street-tall-lone.webp', [0.4181, 0.0357, 0.3306, 0.3036]]],
      word: [0.4564, 0.0261, 0.5113, 0.2414], lamp: [0.9433, 0.3048, 0.15], watch: 0.073,
      parts: [[0.4564, 0.1119, 0.3824, 0.1107], [0.5121, 0.0808, 0.3266, 0.0311], [0.5905, 0.0286, 0.2482, 0.0523], [0.7578, 0.153, 0.1916, 0.1145]],
      leaving: ['tesla-left-tall.webp', ['tesla-left-tall-lit.webp', [0.3549, 0, 0.6451, 1]]],
      fallen: ['tesla-fallen-tall.webp', ['tesla-fallen-tall-lit.webp', [0.4979, 0, 0.5021, 1]]], sign: [0.5556, 0.1576, 0.2083, 0.1924],
      behind: 'back-tesla-tall.webp', open: 'tesla-open-tall.webp'
    },
    wide: {
      edge: [0.469, 0.886, 0.759, 0.873, 1.11], walk: [0.334, 0.586, 0.79, 0.586, 0.778], landing: [0.568, 0.489, 0.758, 0.489, 0.714],
      street: ['tesla-street-wide.webp', ['tesla-street-wide-lit.webp', [0.4363, 0, 0.5637, 1]], ['tesla-street-wide-lone.webp', [0.4574, 0.1044, 0.259, 0.5369]]],
      word: [0.4964, 0.0844, 0.389, 0.4113], lamp: [0.8668, 0.5593, 0.1],
      parts: [[0.4964, 0.2307, 0.2909, 0.1887], [0.5388, 0.1777, 0.2485, 0.053], [0.5984, 0.0887, 0.1889, 0.089], [0.7256, 0.3007, 0.1458, 0.195]],
      leaving: ['tesla-left-wide.webp', ['tesla-left-wide-lit.webp', [0.2826, 0, 0.7174, 0.776]]],
      fallen: ['tesla-fallen-wide.webp', ['tesla-fallen-wide-lit.webp', [0.5543, 0, 0.4444, 1]]], sign: [0.5882, 0.064, 0.1225, 0.2138],
      behind: 'back-tesla-wide.webp', open: 'tesla-open-wide.webp',
      keep: [[0.25, 0.05, 0.21, 0.5]]
    },
    sorry: ['tesla-sorry-tall.webp', ['tesla-sorry-tall-lit.webp', [0.025, 0, 0.975, 0.6181]], ['tesla-sorry-tall-lone.webp', [0.0632, 0.0458, 0.4347, 0.2809]]],
    word: [0.1289, 0.0356, 0.6522, 0.2155], push: [0.9565, 0.0647, 0.15],
    parts: [[0.1289, 0.1122, 0.4878, 0.0989], [0.2, 0.0844, 0.4167, 0.0278], [0.3, 0.0378, 0.3167, 0.0466], [0.5133, 0.1489, 0.2445, 0.1022]],
    ear: ['tesla-ear-back.webp', ['tesla-ear-back-lit.webp', [0, 0, 1, 0.9678]]], later: 'door-later-tesla-lit.webp',
    steps: 'tesla-steps.webp', crash: 'tesla-crash.webp'
  },
  panels: { door: {
    man: 'door-man-tesla-lit.webp', feet: [0.5837, 0.842],
    tall: {
      drawing: 'front-tesla-tall.webp', lit: ['front-tesla-tall-lit.webp', [0, 0.0398, 1, 0.905]], lone: ['front-tesla-tall-lone.webp', [0.0451, 0.2282, 0.3632, 0.1723]], glow: ['front-tesla-tall-glow.webp', [0.6111, 0.6081, 0.1535, 0.2812]],
      light: [[0.9582, 0.4522, 0.1846]], sign: { box: [0.1169, 0.165, 0.6278, 0.1655] }, house: { box: [0.685, 0.3554, 0.2444, 0.0507] }
    },
    wide: {
      drawing: 'front-tesla-wide.webp', lit: ['front-tesla-wide-lit.webp', [0.2266, 0, 0.4555, 0.915]], lone: ['front-tesla-wide-lone.webp', [0.2664, 0.0969, 0.1477, 0.2062]], glow: ['front-tesla-wide-glow.webp', [0.491, 0.5363, 0.0586, 0.3237]],
      light: [[0.625, 0.3563, 0.0719]], sign: { box: [0.2974, 0.0253, 0.2444, 0.1908] }, house: { box: [0.5186, 0.2447, 0.0952, 0.0584] }
    }
  }, corner: cuffs('cuffs-red.webp', 'cuffs-red-lit.webp', 'dazed-red.webp', 'dazed-red-lit.webp') }
};

window.FRONTS['photos'] = {
  captions: ["A photographer's window.", 'The flash still goes off.'], action: 'Go in for a look.', name: 'Photos',
  rain: {
    colour: '#ffcd88', edge: [0.259, 0.368, 0.533, 0.368, 0.797], earEdge: [0, 0.295, 0.585, 0.303, 1.1], highEdge: [0, 0.354, 0.54, 0.35, 0.768],
    tall: {
      edge: [0.252, 0.35, 0.785, 0.335, 0.753], walk: [0.237, 0.456, 0.785, 0.432, 0.943], landing: [0.54, 0.411, 0.808, 0.404, 0.786],
      street: ['photos-street-tall.webp', ['photos-street-tall-lit.webp', [0.2382, 0, 0.7618, 0.6726]], ['photos-street-tall-lone.webp', [0.4889, 0, 0.2667, 0.2148]]],
      word: [0.4651, 0.0236, 0.5043, 0.2016], lamp: [0.9424, 0.2762, 0.15], watch: 0.048,
      leaving: ['photos-left-tall.webp', ['photos-left-tall-lit.webp', [0.2229, 0, 0.7771, 0.8642]]],
      fallen: ['photos-fallen-tall.webp', ['photos-fallen-tall-lit.webp', [0.4472, 0, 0.5528, 0.5186]]], sign: [0.5556, 0.1709, 0.191, 0.1599],
      behind: 'back-photos-tall.webp', open: 'photos-open-tall.webp'
    },
    wide: {
      edge: [0.34, 0.64, 0.748, 0.61, 1.1], walk: [0.138, 0.438, 0.755, 0.419, 0.867], landing: [0.588, 0.371, 0.735, 0.357, 0.747],
      street: ['photos-street-wide.webp', ['photos-street-wide-lit.webp', [0.3355, 0, 0.6336, 0.8294]], ['photos-street-wide-lone.webp', [0.5242, 0.015, 0.1973, 0.3869]]],
      word: [0.503, 0.0802, 0.3837, 0.3434], lamp: [0.8661, 0.5106, 0.1],
      leaving: ['photos-left-wide.webp', ['photos-left-wide-lit.webp', [0.1299, 0, 0.8701, 0.5597]]],
      fallen: ['photos-fallen-wide.webp', ['photos-fallen-wide-lit.webp', [0.5245, 0, 0.4669, 1]]], sign: [0.5882, 0.0788, 0.1123, 0.1776],
      behind: 'back-photos-wide.webp', open: 'photos-open-wide.webp'
    },
    sorry: ['photos-sorry-tall.webp', ['photos-sorry-tall-lit.webp', [0, 0, 0.9938, 0.4903]], ['photos-sorry-tall-lone.webp', [0.1236, 0, 0.3701, 0.2257]]],
    word: [0.0825, 0.0362, 0.7238, 0.2025], push: [0.9555, 0.0248, 0.15],
    ear: ['photos-ear-back.webp', ['photos-ear-back-lit.webp', [0, 0, 1, 0.6923]]], later: 'door-later-photos-lit.webp',
    steps: 'photos-steps.webp', crash: 'photos-crash.webp'
  },
  panels: { door: {
    man: 'door-man-photos-lit.webp', feet: [0.5813, 0.835],
    tall: {
      drawing: 'front-photos-tall.webp', lit: ['front-photos-tall-lit.webp', [0, 0, 1, 0.9677]], lone: ['front-photos-tall-lone.webp', [0.3139, 0.1137, 0.3167, 0.1787]],
      ...TALL, light: [[0.9582, 0.4302, 0.1846]], sign: { box: [0.1509, 0.1703, 0.434, 0.1652] }
    },
    wide: {
      drawing: 'front-photos-wide.webp', lit: ['front-photos-wide-lit.webp', [0.2113, 0, 0.4828, 0.9456]], lone: ['front-photos-wide-lone.webp', [0.3691, 0.0125, 0.1309, 0.1619]],
      ...WIDE, light: [[0.625, 0.331, 0.0719]], sign: { box: [0.3107, 0.0314, 0.169, 0.1903] }
    }
  } }
};

window.FRONTS['radarr'] = {
  captions: ['The film starts soon.', 'A few good seats are left.'], action: 'Head for the seats.', name: 'Radarr',
  rain: {
    colour: '#ffda89', edge: [0.257, 0.397, 0.54, 0.397, 0.781], earEdge: [0, 0.421, 0.606, 0.334, 1.12], highEdge: [0.087, 0.295, 0.61, 0.263, 0.556],
    tall: {
      edge: [0.378, 0.301, 0.756, 0.279, 0.579], walk: [0.335, 0.475, 0.795, 0.441, 0.91], landing: [0.501, 0.436, 0.821, 0.421, 0.744],
      street: ['radarr-street-tall.webp', ['radarr-street-tall-lit.webp', [0.3604, 0, 0.6396, 0.7257]], ['radarr-street-tall-lone.webp', [0.4694, 0.0099, 0.2264, 0.1751]]],
      word: [0.4691, 0.0119, 0.4211, 0.1918], lamp: [0.8695, 0.2242, 0.15], watch: 0.106,
      lower: { ask: 0.06, shut: 0.065 }, parts: [[0.4691, 0.0119, 0.4211, 0.1918], [0.381, 0.1833, 0.308, 0.0962]],
      leaving: ['radarr-left-tall.webp', ['radarr-left-tall-lit.webp', [0.3132, 0, 0.6868, 0.7778]]],
      fallen: ['radarr-fallen-tall.webp', ['radarr-fallen-tall-lit.webp', [0.4521, 0, 0.5479, 0.9913]]], sign: [0.5556, 0.1686, 0.2083, 0.1814],
      behind: 'back-radarr-tall.webp', open: 'radarr-open-tall.webp'
    },
    wide: {
      edge: [0.413, 0.673, 0.757, 0.625, 1.1], walk: [0.247, 0.453, 0.769, 0.433, 0.798], landing: [0.572, 0.38, 0.745, 0.352, 0.697],
      street: ['radarr-street-wide.webp', ['radarr-street-wide-lit.webp', [0.402, 0, 0.5832, 1]], ['radarr-street-wide-lone.webp', [0.4941, 0.0744, 0.207, 0.3469]]],
      word: [0.4957, 0.0707, 0.3897, 0.3975], lamp: [0.8661, 0.5106, 0.1],
      parts: [[0.4957, 0.0707, 0.3897, 0.3975], [0.4142, 0.4258, 0.285, 0.1993]],
      leaving: ['radarr-left-wide.webp', ['radarr-left-wide-lit.webp', [0.2313, 0, 0.7688, 0.6946]]],
      fallen: ['radarr-fallen-wide.webp', ['radarr-fallen-wide-lit.webp', [0.5274, 0, 0.4726, 1]]], sign: [0.5882, 0.0762, 0.1225, 0.2016],
      behind: 'back-radarr-wide.webp', open: 'radarr-open-wide.webp',
      keep: [[0.25, 0.05, 0.21, 0.5]]
    },
    sorry: ['radarr-sorry-tall.webp', ['radarr-sorry-tall-lit.webp', [0.0715, 0, 0.9285, 1]], ['radarr-sorry-tall-lone.webp', [0.2111, 0.0063, 0.316, 0.1656]]],
    word: [0.215, 0.0055, 0.588, 0.1875], push: [0.8738, -0.0476, 0.15],
    parts: [[0.215, 0.0055, 0.588, 0.1875], [0.092, 0.173, 0.43, 0.094]],
    ear: ['radarr-ear-back.webp', ['radarr-ear-back-lit.webp', [0, 0, 1, 1]]], later: 'door-later-radarr-lit.webp',
    steps: 'radarr-steps.webp', crash: 'radarr-crash.webp'
  },
  panels: { door: {
    man: 'door-man-radarr-lit.webp', feet: [0.5813, 0.832],
    tall: {
      drawing: 'front-radarr-tall.webp', lit: ['front-radarr-tall-lit.webp', [0, 0, 1, 1]], lone: ['front-radarr-tall-lone.webp', [0.2451, 0.1404, 0.3715, 0.1944]],
      ...TALL, light: [[0.9454, 0.4242, 0.1798]], sign: { box: [0.1162, 0.1718, 0.525, 0.1813] }
    },
    wide: {
      drawing: 'front-radarr-wide.webp', lit: ['front-radarr-wide-lit.webp', [0.2094, 0, 0.4758, 0.9812]], lone: ['front-radarr-wide-lone.webp', [0.3457, 0.0231, 0.1477, 0.1994]],
      ...WIDE, light: [[0.62, 0.324, 0.07]], sign: { box: [0.2971, 0.0331, 0.2044, 0.209] }
    }
  }, corner: cuffs('cuffs-red.webp', 'cuffs-red-lit.webp', 'dazed-red.webp', 'dazed-red-lit.webp') }
};

window.FRONTS['haechi'] = {
  captions: ['A beast guards this door.', 'It knows every lock.'], action: 'Let it sniff your hand.', name: 'Haechi',
  rain: {
    colour: '#ffbd69', edge: [0.229, 0.32, 0.594, 0.32, 0.785], earEdge: [0, 0.245, 0.771, 0.115, 1.13], highEdge: [0, 0.347, 0.69, 0.294, 0.751],
    tall: {
      edge: [0.371, 0.322, 0.889, 0.273, 0.729], walk: [0.363, 0.439, 0.889, 0.382, 0.92], landing: [0.472, 0.404, 0.892, 0.355, 0.753],
      street: ['haechi-street-tall.webp', ['haechi-street-tall-lit.webp', [0.3521, 0, 0.6479, 0.6939]], ['haechi-street-tall-lone.webp', [0.4813, 0.0263, 0.2021, 0.2039]]],
      word: [0.4695, 0.0199, 0.4982, 0.2283], lamp: [0.9424, 0.2762, 0.15], watch: 0.073,
      leaving: ['haechi-left-tall.webp', ['haechi-left-tall-lit.webp', [0.3403, 0, 0.6597, 0.8889]]],
      fallen: ['haechi-fallen-tall.webp', ['haechi-fallen-tall-lit.webp', [0.4611, 0, 0.5389, 1]]], sign: [0.5556, 0.1692, 0.2083, 0.1808],
      behind: 'back-haechi-tall.webp', open: 'haechi-open-tall.webp'
    },
    wide: {
      edge: [0.436, 0.605, 0.823, 0.512, 1.12], walk: [0.283, 0.412, 0.88, 0.366, 0.81], landing: [0.576, 0.334, 0.785, 0.293, 0.723],
      street: ['haechi-street-wide.webp', ['haechi-street-wide-lit.webp', [0.4227, 0, 0.5773, 1]], ['haechi-street-wide-lone.webp', [0.5148, 0.0887, 0.1516, 0.3394]]],
      word: [0.5063, 0.0738, 0.3791, 0.389], lamp: [0.8661, 0.5106, 0.1],
      leaving: ['haechi-left-wide.webp', ['haechi-left-wide-lit.webp', [0.2618, 0, 0.7382, 0.7573]]],
      fallen: ['haechi-fallen-wide.webp', ['haechi-fallen-wide-lit.webp', [0.5327, 0, 0.4673, 1]]], sign: [0.5882, 0.0769, 0.1225, 0.2009],
      behind: 'back-haechi-wide.webp', open: 'haechi-open-wide.webp',
      keep: [[0.25, 0.05, 0.21, 0.5]]
    },
    sorry: ['haechi-sorry-tall.webp', ['haechi-sorry-tall-lit.webp', [0, 0, 1, 0.6979]], ['haechi-sorry-tall-lone.webp', [0.1062, 0.0417, 0.2833, 0.199]]],
    word: [0.0887, 0.0325, 0.715, 0.2294], push: [0.9555, 0.0248, 0.15],
    ear: ['haechi-ear-back.webp', ['haechi-ear-back-lit.webp', [0, 0, 1, 1]]], later: 'door-later-haechi-lit.webp',
    steps: 'haechi-steps.webp', crash: 'haechi-crash.webp'
  },
  panels: { door: {
    man: 'door-man-haechi-lit.webp', feet: [0.5813, 0.83],
    tall: {
      drawing: 'front-haechi-tall.webp', lit: ['front-haechi-tall-lit.webp', [0, 0, 1, 1]], lone: ['front-haechi-tall-lone.webp', [0.1361, 0.1381, 0.2618, 0.1475]],
      ...TALL, sign: { box: [0.1468, 0.1628, 0.4104, 0.1896] }
    },
    wide: {
      drawing: 'front-haechi-wide.webp', lit: ['front-haechi-wide-lit.webp', [0.2102, 0, 0.4984, 1]], lone: ['front-haechi-wide-lone.webp', [0.3027, 0.0262, 0.1051, 0.1419]],
      ...WIDE, sign: { box: [0.309, 0.0228, 0.1598, 0.2185] }
    }
  } }
};

window.FRONTS['studio'] = {
  captions: ['The cameras are rolling.', 'The red light is on.'], action: 'Go in anyway.', name: 'Studio',
  rain: {
    colour: '#ffd49a', edge: [0.258, 0.272, 0.598, 0.272, 0.795], earEdge: [0, 0.174, 0.624, 0.03, 1.1], highEdge: [0, 0.315, 0.702, 0.23, 0.761],
    tall: {
      edge: [0.38, 0.285, 0.895, 0.211, 0.753], walk: [0.371, 0.375, 0.898, 0.283, 0.945], landing: [0.549, 0.373, 0.854, 0.313, 0.792],
      street: ['studio-street-tall.webp', ['studio-street-tall-lit.webp', [0.359, 0, 0.641, 0.5823]], ['studio-street-tall-lone.webp', [0.4854, 0.0521, 0.1632, 0.1121]]],
      word: [0.4703, 0.0423, 0.4965, 0.2066], lamp: [0.9424, 0.2762, 0.15], watch: 0.073,
      leaving: ['studio-left-tall.webp', ['studio-left-tall-lit.webp', [0.3472, 0, 0.6528, 0.75]]],
      fallen: ['studio-fallen-tall.webp', ['studio-fallen-tall-lit.webp', [0.4736, 0, 0.5264, 0.9831]]], sign: [0.5556, 0.1814, 0.2083, 0.1686],
      behind: 'back-studio-tall.webp', open: 'studio-open-tall.webp'
    },
    wide: {
      edge: [0.441, 0.536, 0.828, 0.43, 1.1], walk: [0.287, 0.37, 0.879, 0.282, 0.844], landing: [0.592, 0.34, 0.773, 0.282, 0.753],
      street: ['studio-street-wide.webp', ['studio-street-wide-lit.webp', [0.4277, 0, 0.5285, 0.9044]], ['studio-street-wide-lone.webp', [0.5156, 0.1319, 0.1258, 0.2013]]],
      word: [0.507, 0.112, 0.3777, 0.3519], lamp: [0.8661, 0.5106, 0.1],
      leaving: ['studio-left-wide.webp', ['studio-left-wide-lit.webp', [0.2701, 0, 0.7299, 0.6015]]],
      fallen: ['studio-fallen-wide.webp', ['studio-fallen-wide-lit.webp', [0.54, 0, 0.3922, 0.9813]]], sign: [0.5882, 0.0904, 0.1225, 0.1873],
      behind: 'back-studio-wide.webp', open: 'studio-open-wide.webp'
    },
    sorry: ['studio-sorry-tall.webp', ['studio-sorry-tall-lit.webp', [0, 0, 0.9535, 0.5267]], ['studio-sorry-tall-lone.webp', [0.1069, 0.067, 0.2361, 0.1181]]],
    word: [0.09, 0.055, 0.7125, 0.2075], push: [0.9555, 0.0248, 0.15],
    ear: ['studio-ear-back.webp', ['studio-ear-back-lit.webp', [0, 0, 1, 0.7887]]], later: 'door-later-studio-lit.webp',
    steps: 'studio-steps.webp', crash: 'studio-crash.webp'
  },
  panels: { door: {
    man: 'door-man-studio-lit.webp', feet: [0.5813, 0.831],
    tall: {
      drawing: 'front-studio-tall.webp', lit: ['front-studio-tall-lit.webp', [0, 0.0131, 1, 0.9869]], lone: ['front-studio-tall-lone.webp', [0.1313, 0.1659, 0.2597, 0.125]],
      ...TALL, sign: { box: [0.1509, 0.1707, 0.4222, 0.1824] }
    },
    wide: {
      drawing: 'front-studio-wide.webp', lit: ['front-studio-wide-lit.webp', [0.2137, 0, 0.4555, 1]], lone: ['front-studio-wide-lone.webp', [0.302, 0.0387, 0.1125, 0.1313]],
      ...WIDE, sign: { box: [0.3107, 0.0318, 0.1644, 0.2102] }
    }
  } }
};

window.FRONTS['lidarr'] = {
  captions: ['A record is playing.', "It's two walls away."], action: 'Follow the music.', name: 'Lidarr',
  rain: {
    colour: '#ffc783', edge: [0.246, 0.279, 0.596, 0.279, 0.781], earEdge: [0, 0.147, 0.785, 0.023, 1.1], highEdge: [0, 0.305, 0.697, 0.247, 0.721],
    tall: {
      edge: [0.402, 0.291, 0.894, 0.225, 0.721], walk: [0.374, 0.371, 0.891, 0.305, 0.918], landing: [0.496, 0.378, 0.886, 0.331, 0.754],
      street: ['lidarr-street-tall.webp', ['lidarr-street-tall-lit.webp', [0.3549, 0, 0.6451, 0.9172]], ['lidarr-street-tall-lone.webp', [0.5056, 0, 0.2799, 0.1825]]],
      word: [0.4529, 0.0211, 0.5148, 0.2271], lamp: [0.9424, 0.2762, 0.15], watch: 0.098,
      leaving: ['lidarr-left-tall.webp', ['lidarr-left-tall-lit.webp', [0.3431, 0, 0.6569, 1]]],
      fallen: ['lidarr-fallen-tall.webp', ['lidarr-fallen-tall-lit.webp', [0.466, 0, 0.534, 1]]], sign: [0.5556, 0.1698, 0.2083, 0.1802],
      behind: 'back-lidarr-tall.webp', open: 'lidarr-open-tall.webp'
    },
    wide: {
      edge: [0.453, 0.526, 0.831, 0.414, 1.12], walk: [0.313, 0.373, 0.875, 0.315, 0.804], landing: [0.574, 0.298, 0.789, 0.248, 0.709],
      street: ['lidarr-street-wide.webp', ['lidarr-street-wide-lit.webp', [0.4242, 0, 0.5504, 1]], ['lidarr-street-wide-lone.webp', [0.4961, 0, 0.2531, 0.4644]]],
      word: [0.4937, 0.076, 0.3917, 0.3869], lamp: [0.8661, 0.5106, 0.1],
      leaving: ['lidarr-left-wide.webp', ['lidarr-left-wide-lit.webp', [0.2646, 0, 0.7354, 0.7582]]],
      fallen: ['lidarr-fallen-wide.webp', ['lidarr-fallen-wide-lit.webp', [0.5355, 0, 0.4367, 1]]], sign: [0.5882, 0.0775, 0.1225, 0.2003],
      behind: 'back-lidarr-wide.webp', open: 'lidarr-open-wide.webp',
      keep: [[0.25, 0.05, 0.21, 0.5]]
    },
    sorry: ['lidarr-sorry-tall.webp', ['lidarr-sorry-tall-lit.webp', [0, 0, 0.9819, 0.6771]], ['lidarr-sorry-tall-lone.webp', [0.0694, 0, 0.4778, 0.2625]]],
    word: [0.065, 0.0338, 0.7387, 0.2281], push: [0.9555, 0.0248, 0.15],
    ear: ['lidarr-ear-back.webp', ['lidarr-ear-back-lit.webp', [0, 0, 1, 0.9861]]], later: 'door-later-lidarr-lit.webp',
    steps: 'lidarr-steps.webp', crash: 'lidarr-crash.webp'
  },
  panels: { door: {
    man: 'door-man-lidarr-lit.webp', feet: [0.5813, 0.832],
    tall: {
      drawing: 'front-lidarr-tall.webp', lit: ['front-lidarr-tall-lit.webp', [0, 0, 1, 1]], lone: ['front-lidarr-tall-lone.webp', [0.2299, 0.1025, 0.3951, 0.2185]],
      ...TALL, sign: { box: [0.1093, 0.1692, 0.4903, 0.1802] }
    },
    wide: {
      drawing: 'front-lidarr-wide.webp', lit: ['front-lidarr-wide-lit.webp', [0.2098, 0, 0.4609, 1]], lone: ['front-lidarr-wide-lone.webp', [0.3391, 0.0081, 0.1598, 0.1944]],
      ...WIDE, sign: { box: [0.2944, 0.0301, 0.1909, 0.2077] }
    }
  }, corner: cuffs('cuffs-pink.webp', 'cuffs-pink-lit.webp', 'dazed-pink.webp', 'dazed-pink-lit.webp') }
};

window.LETTERS = {
  "pairs": "333444444433244474346457459545466554653425682344568561159519952694982992693989693295839713944882875765999652189529752785772993573669562555456564652425692346577551298924872794773992663999892268629643984753993682969591185729982885553994563979692253436577543424673346588652196729973868761999682989884189929932855772994563849592167426671663573899553599582046728872987472595673979683274329363657843996445979561555555555653425592344369551198927922965982493664999893279949992997665999780589993265428472765542894434689572284929833855573687424779761297929922777872993434889662444436454643425682246767552197929891975993995685999692099828862976863996572999694199838961996874897753878871176528773964643895463699591166529732856663878563779551",
  "triples": "////9TpPXmZ9+8z/P3////8TpPF7d9r8TvN1////+3NJlyd5uszpj9/////3zff////877PliIIKG3zRH7//+9f5N///9/8TpNVm55o0TNBK/t98e/PN1//3+/37vX/7/+///P3//9++/bPX/55+///P3/3//93/v3+/p+v///3//9//////9///97fvFiJIoP///////+///P///33f3fPl/f569bPnZ/79+/3//3////8RJMFCaIAcRBJA//994QAAAiAAAF9rPB+/7/8RBAAiIIAERhBFgAAAERBAF////8AAAAAAAAFxpBHqbo4IRAFB//7/4AAIAiIAAIAAAA+DRwczAAE//9+8QBIAiZJIUQBJU//9+8AAAAiZJIH//v1/39+cAAAA3/97sRBBFiIIIMRABE////8SJAAAAAIMRDBEqYIqMRBJB///08RAIAiIAAAAAAAWj1CNRfDF////8QpJAASAAWffPl////4RhJAiKJqFVLLV////8RFBFiYJcuRVFFjIIIsRBAF////4YBAAAAAMEVjFX/bM6rWesj////8RFAAiIIIsAAAA+/56cTRBVf798/3/Pnu77cf//f/9z3+df7PR3556+9fv3/3/391fHD2f5+v/////796/////d79+fbbvFAIAoP///////+//////713d/fPn6b54tbLvH//9//3//3//7+8QhAAgQIAcxAAA//598X/PFiQJIERJJB//758ABBAiIIEEVhDFiQAAG/YDF//9/4AAAAAIAAERRBFuao6MTNNlu/1x4AAAAgAAAEAAAAlBQAMBABA//9/8RpJEiTIKETBBA/99+8RBJAiZ58u5PLn/3988BBBAiZIMOR9FFiIIIm/BDl//9/8RAABAIAEGVjBH+7p0MTNMl+/988RAAAiIIAkBAAAmp54MjDAF////8TJJFiaIAETBIF//9/8TBBBiYBAMRBBA////8RBABiYJIP///V6bIoP3bvV///+8ZAIAAIAAHzfHn6746NX/NX////8RBAFiIIAAAAAA2158cABAF////+T/PV6fZ4///P39/1+95ffL//5+9TfPllb58Pxfvjyf5/////3/796////////+dbfvFyJIIP//v////+///v/f7909VbNFqKIIERPDBiLoov3/zz////8QAIAiaIA8RBBn//9+4AAAACAAAMQBAB+/928RAAQiIogMRFFBiIIINzBHF/79+4QAAAAAAAEBAAByDAQdRRBF///+cRBAEgAAAAAAAAgAJQMRKAB//9+8RBJAiYAIkQBBA//9+4QhBACAJIHxvP1//9/8RBBAmIoMMTFFFiIIIERBBE//9+8QAIAAAAAFRLnH6Z848TBJB//9+8RBAAiIIIAAAABuJ54MAAAA////8TpJFibJo+f/v3////+/9PBj85IMRhBg////8RRBByb5sv//v1/6L8uzRFF////9bBNBgIAMERBBE/b86///PX////8RBAFiIIAkAAAJ+/9+eXfFV////83pNR/7/+URpBF//7/8RhJAqYJCG1LPB//778RBAQiZJMERhBF+bIot1BTF//9+/7fvBgAAMERBFF+ft6dTJNF//594wABAiIIAEAAABuzZ4MRBBU////8TpJFybJ6+///3////8f5PD////8RpFl///99RFBRz756sRpBFyYYIn/9P1//9/8bJJAiIIMETBJE//9+///P///9+8RBAAiIIIkRBBA//9+eXdlVs778/77PHqfb6f//v3f71++/vPF2556v1/P1/399dx3Hz6796v///3///+/////f/909//tVAIAYP///////+///P///33/3/PHuL5ouxLBF+L58f3/3X////4QABAgaAAURAABv//+9dLBBCAAAExDPFv//+8QBAAiIIKFRJDBgAAAEdgAEf/9+9zfNFAAAAERBnGqeI4cbNNh+/184AACAAIIAAAAAAuVFwYAAAA1ZxysAAAAAAAAAAAAAGRQwYAAAAAAAAAAAAA1BdI4AAAAAAAAABAAAgAAAAAAABYg5kAAAAAAAAAAAAAAgAAIEAAAA2Z5wgBAAAiAAAAAAAAAAAAAAAAA////8TvNFibLI+3ff3////8/fNB3/78sRhBl////8RBBAz/59u7lHV//I6v/9/3////8bZtBgIAMG3fHl//8+/f/P/////8RJBFiIIAkQAAB//9+/zftV////8RpJEibJIcRBIA////8RpIAiYJYP5f71////8QBBAidZOuRnJ1iYJIkRhBF//9+8bJJFgAQIERBHF//96v//P1///+8RBIEiIIIAAAAA+r94NTfrV////8RpJBibAIcRBIA////8RpJBiDJIPf/P3////8QBAAiJZIMRJFFiIIIERBEE///+8QBIAgIAAGVbBH/a8+/f/tV//9+8RBAEiIJIkRBBB63/6P/fl19//8/T/PF67Z4///P3///+8/fPF/754PxfP1/3/98x3Hzyb5+P//////96/////N73187/vFiIgIH///////6/////EDZwMRBNBiYIgMRJHB+p98P3f/3///84RAAAgYIAMRBJE///84QAAAiIJIkRAAB///84QBAAiYIgFRzBEgAAAMRBAF+/994AAAAAAAAGTBDEqaAwtABNFer708RAAAAAAAIAAAA03V4cCAAB////4QAIAAQIAUTBBH//1+4BBAAAAAAMRDBE/3964AAABiYIgERBBEgAAAMxDHF+/564AAAAAAAAERBBGCKoQdCBNB+H5w4AAAAAAAIAAAAAuj1iMBAAAcrz8IAAIAiAIAEAAAA8Nzw4ABAAAAAAEQBAA/D75oAAAAgAAACRAAhgAAAAxAAAyDZ1IRBBAAAAAARAAAiAMAERBJBnR1woBAABCAAAABAApAAAgMAAAA////8R7JFibII/RvLH//9+8ZRJBi9pIERJPB/3/38RRABrbpos9/H16KsIP//XX+7589RRJBAAAIH//PXub448TfPF//318RBIAgKYIEAAACiIYIEzLDl///+8RBJEgYIIUxBJD///+8QAAAiIJIHxfll/3//8AAAAiJYIuRFFFiIIIkRBBF//9+8ZBBEAAAIEBBBBqLIIMRBNA//928RBAEiIIAAAAAA8n16cRBBFA"
};

window.NAMES = (() => {
  const { pairs, triples } = window.LETTERS, known = atob(triples), ORDER = '^abcdefghijklmnopqrstuvwxyz$';
  const SPELT = { 'ø': 'o', 'ł': 'l', 'đ': 'd', 'ð': 'd', 'þ': 'th', 'æ': 'ae', 'œ': 'oe', 'ß': 'ss', 'ı': 'i', 'ħ': 'h', 'ŧ': 't', 'ŋ': 'ng', 'ə': 'e' };
  const KEYS = ['qwer', 'rtyu', 'tyui', 'yuio', 'uiop', 'asdf', 'sdfg', 'dfgh', 'fghj', 'ghjk', 'hjkl', 'zxcv', 'xcvb', 'cvbn', 'vbnm']
    .flatMap(row => [row, Array.from(row).reverse().join('')]);

  const clean = value => value.normalize('NFKC').replace(/[\u200c\u200d]/g, '').replace(/[\u2018\u2019\u02bb\u02bc]/g, "'").replace(/[\u2010\u2011\u2013]/g, '-')
    .replace(/\s+/g, ' ').trim();

  function odd(word) {
    if (word.length < 3 || /[^a-z]/.test(word)) return false;
    if (/(.)\1\1|(..+)\2\2/.test(word) || KEYS.some(row => word.includes(row))) return true;
    const sounds = word.replace(/sch|tch|[cdgkprstwz]h|[cdrst]z|ck|ng/g, 'C');
    if (/[^aeiouy]{6}/.test(sounds)) return true;
    const at = Array.from('^' + word + '$', letter => ORDER.indexOf(letter));
    let rare = 0, unknown = 0;
    for (let i = 1; i < at.length; i++) rare += +pairs[at[i - 1] * 27 + at[i] - 1];
    for (let i = 2; i < at.length; i++) {
      const bit = (at[i - 2] * 26 + at[i - 1] - 1) * 27 + at[i] - 1;
      if (!(known.charCodeAt(bit >> 3) >> (7 - bit % 8) & 1)) unknown += 1;
    }
    return rare / (at.length - 1) > 4.8 || (unknown > 1 && unknown / (at.length - 2) >= 0.2);
  }

  function judge(value) {
    const name = clean(value), letters = name.match(/\p{L}/gu) || [];
    if (!letters.length || /[^\p{L}\p{M} '.-]/u.test(name) || /\.(?!$|[ '.-]|\p{L}(?!\p{L}))/u.test(name) || name.split(' ').length > 6) return 'no';
    const plain = Array.from(name.toLowerCase(), letter => SPELT[letter] || letter).join('').normalize('NFKD').replace(/\p{M}/gu, '');
    return /^[^a-z]*[a-z][^a-z]*$/.test(plain) && letters.length === 1 || plain.split(/[ '.-]+/).some(odd) ? 'odd' : '';
  }

  return { clean, judge };
})();

'use strict';
window.BALLOONS = (() => {
  const round = value => Math.round(value * 10) / 10;

  const seeded = text => Array.from(text).reduce((sum, letter) => (sum * 31 + letter.codePointAt(0)) % 9973, 7);

  function room(words, size, kind) {
    const high = size * (kind === 'radio' ? 1.9 : 2.15);
    return { w: Math.max(words * 1.04 + size * (kind === 'radio' ? 1.5 : 1.75), high * 1.25), h: high };
  }

  function cluster(sizes, step) {
    let y = 0;
    const bodies = sizes.map(({ w, h }, index) => {
      const body = { x: (index % 2 ? step : -step) / 2 * (sizes.length > 1) - w / 2, y, w, h };
      y += h * 0.8;
      return body;
    });
    const left = Math.min(...bodies.map(body => body.x));
    bodies.forEach(body => { body.x -= left; });
    return { bodies, w: Math.max(...bodies.map(body => body.x + body.w)), h: Math.max(...bodies.map(body => body.y + body.h)) };
  }

  function edge(body, angle, seed) {
    const a = body.w / 2, b = body.h / 2, power = 2 / (2.15 + Math.min(a / b, 7) * 0.1), c = Math.cos(angle), s = Math.sin(angle);
    const uneven = 1 + 0.022 * Math.sin(2 * angle + seed) + 0.02 * Math.sin(3 * angle + seed * 1.7);
    return [body.x + a + a * Math.sign(c) * Math.pow(Math.abs(c), power) * uneven, body.y + b + b * Math.sign(s) * Math.pow(Math.abs(s), power) * uneven];
  }

  function smooth(points) {
    const count = points.length, at = index => points[(index + count) % count];
    return 'M' + at(0).map(round) + points.map((_, index) => {
      const [a, b, c, d] = [at(index - 1), at(index), at(index + 1), at(index + 2)];
      return ' C' + [b[0] + (c[0] - a[0]) / 6, b[1] + (c[1] - a[1]) / 6, c[0] - (d[0] - b[0]) / 6, c[1] - (d[1] - b[1]) / 6, c[0], c[1]].map(round);
    }).join('') + 'Z';
  }

  function outline(body, seed, kind) {
    if (kind !== 'radio') return smooth(Array.from({ length: 36 }, (_, index) => edge(body, index / 36 * 2 * Math.PI, seed)));
    const fine = Array.from({ length: 240 }, (_, index) => edge(body, index / 240 * 2 * Math.PI, seed)), points = [];
    const count = Math.round((body.w + body.h) / body.h * 5) * 2;
    let length = 0;
    const along = fine.map((point, index) => { const to = fine[(index + 1) % 240]; return length += Math.hypot(to[0] - point[0], to[1] - point[1]); });
    for (let index = 0; index < count; index++) {
      const [x, y] = fine[along.findIndex(end => end >= (index + 0.5) / count * length)], cx = body.x + body.w / 2, cy = body.y + body.h / 2;
      const out = (index % 2 ? 0.02 : 0.1 + (seed * (index + 3) % 7) * 0.008) * body.h, far = Math.hypot(x - cx, y - cy);
      points.push([x + (x - cx) / far * out, y + (y - cy) / far * out * 1.6]);
    }
    return 'M' + points.map(point => point.map(round)).join('L') + 'Z';
  }

  function short(body, tip, size) {
    const cx = body.x + body.w / 2, cy = body.y + body.h / 2, dx = tip[0] - cx, dy = tip[1] - cy, far = Math.hypot(dx, dy);
    const edge = 1 / Math.hypot(dx / far / (body.w / 2), dy / far / (body.h / 2)), part = (edge + size * 1.5) / far;
    return part < 1 ? [cx + dx * part, cy + dy * part] : tip;
  }

  function tail(body, tip, clear, side, size, kind) {
    const cx = body.x + body.w / 2, low = tip[1] > body.y + body.h * 0.85, high = tip[1] < body.y + body.h * 0.15, inner = body.w / 2 - size * 1.2;
    const away = high ? Math.max(1.6, (body.y - tip[1]) / size * 0.3) : Math.max(1.25, (tip[1] - body.y - body.h) / size * 0.36);
    const x = Math.max(cx - inner, Math.min(cx + inner, clear - side * size * away));
    const foot = low || high ? [x, body.y + body.h * (low ? 0.72 : 0.28)] : [cx + side * (body.w / 2 - size * 0.8), body.y + body.h * 0.6];
    const dx = tip[0] - foot[0], dy = tip[1] - foot[1], long = Math.hypot(dx, dy), wide = size * (kind === 'radio' ? 0.38 : 0.42) + long * 0.02;
    const line = points => points.map(point => point.map(round)).join('L');
    if (kind === 'radio') {
      const nx = -dy / long, ny = dx / long, at = (along, off) => [foot[0] + dx * along + nx * off * wide, foot[1] + dy * along + ny * off * wide];
      return 'M' + line([at(0, 1), at(0.5, 1.5), at(0.44, 0.4), at(0.78, 0.9), at(0.72, 0.1), at(1, 0), at(0.62, -0.5), at(0.68, 0.2), at(0.34, -0.5), at(0.4, 0.4), at(0, -1)]) + 'Z';
    }
    const curve = (from, bend, to) => `${from.map(round)}Q${bend.map(round)} ${to.map(round)}`;
    if (!low && !high) {
      const bend = [foot[0] + dx * 0.6, foot[1] + dy * 0.05];
      return 'M' + curve([foot[0], foot[1] - wide], [bend[0], bend[1] - wide * 0.4], tip) + curve(tip, [bend[0], bend[1] + wide * 0.9], [foot[0], foot[1] + wide]).replace(/^[^Q]*/, '') + 'Z';
    }
    return 'M' + curve([foot[0] - side * wide, foot[1]], [foot[0] + dx * 0.12 - side * wide * 0.7, foot[1] + dy * 0.9], tip)
      + curve(tip, [foot[0] + dx * 0.12 + side * wide * 0.75, foot[1] + dy * 0.7], [foot[0] + side * wide, foot[1]]).replace(/^[^Q]*/, '') + 'Z';
  }

  return { seeded, room, cluster, outline, short, tail };
})();

window.FLICKER = (() => {
  const START = [[0, 0], [160, 0], [180, .9], [240, .9], [265, .06], [500, .06], [525, .6], [580, .6], [610, .1], [900, .1], [930, 1],
    [1530, 1], [1555, .2], [1650, .2], [1680, 1], [1790, .96], [1820, .14], [1880, .14], [1920, 1]];
  const REST = 1200;
  function next(random, quiet) {
    const some = (from, to) => from + (to - from) * random(), low = some(.12, .4), hold = some(50, 130);
    if (quiet || random() < .4) {
      return { who: 'tired', wait: quiet ? some(5000, 14000) : some(REST, 6000), frames: [[0, 1], [40, low], [40 + hold * some(1, 5), low], [90 + hold * 5, 1]] };
    }
    const once = [[0, 1], [25, low], [25 + hold, low], [55 + hold, 1]], end = 55 + hold;
    const twice = once.concat([[end + 110, .96], [end + 140, low * .7], [end + 200, low * .7], [end + 240, 1]]);
    return { who: 'power', wait: some(REST, 7500), frames: random() < .5 ? once : twice };
  }

  const strip = document.getElementById('strip'), unlit = document.documentElement.classList;
  let timer, quiet, visible = false, typed = -1e9;
  document.addEventListener('input', () => { typed = performance.now(); });
  function play(who, frames) {
    const start = performance.now(), property = '--' + who;
    let index = 0;
    const step = () => {
      const time = performance.now() - start;
      while (frames[index + 1] && frames[index + 1][0] <= time) index++;
      if (index === frames.length - 1) {
        strip.style.removeProperty(property);
        return schedule();
      }
      strip.style.setProperty(property, frames[index][1]);
      timer = setTimeout(step, Math.ceil(frames[index + 1][0] - time));
    };
    step();
  }
  function stop() {
    clearTimeout(timer);
    strip.style.removeProperty('--power');
    strip.style.removeProperty('--tired');
  }
  function schedule() {
    const event = next(Math.random, quiet());
    const light = () => {
      if (performance.now() - typed < 3000) timer = setTimeout(light, 3000);
      else play(event.who, event.frames);
    };
    timer = setTimeout(light, event.wait);
  }
  function start(hushed) {
    stop();
    quiet = hushed;
    unlit.remove('unlit');
    if (visible) play('power', START);
  }
  function seen(on) {
    if (visible === on) return;
    visible = on;
    if (!on) stop();
    else if (quiet) schedule();
  }
  function dark() {
    stop();
    quiet = null;
    unlit.add('unlit');
  }

  return { start, next, seen, START, dark };
})();

Object.assign(window.SCRIPT, {
  which: 'Which {name}?',
  whichOdd: 'Somebody who?',
  niceTry: 'Nice try, buddy.'
});
Object.assign(window.SCRIPT.choices, { again: 'Try again.', next: 'Try another door.' });

window.DEMO = (() => {
  const SAY = window.SCRIPT, DOORS = Object.keys(window.FRONTS), START = 'tesla';
  const ASKS = 14, REMARKS = 5, DECIDES = 7, DECIDES_FAMOUS = 9.5, GIVES_UP = 300, AGAIN = 60, LUCK = 2 / 3;

  const FAMOUS = `john wick|baba yaga|james bond|007|jason bourne|ethan hunt|austin powers|batman|bruce wayne|robin hood|superman|clark kent|spiderman|spider man
    |peter parker|iron man|ironman|tony stark|captain america|steve rogers|black widow|natasha romanoff|wonder woman|the hulk|bruce banner|wolverine|deadpool
    |wade wilson|the joker|harley quinn|catwoman|darth vader|luke skywalker|han solo|princess leia|obi wan|yoda|chewbacca|harry potter|ron weasley
    |hermione granger|dumbledore|voldemort|gandalf|frodo|bilbo baggins|aragorn|legolas|sherlock|sherlock holmes|indiana jones|lara croft|jack sparrow
    |rocky balboa|rambo|the terminator|sarah connor|john connor|john mcclane|walter white|heisenberg|saul goodman|tony montana|vito corleone|michael corleone
    |tony soprano|tommy shelby|jon snow|john snow|daenerys|ned stark|arya stark|forrest gump|tyler durden|marty mcfly|homer simpson|bart simpson|peter griffin
    |rick sanchez|mickey mouse|donald duck|bugs bunny|super mario|pikachu|shrek|hello kitty|barbie|buzz lightyear|elsa from frozen|wednesday addams|dracula|zorro
    |santa|santa claus|father christmas|the easter bunny|keanu reeves|tom cruise|brad pitt|george clooney|leonardo dicaprio|johnny depp|will smith|ryan reynolds
    |hugh jackman|chris hemsworth|margot robbie|angelina jolie|arnold schwarzenegger|sylvester stallone|bruce lee|jackie chan|jet li|jason statham|vin diesel
    |chuck norris|the rock|dwayne johnson|john cena|hulk hogan|mike tyson|muhammad ali|michael jordan|lebron james|cristiano ronaldo|lionel messi|david beckham
    |tiger woods|usain bolt|elvis|elvis presley|michael jackson|freddie mercury|david bowie|john lennon|paul mccartney|mick jagger|taylor swift|beyonce|rihanna
    |lady gaga|britney spears|justin bieber|harry styles|ed sheeran|snoop dogg|eminem|kanye west|kim kardashian|oprah|oprah winfrey|gordon ramsay|elon musk
    |jeff bezos|bill gates|steve jobs|mark zuckerberg|donald trump|joe biden|barack obama|king charles|queen elizabeth|the queen|the king|the pope|albert einstein
    |isaac newton|napoleon|napoleon bonaparte|julius caesar|cleopatra|william shakespeare|leonardo da vinci|jesus christ`.split(/\s*\|/);
  const plain = text => ' ' + NAMES.clean(text).toLowerCase().normalize('NFKD').replace(/\p{M}/gu, '').replace(/[^a-z0-9]+/g, ' ').trim() + ' ';
  const famous = (name, answer) => [name, answer, name + ' ' + answer].map(plain).some(said => FAMOUS.some(who => said.includes(' ' + who + ' ')));

  function you() {
    const agent = navigator.userAgent, version = kind => { const found = agent.match(new RegExp(kind + '/(\\d{1,4})')); return found ? ' ' + found[1] : ''; };
    const browser = [['SamsungBrowser', 'Samsung Internet'], ['Edg(?:A|iOS)?', 'Edge'], ['OPR', 'Opera'], ['(?:Firefox|FxiOS)', 'Firefox'], ['(?:Chrome|CriOS)', 'Chrome'],
      ['Version', 'Safari']].find(([kind]) => version(kind));
    const system = [[/Tizen/, 'Samsung TV'], [/Web0S|webOS/, 'LG TV'], [/Android TV|GoogleTV|BRAVIA|AFT[A-Z]/, 'Android TV'], [/iPhone/, 'iPhone'], [/iPad/, 'iPad'],
      [/Android.*Mobile/, 'Android Phone'], [/Android/, 'Android Tablet'], [/CrOS/, 'Chromebook'], [/Windows/, 'Windows PC'], [/Macintosh/, 'Mac'], [/Linux/, 'Linux PC']]
      .find(([kind]) => kind.test(agent));
    return { system: system && system[1], browser: browser && browser[1] + version(browser[0]) };
  }

  let visit = null, doubted = '';
  const since = then => (performance.now() - then) / 1000;
  const line = (owner, text) => visit.talk.push([visit.talk.length + 1, owner, text]);
  const end = state => { visit = null; return state; };
  const checking = () => ({ state: 'checking', number: visit.number, of: GIVES_UP, left: Math.max(0, GIVES_UP - since(visit.asked)), more: visit.open, talk: visit.talk.slice() });

  function ask(name) {
    const verdict = NAMES.judge(name), said = NAMES.clean(name).toLowerCase();
    if (verdict === 'no') return { state: 'bad-name' };
    if (verdict === 'odd' && said !== doubted) {
      doubted = said;
      return { state: 'odd-name' };
    }
    visit = { name, odd: !!verdict, number: 11 + Math.floor(Math.random() * 88), asked: performance.now(), talk: [], open: false, answered: 0, famous: false };
    return checking();
  }

  function status() {
    if (!visit) return { state: 'start', you: you() };
    if (!visit.talk.length && since(visit.asked) > ASKS) {
      const first = Array.from(visit.name.split(/[\s.-]+/).find(part => part.length > 1) || visit.name);
      line(true, visit.odd ? SAY.whichOdd : SAY.which.replace('{name}', () => first.length > 14 ? first.slice(0, 13).join('') + '…' : first.join('')));
      visit.open = true;
    }
    if (visit.answered) {
      const waited = since(visit.answered);
      if (visit.famous && waited > REMARKS && visit.talk.length < 3) line(true, SAY.niceTry);
      if (visit.famous && waited > DECIDES_FAMOUS) return end({ state: 'turned-away' });
      if (!visit.famous && waited > DECIDES) return end({ state: Math.random() < LUCK ? 'let-in' : 'turned-away' });
    } else if (since(visit.asked) > GIVES_UP) return end({ state: 'no-answer', wait: AGAIN });
    return checking();
  }

  function say(text) {
    if (!visit) return { state: 'fault' };
    line(false, text);
    Object.assign(visit, { open: false, answered: performance.now(), famous: famous(visit.name, text) });
    return checking();
  }

  async function call(path, body) {
    if (path === 'ask') return ask(body.name);
    if (path === 'say') return say(body.text);
    if (path === 'leave') return end({ state: 'left' });
    if (path === 'push') return { state: 'turned-away' };
    return status();
  }

  const at = () => { const name = location.hash.slice(1); return DOORS.includes(name) ? name : START; };
  const next = () => { visit = null; history.replaceState(null, '', '#' + DOORS[(DOORS.indexOf(at()) + 1) % DOORS.length]); };
  return { call, next, front: () => window.FRONTS[at()], leave: () => { visit = null; }, famous };
})();

const SAY = window.SCRIPT, SHADES = window.SHADES, call = DEMO.call, OWN = '';
let FRONT = DEMO.front();
let PANELS;
const strip = document.getElementById('strip'), around = document.getElementById('around');
const still = matchMedia('(prefers-reduced-motion: reduce)');
const touch = matchMedia('(pointer: coarse)');
const beats = [];
let strolling = false;
let run = 0;
let hurry = null;
let heard = 0;
let draft = '';
let typing = false;
let doubted = '';

const make = (tag, name, text) => {
  const node = document.createElement(tag);
  if (name) node.className = name;
  if (text !== undefined) node.textContent = text;
  return node;
};
const draw = (tag, values) => {
  const node = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const key of Object.keys(values)) node.setAttribute(key, values[key]);
  return node;
};
const clamp = (value, low, high) => Math.max(low, Math.min(value, Math.max(low, high)));
const pause = ms => new Promise(done => { const timer = setTimeout(done, ms); hurry = () => { clearTimeout(timer); done(); }; });
const fill = (line, values) => values ? line.replace(/\{(\w+)\}/g, (_, key) => values[key]) : line;
const letters = text => Array.from(text).filter(c => c.toLowerCase() !== c.toUpperCase() || c >= '\u05d0');

const roomy = () => innerWidth >= innerHeight * 1.15 && innerWidth >= 900 && innerHeight >= 500;
let wide = roomy();
const UPRIGHT = [0.2519, -0.16485, 0.38934, 1.15245];
const LEVEL = 0.387, BELOW = 0.925, SHAPE = 356 / 965;
function standing([x, y], frame) {
  const height = (y - LEVEL) / BELOW, width = height * SHAPE / 1.6, box = [x - width / 2, y - height, width, height], [left, top, across, down] = UPRIGHT;
  return frame === 'wide' ? box : [(box[0] - left) / across, (box[1] - top) / down, width / across, height / down];
}

function framed(name, frame = wide ? 'wide' : 'tall') {
  const usual = PANELS[name], own = FRONT.panels[name] || {}, panel = Object.assign({}, usual, usual[frame], own, own[frame]);
  if (name === 'door') {
    const figure = 'door-man.webp';
    panel.stands = standing(panel.feet, frame);
    panel.layers = [[panel.drawing, 'still'], [figure, 'still', 0, panel.stands]];
    panel.lights = { [panel.drawing]: { lit: panel.lit, lone: panel.lone, glow: panel.glow }, [figure]: { lit: [panel.man, [0, 0, 1, 1]] } };
    if (frame === 'wide') {
      panel.layers.unshift([own.tall.drawing, 'sky', 0, UPRIGHT]);
      panel.lights[own.tall.drawing] = { lit: own.tall.lit, glow: own.tall.glow };
    }
  }
  return panel.far ? distant(panel) : panel;
}

function distant(panel) {
  const door = framed('door', 'wide'), [left, top, across, down] = panel.far, { sign, house } = door, wider = door.size[0] / door.size[1];
  const at = ([x, y, width, height]) => [left + x * across, top + y * down, width * across, height * down];
  const [x, y, w, h] = at(door.stands), his = ([left, top, across, down]) => [x + left * w, y + top * h, across * w, down * h], head = [x + w * 0.529, y + h * 0.08, w * 0.142, h * 0.08], people = panel.figures;
  const signs = [sign, house].filter(Boolean).map(({ box }) => at(box));
  const lamps = door.light.map(([x, y, radius]) => at([x - radius / 5, y - radius / 5 * wider, radius / 2.5, radius / 2.5 * wider]));
  const layers = [[panel.behind, 'still'], [door.drawing, 'distant', 0, panel.far]];
  people.forEach(([file, box], other) => layers.push([file, 'still', 0, (other ? at : his)(box)]));
  return Object.assign(panel, {
    drawing: door.drawing, layers, lights: Object.assign({}, door.lights, ...people.map(([file, , lit]) => ({ [file]: { lit } }))),
    light: door.light.map(([x, y, radius]) => [...at([x, y, 0, 0]).slice(0, 2), radius * across]),
    sign: { box: signs[0] }, house: house && { box: signs[1] }, head, mouth: [head[0], head[1] + h * 0.065], keep: [[x, y + h * 0.17, w, h * 0.83], ...signs, ...lamps]
  });
}

const shaded = file => SHADES[file.split('-')[0]] || [];
const images = new Map();
const LOOKS = ['up', 'half', 'shut'];
function picture(file, kind, urgency = 'auto', after) {
  const image = make('img', kind);
  image.alt = '';
  image.fetchPriority = urgency;
  image.style.visibility = 'hidden';
  const read = async () => {
    if (after) {
      await after;
      if (!image.isConnected) return;
    }
    const url = OWN + 'art/' + file;
    if (urgency === 'low') {
      const arrived = new Promise(done => {
        image.onload = () => done(true);
        image.onerror = () => done(false);
        image.src = url;
      });
      if (!await arrived) return;
    } else {
      image.src = url;
      try { await image.decode(); } catch (_) { return; }
    }
    image.style.visibility = '';
  };
  image.ready = read();
  return image;
}

function prepare(...names) {
  const files = names.flatMap(name => framed(name).layers.flatMap(([file]) => [file, shaded(file)[0]]));
  return Promise.all(files.filter(Boolean).map(file => {
    if (!images.has(file)) images.set(file, picture(file, '', 'low'));
    return images.get(file).ready;
  }));
}
function take(file) {
  const image = images.get(file);
  images.delete(file);
  return image || picture(file);
}

function loaded(ready, ms = 3000) {
  return new Promise(done => {
    const timer = setTimeout(done, ms);
    ready.then(() => { clearTimeout(timer); done(); });
  });
}

let priority;
function beforeLights(ready) {
  const batch = loaded(ready, 5000);
  priority = batch;
  batch.then(() => { if (priority === batch) priority = null; });
  return batch;
}

function show(name, layout = true) {
  if (shelter.seen) { document.activeElement.blur(); seek(); }
  const node = make('section', 'beat now'), box = make('div', 'panel'), view = make('div', 'window'), frame = make('div', 'frame');
  const side = make('div', 'side');
  node.dataset.panel = name;
  side.setAttribute('aria-live', 'off');
  view.append(frame);
  box.append(make('div', 'edge'), view);
  node.append(box, side);
  const last = beats[beats.length - 1], letters = lettering({});
  box.append(letters.lines);
  if (last) {
    last.remarks?.(false);
    last.node.classList.remove('now');
    if (document.activeElement && document.activeElement.tagName === 'INPUT') typing = true;
    for (const old of last.side.querySelectorAll('.choices, .card')) old.remove();
  }
  const beat = { name, node, box, view, frame, side, bubbles: [], labels: [], turn: 0, lines: letters.lines, shapes: letters.shapes };
  beats.push(beat);
  strip.append(node);
  dress(beat);
  strip.classList.toggle('full', !wide && !!beat.panel.full);
  surround(beat.panel);
  if (layout) {
    fit(beat);
    follow();
  }
  panels.observe(box);
  motion();
  return beat;
}

function dress(beat) {
  const panel = beat.panel = framed(beat.name), { node, frame } = beat;
  node.style.setProperty('--width', panel.width * 100 + '%');
  node.classList.toggle('inset', !!panel.side);
  for (const side of ['left', 'right']) node.classList.toggle(side, panel.side === side);
  frame.textContent = '';
  frame.style.visibility = 'hidden';
  const layers = [];
  for (const [file, move, delay, part] of panel.layers) {
    const layer = make('div', 'layer ' + move);
    if (delay) layer.style.animationDelay = delay + 's';
    if (part) place(layer, part);
    const [under, box] = shaded(file);
    const image = take(file), shade = under && take(under);
    if (shade) {
      shade.className = 'shade';
      place(shade, box);
      layer.append(shade);
    }
    layer.append(image);
    layers.push({ layer, file, image, shade });
    const eyes = panel.eyes && panel.eyes[file];
    if (eyes) {
      const looks = make('div', 'eyes');
      place(looks, eyes.box);
      for (const look of LOOKS.filter(one => eyes[one])) {
        looks.append(picture(eyes[look], look, 'low'));
      }
      layer.append(looks);
    }
    frame.append(layer);
  }
  const scene = beat.ready = Promise.all(layers.flatMap(({ image, shade }) => [image.ready, shade?.ready]));
  const dusk = scene.then(async () => {
    if (beat.ready !== scene || !node.isConnected) return;
    for (const { layer, file, image } of layers) {
      layer.hidden = !!image.style.visibility;
      if (layer.hidden && file === (panel.drawing || panel.layers[0][0])) return;
    }
    frame.style.visibility = '';
    if (beat.name === 'door' && node.classList.contains('now')) await loaded(prepare('ask'), 1600);
    while (priority) await priority;
  });
  const lit = Promise.all(layers.flatMap(({ layer, file }) =>
    panel.lights && panel.lights[file] ? illuminate(layer, panel, file, dusk) : []));
  if (beat.name === 'door') {
    scene.then(() => {
      if (!node.isConnected || !node.classList.contains('now')) return;
      for (const face of ['Sign', 'Mono']) document.fonts.load('16px ' + face).catch(() => {});
    });
    lit.then(() => {
      if (beat.ready === scene && node.isConnected && document.documentElement.classList.contains('unlit')) {
        FLICKER.start(() => (wide && beats.length > 1) || document.activeElement?.tagName === 'INPUT');
      }
    });
  }
  for (const [x, y, radius] of panel.light || []) {
    const light = make('div', 'light'), across = radius * 2, [width, height] = panel.size;
    place(light, [x, y, across, across * width / height]);
    frame.append(light);
  }
  if (panel.rain || beat.name === 'open') {
    scene.then(() => requestAnimationFrame(() => {
      if (beat.ready === scene && node.isConnected && !frame.style.visibility) rainfall(beat, layers);
    }));
  }
  if (panel.sound) {
    const sound = make('span', ['sound', ...(panel.sound.how || [])].join(' '), panel.sound.text);
    sound.setAttribute('aria-hidden', 'true');
    sound.style.left = panel.sound.at[0] * 100 + '%';
    sound.style.top = panel.sound.at[1] * 100 + '%';
    frame.append(sound);
  }
  for (const text of beat.labels) {
    const at = panel[text.name];
    place(text.node, at.box);
    text.node.style.transform = at.tilt ? 'rotate(' + at.tilt + 'deg)' : '';
    frame.append(text.node);
  }
}

function illuminate(layer, panel, file, after) {
  const power = make('div', 'power'), ready = [], { lit, lone, glow } = panel.lights[file];
  layer.append(power);
  for (const [part, kind] of [[lit, ''], [lone, 'tired'], [glow, 'breath']]) {
    if (!part) continue;
    const image = picture(part[0], kind, 'low', after);
    ready.push(image.ready);
    place(image, part[1]);
    if (part === glow) layer.append(image);
    else power.append(image);
  }
  if (panel.sign && file === panel.drawing) {
    power.setAttribute('role', 'img');
    power.setAttribute('aria-label', FRONT.name);
  }
  return ready;
}

const place = (node, box) => { [node.style.left, node.style.top, node.style.width, node.style.height] = box.map(part => part * 100 + '%'); };

function rainfall({ name, panel, frame }, layers) {
  const rain = FRONT.rain, view = wide ? rain.wide : rain.tall, door = name === 'door' || panel.far;
  const street = layers.findIndex(part => part.file === (panel.drawing || panel.layers[0][0]));
  const water = make('div', 'water'), air = make('div', 'air');
  water.setAttribute('aria-hidden', 'true');
  layers[street].layer.after(water);
  frame.style.setProperty('--glint', rain.colour);
  let count = 0;
  function hit(where, x, y, from = y, kind = 'pool') {
    const run = make('i', 'drip ' + kind);
    place(run, [x, from, 0, y - from]);
    run.style.setProperty('--period', 1470 + count * 337 % 1223 + 'ms');
    run.style.setProperty('--phase', -(count++ * 673 % 2400) + 'ms');
    if (y > from) run.append(make('i', 'drop'));
    if (kind === 'pool') run.append(make('i', 'ring'));
    if (kind !== 'sleeve') run.append(make('i', 'spray'));
    where.append(run);
  }
  if (name === 'open') {
    hit(water, ...(wide ? [0.553, 0.988, 0.849] : [0.296, 0.935, 0.67]));
    return;
  }
  air.append(make('i'));
  water.append(air);
  const figure = layers[street + 1]?.layer;
  if (panel.shoulders) {
    for (const [x, y] of panel.shoulders) hit(figure, x, y, y, 'shoulder');
    const [x, y] = panel.shoulders[0];
    hit(figure, x, y + 0.15, y, 'sleeve');
  }
  if (name === 'crash') return;
  if (name === 'steps') {
    hit(water, 0.37, 0.79);
    hit(water, 0.62, 0.84);
    for (const [x, y] of [[0.393, 0.827], [0.47, 0.948]]) {
      const print = make('i', 'print');
      place(print, [x, y, 0.048, 0.084]);
      water.append(print);
    }
    return;
  }
  const close = panel.layers[0][1] === 'far';
  let edge = view.edge, box = [0, 0, 1, 1];
  if (door) {
    edge = rain.edge;
    if (panel.far) box = panel.far;
    else if (!wide) {
      const [left, top, width, height] = UPRIGHT;
      box = [-left / width, -top / height, 1 / width, 1 / height];
    }
    const cuffs = name === 'corner';
    for (const [x, y] of cuffs ? [[0.213, 0.152], [0.773, 0.138]] : [[0.248, 0.164], [0.808, 0.162]]) hit(figure, x, y, y, 'shoulder');
    hit(figure, 0.094, 0.99, cuffs ? 0.367 : 0.38);
    for (const [x, y] of [[0.187, 0.941], [0.41, 0.888], [0.643, 0.977], [0.869, 0.912]]) hit(water, x, y);
  } else if (name === 'leaving') {
    edge = view.walk;
    const [x, y, w, h] = panel.layers[2][3];
    hit(water, x + w * 0.6, y + h * 0.853);
  } else if (name === 'fallen') {
    edge = view.landing;
    const [x, , w] = panel.keep[0];
    const side = n => n * 100 + '%';
    water.style.clipPath = 'polygon(0 0,' + side(x) + ' 0,' + side(x) + ' 82%,' + side(x + w) + ' 82%,' + side(x + w) + ' 0,100% 0,100% 100%,0 100%)';
    for (const [x, y] of wide ? [[0.293, 0.88], [0.514, 0.894], [0.673, 0.929]] : [[0.106, 0.881], [0.407, 0.901], [0.69, 0.932]]) hit(water, x, y);
  } else if (close) {
    if (name === 'ear') edge = rain.earEdge;
    if (!wide && name === 'sorry') edge = rain.highEdge;
    if (name === 'push') edge = rain.tall.edge;
    const [x, y, w, h] = panel.layers[0][3] || box;
    box = [x - 0.04 * w, y - 0.04 * h, w * 1.08, h * 1.08];
  }
  const [left, top, w, h] = box, [a, b, c, d, ground, rise = 0] = edge;
  const at = t => [left + w * (a + t * (c - a)), top + h * (b + t * (d - b) - rise * Math.sin(Math.PI * t))];
  const land = top + h * ground, roof = (rise ? [0, 0.2, 0.4, 0.6, 0.8, 1] : [0, 1]).map(at);
  const shelter = [[at(0)[0], land], ...roof, [at(1)[0], land], [at(0)[0], land]];
  const points = [[0, 0], [1, 0], [1, 1], [0, 1], [0, 0], ...shelter];
  air.style.clipPath = 'polygon(evenodd,' + points.map(([x, y]) => x * 100 + '% ' + y * 100 + '%').join(',') + ')';
  for (const t of door && !panel.far ? [0.025, 0.162, 0.412, 0.633, 0.922, 0.983] : [0.04, 0.33, 0.97]) {
    const [x, y] = at(t);
    if (x > 0 && x < 1 && y < 1) hit(water, x, land + 0.012 * Math.sin(t * 19), y);
  }
}

const panels = new IntersectionObserver(entries => {
  for (const { target, isIntersecting } of entries) {
    if (target.isConnected) target.parentNode.classList.toggle('offscreen', !isIntersecting);
  }
  motion();
});
function motion() {
  const moving = !document.hidden && !still.matches;
  document.documentElement.classList.toggle('resting', document.hidden);
  const visible = '.beat:not(.past, .offscreen, .tale:not(.seen))';
  const current = beats.at(-1);
  current?.remarks?.(!document.hidden && current.node.matches(visible));
  FLICKER.seen(moving && !!strip.querySelector(visible + ' .power'));
  blink(moving && strip.querySelector(visible + '.now .eyes'));
}
document.addEventListener('visibilitychange', motion);
still.addEventListener('change', motion);

let eyes, blinkTimer;
function blink(next) {
  if (eyes === next) return;
  clearTimeout(blinkTimer);
  if (eyes) eyes.querySelectorAll('.on').forEach(image => image.classList.remove('on'));
  eyes = next;
  if (!eyes) return;
  const up = eyes.querySelector('.up'), some = (low, high) => low + Math.random() * (high - low);
  const cycle = () => {
    const moves = [['half', 45], ['shut', 95], ['half', 55]];
    if (up) {
      up.classList.add('on');
      moves.unshift(['', some(650, 900)]);
      moves.push(['', some(700, 1300)]);
    }
    const step = () => {
      if (!moves.length) {
        if (up) up.classList.remove('on');
        blinkTimer = setTimeout(cycle, some(2600, 7500) + (up ? some(1500, 3500) : 0));
        return;
      }
      const [kind, ms] = moves.shift(), image = kind && eyes.querySelector('.' + kind);
      if (image) image.classList.add('on');
      blinkTimer = setTimeout(() => {
        if (image) image.classList.remove('on');
        step();
      }, ms);
    };
    step();
  };
  blinkTimer = setTimeout(cycle, 1500);
}

function label(beat, name, text) {
  beat.labels.push({ name, node: make('span', 'label ' + name, text) });
  dress(beat);
  fit(beat);
}

function fit(beat) {
  if (wide) return arrange();
  const { panel, box, side } = beat, [across, down] = panel.size;
  const beside = innerHeight < 480 && innerWidth > 640;
  beat.node.classList.toggle('alone', !side.children.length);
  for (const block of side.children) slant(block, 0, 0);
  side.querySelectorAll('.card').forEach(spell);
  const width = box.clientWidth, under = beside || !side.children.length ? 0 : side.offsetHeight;
  const height = panel.full ? innerHeight : Math.round(clamp(width * (panel.most || down / across), beat.cap || 120, beat.cap || Math.max(innerHeight - under - EDGE, 130)));
  box.style.height = height + 'px';
  const scale = Math.max(width / across, height / down);
  let left = panel.most ? clamp(width * 0.64 - panel.head[0] * across * scale, width - across * scale, 0) : (width - across * scale) * panel.focus[0];
  if (panel.word) left = clamp(Math.min(left, width - 8 - (panel.word[0] + panel.word[2]) * across * scale), width - across * scale, 0);
  const chin = panel.most ? height - (panel.head[1] + panel.head[3]) * down * scale - 6 : 0;
  let sign = -Infinity;
  if (panel.corners && panel.sign) {
    const caption = EDGE + 2.25 * parseFloat(getComputedStyle(document.documentElement).fontSize);
    sign = (beside ? 12 : caption) - panel.sign.box[1] * down * scale;
    if (beside && panel.behind && panel.house && !side.children.length) sign = Math.max(sign, caption - panel.house.box[1] * down * scale);
  }
  frame(beat, scale, left, clamp(Math.max(Math.min((height - down * scale) * panel.focus[1], chin), sign), height - down * scale, 0));
  const top = height + under > innerHeight - EDGE - 20 ? EDGE : -4;
  speak(beat, { left: () => EDGE, right: () => width - (panel.side === 'left' ? 4 : EDGE), top, bottom: height - (panel.end ? 56 : EDGE), taken: [] });
  voices(beat);
  if (panel.end) {
    const place = drawn(beat, [...panel.end, 0, 0]);
    box.style.setProperty('--x-end', place.x.toFixed(1) + 'px');
    box.style.setProperty('--y-end', Math.min(place.y, height - 30).toFixed(1) + 'px');
  }
}

function frame(beat, scale, left, top) {
  const [across, down] = beat.panel.size, style = beat.frame.style;
  beat.at = { scale, left, top };
  style.width = across * scale + 'px';
  style.height = down * scale + 'px';
  style.left = left + 'px';
  style.top = top + 'px';
  style.fontSize = Math.max(57 * scale, 26) + 'px';
  for (const { name, node } of beat.labels) {
    const box = beat.panel[name].box, room = box[2] * across * scale;
    let size = box[3] * down * scale * 0.8;
    node.style.width = room + 'px';
    node.style.fontSize = size + 'px';
    while (node.scrollWidth > room + 1 && size > 11) node.style.fontSize = (size *= 0.94) + 'px';
    node.style.fontSize = size * 0.97 + 'px';
  }
}

function drawn(beat, [x, y, width, height]) {
  const { scale, left, top } = beat.at, [across, down] = beat.panel.size;
  return { x: left + x * across * scale, y: top + y * down * scale, w: width * across * scale, h: height * down * scale };
}

const touches = (a, b, gap) => a.x < b.x + b.w + gap && a.x + a.w > b.x - gap && a.y < b.y + b.h + gap && a.y + a.h > b.y - gap;

function near(body, head, gap) {
  const x = Math.max(body.x + body.h * 0.18, Math.min(head.x, body.x + body.w - body.h * 0.18)), y = Math.max(body.y, Math.min(head.y, body.y + body.h));
  return Math.hypot((x - head.x) / (head.w + gap), (y - head.y) / (head.h + gap));
}

function speak(beat, limits) {
  const { panel, bubbles } = beat;
  if (!bubbles.length || !panel.head) return;
  const at = drawn(beat, panel.head), kind = panel.voice || 'his', gone = limits.gone || panel.head[0] < 0 || panel.head[0] > 1;
  const head = limits.gone ? { x: limits.left(limits.top), y: limits.top, w: 1, h: 1 } : { x: at.x, y: at.y, w: at.w, h: at.h };
  const mouth = limits.gone ? head : drawn(beat, [...panel.mouth, 0, 0]), taken = (panel.keep || []).map(box => drawn(beat, box)).concat(limits.taken);
  const street = panel.headline && !gone;
  const [side, level, offset = 0] = limits.gone ? ['right', 0] : panel.say[beat.turn % panel.say.length];
  let sign = side === 'left' ? -1 : 1, top = limits.top;
  const places = [[sign, level, offset], [-sign, level, offset]];
  if (street) {
    const word = drawn(beat, panel.headline), coat = [1, 1.9, -2.2];
    if (wide) taken.push({ ...word, y: 0, h: word.y + word.h });
    else top = Math.max(top, word.y + word.h + 4);
    if (head.x - limits.left(head.y) < head.w * 2.55) places.unshift(coat);
    else places.push(coat);
    if (level !== 0) places.push([-1, 0, 0]);
  }
  beat.lines.style.fontSize = '';
  const full = parseFloat(getComputedStyle(beat.lines).fontSize);
  let best = null, size = full;
  for (const [direction, height, aside] of places) {
    if (best) break;
    sign = direction;
    for (const small of [1, 0.92, 0.85, 0.78, 0.7]) {
      if (best && best.cost <= (1 - small) * full * 11) break;
      size = Math.max(full * small, 18);
      beat.lines.style.fontSize = size + 'px';
      const tight = street && size === 18, sideways = tight && innerHeight < 480;
      const bodies = bubbles.map(one => tight ? { w: one.words.offsetWidth + 1.45 * size, h: (sideways ? 1.68 : 1.8) * size } : BALLOONS.room(one.words.offsetWidth, size, kind));
      const gap = size * (tight ? 0.2 : street && bubbles.length === 1 ? 0.58 : 0.35);
      const start = head.y + (height - 0.15) * head.h, way = height > 0.3 ? 1 : -1;
      const lean = sign * size * (kind === 'radio' ? 1.3 : -1.3);
      (bubbles.length > 1 ? [lean, -lean, 0] : [0]).forEach((step, other) => {
        const block = BALLOONS.cluster(bodies, step);
        const first = clamp(start - block.h / 2, top, limits.bottom - block.h);
        const travel = tight && way < 0 ? first - top : 400, stride = sideways ? 1 : 4;
        for (let move = 0; move < Math.min(400, travel + stride); move += stride) {
          const cost = move + (1 - small) * full * 11 + other * size * 1.4;
          if (best && best.cost <= cost) break;
          const y = first + way * Math.min(move, travel);
          if (y < top || y + block.h > limits.bottom) break;
          const rise = Math.min(1, Math.abs(Math.max(y, Math.min(head.y, y + block.h)) - head.y) / (head.h + gap)), reach = Math.sqrt(1 - rise * rise);
          const beside = head.x + sign * (Math.max(reach * (head.w + gap), head.w * 0.1) + aside * head.w);
          const low = Math.max(limits.left(y), limits.left(y + block.h)), high = Math.min(limits.right(y), limits.right(y + block.h)) - block.w;
          if (high < low) continue;
          const x = clamp(sign < 0 ? beside - block.w : beside, low, high);
          const placed = block.bodies.map(body => ({ x: x + body.x, y: y + body.y, w: body.w, h: body.h }));
          if (placed.every(body => near(body, head, gap) >= (kind === 'his' && body.y + body.h < head.y - head.h * 0.6 ? 0.84 : 1) && taken.every(box => !touches(body, box, 4)))) best = { cost, small, placed };
        }
      });
    }
  }
  size = Math.max(full * (best ? best.small : 0.78), 18);
  beat.lines.style.fontSize = size + 'px';
  if (!best) {
    const block = BALLOONS.cluster(bubbles.map(one => BALLOONS.room(one.words.offsetWidth, size, kind)), 0), y = Math.max(0, limits.top);
    const x = clamp(head.x - block.w * 0.7, limits.left(y), limits.right(y) - block.w);
    best = { placed: block.bodies.map(body => ({ x: x + body.x, y: y + body.y, w: body.w, h: body.h })) };
  }
  const middle = best.placed.reduce((sum, body) => sum + body.x + body.w / 2, 0) / best.placed.length;
  if (!gone) sign = Math.sign(middle - head.x) || sign;
  const reach = body => Math.hypot(body.x + body.w / 2 - mouth.x, body.y + body.h / 2 - mouth.y);
  const from = best.placed.reduce((one, other) => reach(other) < reach(one) - size ? other : one, best.placed[best.placed.length - 1]);
  const across = from.x + from.w / 2 - mouth.x, towards = Math.abs(across) < head.w * 1.3 ? sign : Math.sign(across);
  let cheek = head.x + towards * head.w;
  let tip = [mouth.x + towards * head.w * 0.56, mouth.y];
  if (kind === 'his') {
    const aim = [cheek, mouth.y], end = BALLOONS.short(from, aim, size);
    if (end !== aim) [tip, cheek] = [end, end[0]];
  }
  if (gone) tip = [towards < 0 ? Math.min(tip[0], from.x + from.w + size * 1.3) : Math.max(tip[0], from.x - size * 1.3), from.y + from.h * 0.55];
  ink(beat, bubbles, best.placed, from, tip, cheek, -towards, size, kind);
}

function ink(where, bubbles, bodies, from, tip, clear, side, size, kind) {
  const body = bodies.map((one, index) => BALLOONS.outline(one, BALLOONS.seeded(bubbles[index].words.textContent), kind)).join('');
  const tail = BALLOONS.tail(from, tip, clear, side, size, kind);
  where.lines.className = 'lines ' + kind;
  where.shapes.forEach((shape, index) => shape.setAttribute('d', index % 2 ? tail : body));
  bodies.forEach((body, index) => {
    const style = bubbles[index].style;
    [style.left, style.top, style.width, style.height] = [body.x, body.y, body.w, body.h].map(value => value.toFixed(1) + 'px');
  });
}

function voices(beat) {
  for (const voice of beat.side.querySelectorAll('.voice')) {
    const size = parseFloat(getComputedStyle(voice.lines).fontSize), bubbles = voice.bubbles;
    const block = BALLOONS.cluster(bubbles.map(one => BALLOONS.room(one.words.offsetWidth, size, 'mine')), bubbles.length > 1 ? size * 1.3 : 0);
    voice.style.width = block.w + 'px';
    voice.style.height = block.h + 'px';
    const last = block.bodies[block.bodies.length - 1];
    ink(voice, bubbles, block.bodies, last, [last.x + last.w - size * 0.2, last.y + last.h + size * 0.95], last.x + last.w - size * 0.6, 1, size, 'mine');
  }
}

function lettering(holder) {
  const back = draw('svg', { 'aria-hidden': 'true' }), shapes = ['edge', 'edge', 'fill', 'fill'].map(name => draw('path', { class: name })), lines = make('div', 'lines');
  back.append(...shapes);
  lines.append(back);
  return Object.assign(holder, { lines, shapes });
}

const EDGE = 16;

function closeups(main) {
  const last = beats[beats.length - 1], older = beats.filter(beat => beat !== last && beat !== main && (beat.panel.place === 'close' && beat.name !== 'ear'
    || beat.name === 'talk' && beats.indexOf(beat) > beats.indexOf(main) - 2));
  if (last.panel.place === 'close') return older.slice(-1).concat(last);
  return older.slice(-2);
}

function arrange() {
  const W = innerWidth, H = shelter.tall, rem = parseFloat(document.documentElement.style.fontSize), u = rem / 2, m = Math.max(EDGE + 2, 2 * u);
  const top = m, bottom = H - m, end = W - m, lean = (bottom - top) * 0.07, line = Math.max(1, H / 700);
  const slope = from => y => from - lean * (y - top) / (bottom - top);
  const door = slope(m + H * 0.335), start = y => door(y) + u, column = slope(end - 27 * rem);
  const quad = (left, right, from, to) => [[left(from), from], [right(from), from], [right(to), to], [left(to), to]], flat = x => () => x;
  strip.style.height = H + 'px';

  const last = beats[beats.length - 1], first = beats.filter(beat => beat.panel.place === 'first').pop();
  const main = beats.filter(beat => beat.panel.place !== 'first' && beat.panel.place !== 'close').pop();
  const places = new Map(), whole = quad(flat(m), flat(end), top, bottom);
  if (!main || !first || main.panel.place === 'all') places.set(main || first, { corners: whole });

  const rank = block => block.classList.contains('choices') ? 0 : 1;
  const low = shelter.seen ? shelter.seen - u : bottom;
  let free = low;
  const blocks = Array.from(last.side.querySelectorAll(shelter.seen ? '.choices' : '.choices, .card')).sort((one, other) => rank(one) - rank(other));
  for (const block of blocks) {
    const left = column(bottom), right = column(free);
    block.style.width = end - left + 'px';
    block.style.setProperty('--in', column(top) - left + 'px');
    if (block.classList.contains('card')) spell(block);
    const tall = block.offsetHeight, over = column(free - tall);
    slant(block, over - left, right - left);
    block.style.left = left + 'px';
    block.style.top = free - tall + 'px';
    free -= tall + u;
  }
  if (strolling) return lastPage({ m, top, bottom, end, u, rem, line, lean, free });
  let close = [], echo = null;
  if (main && !places.size) {
    close = main.panel.place === 'end' ? [] : closeups(main);
    const spoken = beats.filter(beat => beat.side.querySelector('.voice')).pop();
    if (spoken && main.panel.place !== 'end' && last.panel.place !== 'close' && beats.indexOf(spoken) >= beats.length - 2) { echo = spoken; close = []; }
    if (blocks.some(block => block.classList.contains('card'))) close = [];
    places.set(first, { corners: quad(flat(m), door, top, bottom) });
    const narrow = close.length > 1 || (close.length && blocks.length), limit = y => column(y) - u;
    const only = close.length === 1 && !narrow;
    if (only) free = top + (bottom - top) * 0.4;
    const corner = blocks.length || only ? [[end, top], [end, only ? free - u : free], [limit(free), only ? free - u : free], [limit(bottom), bottom]] : [[end, top], [end, bottom]];
    places.set(main, { corners: narrow ? quad(start, limit, top, bottom) : [[start(top), top], ...corner, [start(bottom), bottom]], limit });
    if (only) places.set(close[0], { corners: quad(column, flat(end), free, bottom) });
    else close.forEach((beat, index) => {
      const cut = top + (free - top) * (close.length < 2 ? 1 : close[1] === last ? 0.36 : 0.46), from = index ? cut + u : top, to = index === close.length - 1 ? free : cut;
      places.set(beat, { corners: quad(column, flat(end), from, to) });
    });
  }

  for (const beat of beats) {
    const found = places.get(beat);
    beat.node.classList.toggle('past', !found);
    beat.node.classList.toggle('echo', beat === echo);
    if (found) set(beat, Object.assign({ stage: [start(bottom), top, end, bottom], rem, line }, found));
  }
  if (main && places.get(main).limit) {
    const limit = places.get(main).limit;
    const right = y => main.name === 'open' && y < free ? end - 2 * u : Math.min(limit(y) - u, end - 2 * u);
    speak(main, { left: y => Math.max(m + u, start(y) + u), right, top: top + u * 1.5, bottom: low - u, taken: [] });
  } else if (main && !first) speak(main, { left: () => m + 2 * u, right: () => end - 2 * u, top: top + 2 * u, bottom: low - 2 * u, taken: [] });
  for (const beat of close) {
    const corners = places.get(beat).corners, x0 = corners[3][0], y0 = corners[0][1];
    speak(beat, { left: y => Math.max(x0, column(y)) + u, right: () => end - u, top: y0 + u, bottom: corners[2][1] - u, taken: [], gone: beat.node.classList.contains('small') && beat.name === 'talk' });
  }
  if (echo) {
    voices(echo);
    const voice = Array.from(echo.side.querySelectorAll('.voice')).pop();
    voice.style.left = end - 3 * u - voice.offsetWidth + 'px';
    voice.style.top = (blocks.length ? free : bottom - (bottom - top) * 0.2) - voice.offsetHeight - 3.6 * u + 'px';
  }
}

function slant(block, above, below) {
  block.style.setProperty('--cut', above || below ? `polygon(${above.toFixed(1)}px 0, 100% 0, 100% 100%, ${below.toFixed(1)}px 100%)` : 'none');
}

function grow(corners, by) {
  const count = corners.length, lines = corners.map((from, index) => {
    const to = corners[(index + 1) % count], length = Math.hypot(to[0] - from[0], to[1] - from[1]);
    const nx = (to[1] - from[1]) / length, ny = (from[0] - to[0]) / length;
    return [nx, ny, nx * from[0] + ny * from[1] + by];
  });
  return corners.map((_, index) => {
    const [a, b, c] = lines[(index + count - 1) % count], [d, e, f] = lines[index], det = a * e - b * d;
    return [(c * e - b * f) / det, (a * f - c * d) / det];
  });
}
const polygon = corners => 'polygon(' + corners.map(([x, y]) => x.toFixed(1) + 'px ' + y.toFixed(1) + 'px').join(', ') + ')';

function set(beat, { corners, limit, stage, rem, line }) {
  const large = !!limit, small = !large && beat !== beats[beats.length - 1] && beat.panel.place !== 'first' && beat.panel.place !== 'all';
  if (beat.panel.near) beat.panel = Object.assign(framed(beat.name), small ? framed(beat.name).near : {});
  const { panel, node, box } = beat, [across, down] = panel.size, xs = corners.map(one => one[0]), ys = corners.map(one => one[1]);
  const [x0, y0, x1, y1] = large ? stage : [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)], width = x1 - x0, height = y1 - y0;
  node.classList.toggle('small', small);
  beat.view.style.clipPath = polygon(corners);
  box.firstChild.style.clipPath = polygon(grow(corners, line));
  const past = small && panel.past, focus = past ? past.focus : panel.focus;
  let scale = Math.max(width / across, height / down, past ? width / past.width / across : 0);
  let [left, top] = [[x0, width, across, focus[0]], [y0, height, down, focus[1]]].map(([from, room, size, point]) =>
    from + clamp(room / 2 - point * size * scale, room - size * scale, 0));
  if (large && panel.head) {
    const [x, y, wide] = panel.head, right = limit(y0 + y * height) - rem - (x + wide) * across * scale;
    if (panel.place !== 'end' || panel.head[0] < 0.5) left = clamp(right, x1 - across * scale, x0);
    if (panel.word) left = clamp(Math.min(left, x1 - rem - (panel.word[0] + panel.word[2]) * across * scale), x1 - across * scale, x0);
  }
  if (panel.place === 'first' && beat !== beats[beats.length - 1]) {
    const [from, , wide] = panel.sign.box, room = (xs[1] + xs[2]) / 2 - x0;
    scale = Math.max(scale, 0.95 * (y1 - y0) / (down * UPRIGHT[3]));
    left = x0 + Math.max((room * 1.08 - wide * across * scale) / 2, 0) - from * across * scale;
    top = y1 - down * scale;
  }
  frame(beat, scale, left, top);
}

function bubble(name, line, values) {
  const node = make('p', 'bubble ' + name), words = node.words = make('span', 'words');
  words.setAttribute('aria-hidden', 'true');
  node.append(make('span', 'read', fill(line, values)), words);
  letter(words, line, values);
  return node;
}

const curly = text => text.replace(/'/g, '\u2019');
const letter = (node, line, values) => { node.textContent = curly(fill(line, values)); };

function say(beat, line, values) {
  const node = bubble('his', line, values);
  beat.bubbles.push(node);
  beat.lines.append(node);
  let short = values && values.name ? Array.from(values.name) : [];
  while (short.length > 3 && node.words.offsetWidth > most(beat)) {
    short = short.slice(0, -1);
    letter(node.words, line, Object.assign({}, values, { name: short.join('').replace(/[\s-]+$/, '') + '…' }));
  }
  if (beat.at) fit(beat);
  return node;
}

function most(beat, mine) {
  const size = parseFloat(getComputedStyle(mine || beat.lines).fontSize);
  if (wide && mine) return size * 11.2;
  return (wide ? Math.min(innerWidth * 0.3, size * 14) : Math.min(beat.box.clientWidth - 2 * EDGE, size * 17)) - size * (mine ? 3.6 : 1.7);
}

function split(beat, name, text) {
  const holder = name === 'mine' ? speaker(beat).lines : beat.lines, probe = bubble(name, ''), lines = [];
  const his = name === 'his', room = wide && his ? parseFloat(getComputedStyle(holder).fontSize) * 7.5 : most(beat, !his && holder) - (his ? beat.box.clientWidth * 0.14 : 0);
  probe.style.visibility = 'hidden';
  holder.append(probe);
  const fits = (line, part = 1) => {
    probe.words.textContent = line;
    return line.length <= 34 && probe.words.offsetWidth <= room * part;
  };
  const wrap = (sentence, part) => {
    const lines = [];
    let line = '';
    const next = () => { if (line) lines.push(line); line = ''; };
    for (const word of sentence.split(' ')) {
      if (fits((line + ' ' + word).trim(), part)) { line = (line + ' ' + word).trim(); continue; }
      next();
      for (const piece of word.match(/[^-]*-+|[^-]+/g)) {
        if (fits(line + piece, part)) { line += piece; continue; }
        next();
        for (const letter of Array.from(piece)) {
          if (line && !fits(line + letter, part)) next();
          line += letter;
        }
      }
    }
    return lines.concat(line || []);
  };
  for (const sentence of text.replace(/([.?!]) /g, '$1\n').split('\n')) {
    const whole = ((lines[lines.length - 1] || '') + ' ' + sentence).trim();
    if (fits(whole)) { lines.splice(-1, 1, whole); continue; }
    let best = wrap(sentence, 1);
    for (let part = 0.95; part > 0.5 && best.length > 1; part -= 0.05) {
      const even = wrap(sentence, part);
      if (even.length > best.length) break;
      best = even;
    }
    lines.push(...best);
  }
  probe.remove();
  return lines.filter(Boolean);
}

function spell(card) {
  const facts = Array.from(card.querySelectorAll('dd'));
  for (const fact of facts) {
    fact.classList.remove('long');
    fact.style.fontSize = '';
  }
  const tight = facts.filter(fact => fact.clientWidth && fact.clientWidth < fact.scrollWidth);
  const narrow = tight.filter(fact => fact.clientWidth < fact.scrollWidth * 0.85);
  for (const fact of narrow) fact.classList.add('long');
  let fitting = tight.map(fact => ({ fact, size: parseFloat(getComputedStyle(fact).fontSize) }));
  while (fitting.length) {
    fitting = fitting.filter(({ fact, size }) => size > 8 && fact.clientWidth < fact.scrollWidth);
    for (const line of fitting) {
      const room = line.fact.clientWidth / line.fact.scrollWidth;
      line.size = Math.max(8, Math.floor(line.size * room * 4) / 4);
    }
    for (const { fact, size } of fitting) fact.style.fontSize = size + 'px';
  }
}

function surround(panel) {
  const file = panel.around || panel.layers[0][0], shown = around.lastChild;
  if (wide || innerWidth < 760 || (shown && shown.getAttribute('src') === OWN + 'art/' + file)) return;
  around.append(picture(file));
  while (around.children.length > 2) around.firstChild.remove();
}

let heading = false;
function arrive(at, since) {
  requestAnimationFrame(now => {
    if (!heading) return;
    if (scrollY === at && now - since > 250) follow(true);
    else arrive(scrollY, scrollY === at ? since : now);
  });
}
['wheel', 'touchstart', 'pointerdown'].forEach(kind => addEventListener(kind, () => { heading = false; }, { passive: true }));

function follow(jump) {
  const beat = beats[beats.length - 1];
  if (!beat || wide || strolling || shelter.seen) return;
  const end = beat.node.offsetTop + beat.node.offsetHeight + (beat.panel.full ? 0 : EDGE) - innerHeight;
  heading = !(jump || still.matches || beats.length < 2);
  scrollTo({ top: Math.max(0, end), behavior: heading ? 'smooth' : 'auto' });
  if (heading) arrive(scrollY, performance.now());
}

let waiting = false;
addEventListener('scroll', () => {
  if (waiting || wide || still.matches) return;
  waiting = true;
  requestAnimationFrame(() => {
    waiting = false;
    for (const layer of strip.querySelectorAll('.beat:not(.offscreen) .far')) {
      const box = layer.closest('.panel').getBoundingClientRect(), off = clamp((box.top + box.height / 2) / innerHeight - 0.5, -1, 1);
      layer.style.translate = '0 ' + (off * -4).toFixed(2) + '%';
    }
  });
}, { passive: true });

function refit() {
  const before = wide, all = document.documentElement;
  wide = roomy();
  all.classList.add('cutting');
  all.classList.toggle('wide', wide);
  all.style.fontSize = wide ? Math.max(13, Math.min(innerWidth * 0.013, innerHeight * 0.023)) + 'px' : '';
  if (before !== wide) {
    images.clear();
    strip.style.cssText = '';
    for (const beat of beats) {
      for (const node of [beat.box, beat.view, beat.box.firstChild, ...beat.side.children]) node.style.cssText = '';
      beat.node.classList.remove('past', 'small', 'echo');
      dress(beat);
      corners(beat);
    }
    if (['moment', 'list', 'ear', 'ticket', 'wait', 'talk', 'later'].includes(beats.at(-1)?.name)) prepare('open', 'shut');
  }
  if (!wide) beats.forEach(fit);
  else if (beats.length) arrange();
  const row = document.querySelector('.now .typed');
  if (row && row.redraw) row.redraw();
  if (beats.length) surround(beats[beats.length - 1].panel);
  if (wide) scrollTo(0, 0);
  else follow(true);
  void strip.offsetWidth;
  all.classList.remove('cutting');
  if (before !== wide) motion();
}

const shelter = { seen: 0, tall: innerHeight };
function seek() {
  const view = window.visualViewport, field = document.querySelector('.now .typed input');
  const seen = view ? Math.round(Math.min(view.height * view.scale, innerHeight)) : innerHeight;
  const open = field && field === document.activeElement && seen < shelter.tall - 120;
  if (!open && !shelter.seen) return;
  shelter.seen = open ? seen : 0;
  document.documentElement.classList.toggle('typing', !!open);
  const beat = beats[beats.length - 1], offset = view ? view.offsetTop : 0;
  if (wide) {
    strip.style.translate = open ? '0 ' + offset + 'px' : '';
    return arrange();
  }
  strip.style.paddingBottom = open ? shelter.tall + 'px' : '';
  if (!open) {
    for (const one of beats) one.cap = 0;
    fit(beat);
    return follow(true);
  }
  const row = field.closest('.typed');
  beat.cap = 0;
  fit(beat);
  const all = [row, ...beat.bubbles].map(one => () => one.getBoundingClientRect());
  const top = () => Math.min(...all.map(one => one().top)) - 8, bottom = () => Math.max(...all.map(one => one().bottom)) + 10;
  if (bottom() - top() > seen) {
    const beside = row.getBoundingClientRect().left > beat.box.getBoundingClientRect().right - 1;
    beat.cap = Math.max(100, beside ? seen - 8 : seen - row.offsetHeight - 28);
    fit(beat);
  }
  heading = false;
  scrollTo({ top: Math.max(0, scrollY + bottom() - seen - offset), behavior: 'instant' });
}
if (window.visualViewport) {
  visualViewport.addEventListener('resize', seek);
  visualViewport.addEventListener('scroll', () => { if (wide) seek(); });
}
document.addEventListener('focusin', () => { for (const wait of [350, 700]) setTimeout(seek, wait); });
document.addEventListener('focusout', () => setTimeout(seek, 50));

let size = [innerWidth, innerHeight];
addEventListener('resize', () => {
  if (innerWidth === size[0] && document.activeElement && document.activeElement.tagName === 'INPUT') return seek();
  size = [innerWidth, innerHeight];
  shelter.tall = innerHeight;
  refit();
});
refit();
if (document.fonts) document.fonts.addEventListener('loadingdone', refit);

function captions(beat, lines, unseen) {
  for (const line of lines) beat.box.append(make('p', 'caption', curly(line)));
  if (unseen) beat.box.querySelector('.caption').append(make('span', 'read', ' ' + unseen));
  corners(beat);
}
function corners(beat) {
  const free = beat.panel.corners || ['top left'];
  beat.box.querySelectorAll('.caption').forEach((node, index) => {
    node.className = ['caption', ...free[index].split(' ').map(side => 'at-' + side), ...(index ? ['then'] : []), ...(index && free[0] === free[1] ? ['under'] : [])].join(' ');
  });
}

function deed(beat, text) {
  beat.side.querySelector('.choices').replaceWith(make('p', 'caption deed', curly(text)));
  fit(beat);
}

function offer(beat, ...rows) {
  const list = beat.side.querySelector('.choices') || make('div', 'choices');
  list.setAttribute('role', 'group');
  list.setAttribute('aria-label', SAY.yourChoice);
  rows.forEach((row, index) => {
    const key = make('kbd', '', index + 1);
    key.setAttribute('aria-hidden', 'true');
    row.append(key);
    list.append(row);
  });
  const all = Array.from(list.querySelectorAll('.choice')), pick = row => all.forEach(one => one.classList.toggle('on', one === row));
  for (const row of all) {
    row.addEventListener('focusin', () => pick(row));
    row.addEventListener('pointermove', event => { if (event.pointerType === 'mouse') pick(row); });
  }
  if (!list.parentNode) beat.side[beat.side.querySelector('.end') ? 'append' : 'prepend'](list);
  const first = list.querySelector('input'), loud = list.querySelector('.choice:not(.quiet)');
  if (loud) pick(loud);
  fit(beat);
  for (const row of rows) if (row.redraw) row.redraw();
  follow();
  const target = first && (typing || !first.value) ? first : list.querySelector('button.choice:not(.quiet)');
  if (target && (!touch.matches || (typing && first))) target.focus({ preventScroll: true });
  typing = false;
}

function choice(text, chosen, quiet) {
  const button = make('button', 'choice' + (quiet ? ' quiet' : '')), words = make('span', 'words', curly(text));
  words.setAttribute('aria-hidden', 'true');
  button.type = 'button';
  button.setAttribute('aria-label', text);
  button.append(words);
  button.addEventListener('click', chosen, { once: true });
  return button;
}

function speaker(beat) {
  let voice = beat.side.querySelector('.voice');
  if (!voice) {
    voice = lettering(make('div', 'voice'));
    voice.bubbles = [];
    voice.append(voice.lines);
    beat.side.prepend(voice);
  }
  return voice;
}

function said(beat, ...lines) {
  for (const old of beat.side.querySelectorAll('.choices, .card')) old.remove();
  const voice = speaker(beat);
  for (const line of lines) {
    const node = bubble('mine', line);
    voice.bubbles.push(node);
    voice.lines.append(node);
  }
  fit(beat);
}

function typed(id, hint, options, ready, chosen) {
  const form = make('form', 'choice typed'), field = make('input'), go = make('button', 'go');
  field.id = id;
  Object.assign(field, { type: 'text', placeholder: hint }, options);
  field.setAttribute('enterkeyhint', 'send');
  field.setAttribute('aria-label', hint);
  go.type = 'submit';
  go.setAttribute('aria-label', SAY.sayIt);
  const arrow = draw('svg', { viewBox: '0 0 24 24', 'aria-hidden': 'true' });
  arrow.append(draw('path', { d: 'M4 12h15M13 5.5 19.5 12 13 18.5' }));
  go.append(arrow);
  const check = () => { go.disabled = !ready(field.value); };
  field.addEventListener('input', check);
  check();
  form.append(field, go);
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!go.disabled) chosen(field.value.trim().replace(/\s+/g, ' '));
  });
  return form;
}

const BLANKS = 6;
function blanks(id, before, open, close, hint, options, ready, chosen) {
  const form = typed(id, hint, options, ready, chosen);
  const field = form.querySelector('input'), label = make('label', 'words', curly(before)), line = make('span', 'line'), blank = make('span', 'blank'), shown = make('span', 'shown');
  field.placeholder = '';
  label.htmlFor = id;
  const [start, stop] = [open, close].map(text => { const mark = make('span', 'words', text); mark.setAttribute('aria-hidden', 'true'); return mark; });
  shown.setAttribute('aria-hidden', 'true');
  blank.append(field, shown);
  line.append(label, ...(open ? [start] : []), blank, stop);
  form.prepend(line);
  form.redraw = () => {
    const text = field.value, tail = make('span', '', text.match(/\s*$/)[0]);
    const left = text && field !== document.activeElement ? 0 : Math.max(0, BLANKS - Array.from(text).length);
    shown.replaceChildren('\u200b' + text.trimEnd(), tail, make('i', 'caret'), ...Array.from({ length: left }, () => make('i', 'slot')));
    blank.style.fontSize = '';
    for (let size = parseFloat(getComputedStyle(blank).fontSize); shown.scrollWidth > blank.clientWidth + 1 && size > 16;) blank.style.fontSize = (size = Math.max(16, size - 1)) + 'px';
    stop.style.marginLeft = left ? '' : -tail.offsetWidth - (shown.scrollWidth > blank.clientWidth + 1 ? 0 : 3) + 'px';
  };
  for (const change of ['input', 'focus', 'blur']) field.addEventListener(change, form.redraw);
  form.addEventListener('click', event => { if (!event.target.closest('button, input, label')) field.focus({ preventScroll: true }); });
  return form;
}
const nameChoice = chosen => blanks('name', SAY.choices.name, '', '.', SAY.choices.nameHint, { maxLength: 40, autocomplete: 'name', autocapitalize: 'words', spellcheck: false },
  value => /\p{L}/u.test(value), chosen);

function lineChoice(chosen) {
  const form = blanks('line', SAY.choices.line, '\u201c', '\u201d', SAY.choices.lineHint, { maxLength: 120, autocomplete: 'off', value: draft }, value => value.trim(), text => {
    draft = '';
    chosen(text);
  });
  form.addEventListener('input', event => { draft = event.target.value; });
  return form;
}

document.addEventListener('keydown', event => {
  const list = document.querySelector('.now .choices');
  if (!list || event.ctrlKey || event.altKey || event.metaKey) return;
  const field = document.activeElement && document.activeElement.tagName === 'INPUT' ? document.activeElement : null;
  if (event.key === 'ArrowUp' || event.key === 'ArrowDown') {
    const all = Array.from(list.querySelectorAll('input, button:not(:disabled)'));
    const next = all.indexOf(document.activeElement) + (event.key === 'ArrowDown' ? 1 : -1);
    all[(next + all.length) % all.length].focus({ preventScroll: true });
    event.preventDefault();
  } else if (/^[1-9]$/.test(event.key) && !(field && field.value)) {
    const row = list.querySelectorAll('.choice')[event.key - 1];
    if (!row) return;
    event.preventDefault();
    const target = row.querySelector('input') || row;
    if (target.tagName === 'INPUT') target.focus({ preventScroll: true });
    else target.click();
  }
});

let timezone = '';
setTimeout(() => {
  try { timezone = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (_) { }
}, 0);

function details() {
  const now = new Date(), two = n => ('0' + n).slice(-2);
  return { screen: [screen.width, screen.height], language: navigator.language || '', timezone,
    clock: two(now.getHours()) + ':' + two(now.getMinutes()), path: location.pathname };
}

function card(you) {
  const mine = details(), words = SAY.card, node = make('div', 'card'), top = make('div', 'top'), rows = make('dl');
  node.setAttribute('role', 'group');
  node.setAttribute('aria-label', words.title);
  top.append(make('b', '', words.title));
  const facts = Object.assign({}, you, { screen: mine.screen.join(' x '), language: mine.language, timezone: mine.timezone.replace(/_/g, ' '),
    clock: mine.clock });
  for (const key of ['device', 'system', 'browser', 'address', 'connection', 'hardware', 'timezone', 'screen', 'language', 'clock']) {
    if (!facts[key]) continue;
    const row = make('div', key);
    row.append(make('dt', '', words[key]), make('dd', '', facts[key]));
    rows.append(row);
  }
  const more = make('button', 'more', words.more);
  more.type = 'button';
  more.setAttribute('aria-expanded', 'false');
  more.addEventListener('click', () => {
    const open = node.classList.toggle('open');
    more.textContent = open ? words.less : words.more;
    more.setAttribute('aria-expanded', String(open));
    fit(beats[beats.length - 1]);
    follow(true);
  });
  top.append(more);
  node.append(top, rows);
  return node;
}

function clear() {
  run += 1;
  priority = null;
  images.clear();
  panels.disconnect();
  beats.at(-1)?.remarks?.(false);
  blink(null);
  FLICKER.seen(false);
  strolling = false;
  beats.length = 0;
  strip.textContent = '';
  heard = 0;
}

async function begin(first) {
  clear();
  PANELS = panelsFor(FRONT.rain);
  const mine = run;
  FLICKER.dark();
  const beat = show('door');
  const [now] = await Promise.all([call('status'), loaded(beat.ready)]);
  if (mine !== run) return;
  if (now.state !== 'checking' && now.state !== 'let-in') return outside(beat);
  if (now.state === 'checking') prepare('open', 'shut');
  await Promise.all([pause(still.matches ? 0 : 1800), loaded(prepare(now.state === 'checking' ? 'wait' : 'open'))]);
  if (mine !== run) return;
  if (now.state === 'checking') wait(now);
  else settle(now, false);
}

function outside(beat) {
  const mine = run;
  captions(beat, FRONT.captions);
  const approach = async () => {
    const [now] = await Promise.all([call('status'), loaded(prepare('ask'))]);
    if (mine !== run) return;
    if (now.state === 'start') return ask(now);
    if (now.state === 'checking') wait(now);
    else settle(now, false);
  };
  offer(beat, choice(FRONT.action, () => {
    deed(beat, FRONT.action);
    beforeLights(approach());
  }), anotherDoor());
}

const anotherDoor = () => choice(SAY.choices.next, () => { DEMO.next(); turnTo(); }, true);

function turnTo() {
  FRONT = DEMO.front();
  begin('');
  scrollTo({ top: 0, behavior: 'instant' });
}
addEventListener('hashchange', () => { DEMO.leave(); turnTo(); });

function theEnd(beat) {
  beat.box.append(make('p', 'end', SAY.theEnd));
  offer(beat, choice(SAY.choices.again, turnTo), anotherDoor());
}

async function enter() {
  run += 1;
  const mine = run, beat = show('open');
  SAY.letIn.forEach(line => say(beat, line));
  await pause(2500);
  if (mine === run) theEnd(beat);
}

function ask(now) {
  const beat = show('ask', false);
  SAY.ask.forEach(line => say(beat, line));
  beat.side.append(card(now.you));
  question(beat);
  beat.side.querySelector('#name').addEventListener('input', () => prepare('list'), { once: true });
  return prepare('moment').then(() => {
    if (beat === beats.at(-1) && beat.side.querySelector('.choices')) return prepare('leaving');
  });
}

function question(beat) {
  offer(beat, nameChoice(name => { said(beat, ...split(beat, 'mine', SAY.choices.name + ' ' + name.replace(/\.$/, '') + '.')); check(name); }),
    choice(SAY.choices.leave, () => { said(beat, SAY.choices.leave); left(SAY.left); }, true));
}

async function check(name) {
  const mine = run, again = lines => { const beat = show('ask'); lines.forEach(line => say(beat, line)); return beat; };
  const verdict = NAMES.judge(name), same = NAMES.clean(name).toLowerCase() === doubted;
  if (verdict === 'no') return question(again(SAY.badName));
  const asking = call('ask', Object.assign(details(), { name }));
  const writing = loaded(prepare('moment', 'list'), 1000);
  beforeLights(writing.then(() => {
    if (mine === run) return prepare('open', 'shut', 'ear');
  })).then(() => {
    if (mine === run) prepare('ticket', 'wait');
  });
  let news = null, now = null, odd = same;
  asking.then(now => { if (now.state !== 'checking' && hurry) hurry(); });
  const doubt = beat => { doubted = NAMES.clean(name).toLowerCase(); question(beat || again(SAY.oddName)); };
  if (verdict === 'odd' && !same) {
    const beat = again(SAY.oddName);
    now = await asking;
    if (mine !== run) return;
    if (now.state === 'odd-name') return doubt(beat);
    odd = true;
  }
  if (!now || now.state === 'checking') {
    const moment = pause(1500);
    await writing;
    if (mine !== run) return;
    for (const [name, lines] of [['moment', odd ? SAY.writtenDown : SAY.moment], ['list', SAY.checking]]) {
      const beat = show(name);
      lines.forEach(line => say(beat, line));
      await (name === 'moment' ? moment : pause(1500));
    }
    now = await asking;
  }
  if (mine !== run) return;
  if (now.state === 'bad-name') return question(again(SAY.badName));
  if (now.state === 'odd-name') return doubt();
  if (now.state !== 'checking') return settle(now, false);
  const watching = watch(now, done => { news = done; if (hurry) hurry(); });
  await loaded(prepare('ear'), 900);
  if (mine !== run) return;
  if (news) return settle(news, true);
  const first = name.split(/[\s.-]+/).map(letters).find(part => part.length > 1) || letters(name);
  const spelt = first.slice(0, 12).join('-');
  const values = { name, spelt, a: 'aeiou'.includes(name[0].toLowerCase()) ? 'an' : 'a' };
  const ear = show('ear');
  for (const line of odd ? SAY.somebody : SAY.naming.slice(0, first.length > 1 ? 2 : 1)) {
    if (news) break;
    say(ear, line, values);
    await pause(1700);
  }
  if (mine !== run) return;
  if (!news) {
    label(show('ticket'), 'number', fill(SAY.ticket, now));
    await pause(1900);
  }
  if (mine !== run) return;
  if (news) return settle(news, true);
  wait(now, watching);
}

function watch(now, changed) {
  const mine = run, watching = { now, onTime: null };
  let faults = 0;
  const poll = async () => {
    if (mine !== run) return;
    const next = await call('status');
    if (mine !== run) return;
    if (next.state === 'fault') faults += 1;
    else faults = 0;
    if (next.state === 'checking') {
      watching.now = next;
      if (watching.onTime) watching.onTime(next);
      if (watching.onTalk && fresh(next).length) watching.onTalk();
    } else if (!faults || faults > 3) {
      return (watching.changed || changed)(next);
    }
    setTimeout(poll, 1500);
  };
  setTimeout(poll, 1200);
  return watching;
}

const fresh = now => now.talk.filter(line => line[1] && line[0] > heard);

function foot(beat, watching) {
  const mine = run, now = watching.now, list = make('div', 'choices'), time = make('div', 'time'), bar = make('i'), track = make('div', 'bar');
  if (now.more) prepare('later');
  beat.side.querySelectorAll('.choices').forEach(old => old.remove());
  track.setAttribute('role', 'img');
  track.setAttribute('aria-label', SAY.timeLeft);
  track.append(bar);
  time.append(make('b', '', fill(SAY.ticket, now)), track);
  list.append(time);
  beat.side.prepend(list);
  watching.onTime = next => { bar.style.transform = `scaleX(${next.left / next.of})`; };
  watching.onTime(now);
  const rows = now.more ? [lineChoice(async text => {
    said(beat, ...split(beat, 'mine', text));
    const next = await call('say', { text });
    if (mine !== run) return;
    if (next.state === 'fault' || next.state === 'bad-name') {
      draft = text;
      return foot(beat, watching);
    }
    if (next.state !== 'checking') return settle(next, true);
    watching.now = next;
    if (beat.node.classList.contains('now')) wait(next, watching, SAY.passing);
  })] : [];
  offer(beat, ...rows, choice(SAY.choices.withdraw, async () => {
    run += 1;
    const leaving = run;
    said(beat, SAY.choices.withdraw);
    const next = await call('leave', {});
    if (leaving !== run) return;
    if (next.state === 'left') left(next.late ? SAY.leftLate : SAY.left);
    else settle(next, true);
  }, true));
}

async function talk(watching) {
  const mine = run;
  watching.onTalk = null;
  let beat = null;
  const before = heard ? [] : watching.now.talk, last = before.filter(line => line[1]).pop();
  if (last) heard = last[0] - 1;
  while (fresh(watching.now).length) {
    const next = fresh(watching.now)[0];
    heard = next[0];
    for (const line of split(beat || beats[beats.length - 1] || show('talk'), 'his', next[2])) {
      if (!beat || beat.bubbles.length === (beat.panel.lines || 2)) beat = show('talk');
      say(beat, line);
      await pause(500 + 35 * line.length);
      if (mine !== run) return;
    }
  }
  const answers = last ? before.filter(line => line[0] > last[0]).map(line => split(beat, 'mine', line[2])) : [];
  if (answers.length) said(beat, ...[].concat(...answers));
  foot(beat, watching);
  watching.onTalk = () => talk(watching);
}

function wait(now, watching, first) {
  const mine = run;
  watching = watching || watch(now);
  watching.changed = next => settle(next, true);
  if (fresh(watching.now).length) return talk(watching);
  const beat = show(beats.some(one => one.name === 'wait') ? 'later' : 'wait');
  foot(beat, watching);
  watching.onTalk = () => talk(watching);
  if (first) first.forEach(line => say(beat, line));
  const lines = SAY.idle.slice().sort(() => Math.random() - 0.5);
  const telling = () => mine === run && beat.node.classList.contains('now');
  const mutter = text => {
    beat.bubbles.splice(0).forEach(old => old.remove());
    beat.turn += 1;
    return say(beat, text);
  };
  const checking = again => SAY.waiting.forEach(line => { const node = mutter(line); if (again) node.setAttribute('aria-live', 'off'); });
  let timer, index = 0, explain = !!first, delay = first ? 4000 : 15000;
  const remark = () => {
    if (!telling()) return;
    if (explain) {
      checking(true);
      delay = index ? 15000 : 11000;
    } else {
      mutter(lines[index++ % lines.length]);
      delay = 5000;
    }
    explain = !explain;
    timer = setTimeout(remark, delay);
  };
  if (!first) checking();
  beat.remarks = visible => {
    if (!visible) {
      clearTimeout(timer);
      timer = null;
    } else if (!timer) timer = setTimeout(remark, delay);
  };
  motion();
}

function settle(now, live) {
  if (now.state === 'let-in') return enter();
  if (now.state === 'turned-away') return refuse();
  if (['start', 'checking'].includes(now.state)) return begin('');
  sorry(now);
}

function refuse() {
  run += 1;
  prepare('leaving', 'push');
  const beat = show('shut');
  SAY.turnedAway.forEach(line => say(beat, line));
  offer(beat, choice(SAY.choices.goAway, () => { said(beat, SAY.choices.goAway); stroll('refused', SAY.wise); }),
    choice(SAY.choices.push, () => { deed(beat, SAY.choices.push); call('push', {}); stroll('pushed'); }, true));
}

const left = lines => stroll('left', lines);

async function stroll(ending, lines = []) {
  const mine = ++run;
  const tale = SAY.endings[ending], from = beats.length;
  const first = loaded(prepare(tale[0].panel), 1800);
  beforeLights(first.then(() => {
    if (mine === run) return prepare(...tale.slice(1).map(part => part.panel));
  }));
  await first;
  if (mine !== run) return;
  let turn = 0;
  strolling = true;
  tale.forEach((part, index) => {
    const beat = show(part.panel);
    beat.node.classList.add('tale');
    beat.node.style.setProperty('--turn', turn + 's');
    turn += part.pause || 1.4;
    captions(beat, part.captions || [], part.unseen);
    (part.says || (index ? [] : lines)).forEach(line => say(beat, line));
    if (part.end) theEnd(beat);
    if (part.back) offer(beat, choice(part.back, () => { begin(''); scrollTo({ top: 0, behavior: 'instant' }); }));
    fit(beat);
  });
  const all = beats.slice(from);
  if (!wide) scrollTo({ top: all[0].node.offsetTop - (all[0].node.offsetTop ? EDGE / 2 : 0), behavior: still.matches ? 'auto' : 'smooth' });
  let free = 0;
  const watcher = new IntersectionObserver(found => {
    for (const { isIntersecting, target } of found) {
      if (!isIntersecting) continue;
      watcher.unobserve(target);
      const index = all.findIndex(beat => beat.box === target);
      const now = performance.now(), start = wide || still.matches ? now : Math.max(now, free);
      free = start + (tale[index].pause || 0) * 1000;
      const due = new Promise(done => setTimeout(done, start - now));
      Promise.all([due, loaded(all[index].ready)]).then(() => {
        if (mine !== run) return;
        target.parentNode.classList.add('seen');
        motion();
      });
    }
  }, { threshold: 0.4 });
  all.forEach(beat => watcher.observe(beat.box));
}

function lastPage({ m, top, bottom, end, u, rem, line, lean, free }) {
  const all = beats.filter(beat => beat.node.classList.contains('tale')), cut = top + (bottom - top) * 0.36;
  const edge = y => m + (end - m) * 0.4 - lean * (y - top) / (bottom - top), left = () => m, right = () => end, start = y => edge(y) + u;
  const quad = (one, other, from, to) => [[one(from), from], [other(from), from], [other(to), to], [one(to), to]];
  const places = [quad(left, edge, top, bottom), quad(start, right, top, cut), quad(start, right, cut + u, bottom)];
  for (const beat of beats) {
    beat.node.classList.toggle('past', !all.includes(beat));
    beat.node.classList.remove('echo');
  }
  all.forEach((beat, index) => {
    const corners = places[index], from = corners[0][1], to = corners[2][1], sides = index ? [start, right] : [left, edge];
    set(beat, { corners, rem, line });
    const mark = (name, value) => beat.box.style.setProperty(name, value.toFixed(1) + 'px');
    mark('--x', sides[0](from) + u * 1.5); mark('--y', from + u * 1.5); mark('--right', innerWidth - sides[1](to) + u * 1.5); mark('--bottom', shelter.tall - to + u * 1.5);
    const place = beat.panel.end && drawn(beat, [...beat.panel.end, 0, 0]);
    if (place) { mark('--x-end', place.x); mark('--y-end', Math.min(place.y, to - 5 * u)); }
    speak(beat, { left: y => sides[0](y) + u, right: y => sides[1](y) - u, top: from + u, bottom: Math.min(to, index ? free + u : to) - u, taken: [] });
  });
}

const inMinutes = seconds => { const n = Math.max(1, Math.ceil((seconds || 0) / 60)); return { wait: n === 1 ? 'a minute' : n + ' minutes' }; };

function sorry(now) {
  run += 1;
  const mine = run, beat = show('sorry'), until = Date.now() + (now.wait || 0) * 1000;
  const minutes = () => inMinutes((until - Date.now()) / 1000);
  const lines = { 'no-answer': SAY.noAnswer, }[now.state]
    || (now.wait ? SAY.unavailableFor : SAY.unavailable);
  const spoken = lines.map(line => say(beat, line, minutes()));
  offer(beat, choice(SAY.choices.later, () => { said(beat, SAY.choices.later); left(SAY.left); }, true));
  const look = async () => {
    if (mine !== run) return;
    if (now.wait) {
      if (Date.now() >= until) return begin('');
      spoken.forEach((node, index) => {
        if (node.firstChild.textContent === fill(lines[index], minutes())) return;
        node.setAttribute('aria-live', 'off');
        node.firstChild.textContent = fill(lines[index], minutes());
        letter(node.words, lines[index], minutes());
        fit(beat);
      });
    } else {
      const next = await call('status');
      if (mine !== run) return;
      if (next.state !== 'fault' && next.state !== now.state) return begin('');
    }
    setTimeout(look, wait);
  };
  const wait = now.wait ? 1000 : now.state === 'busy' ? 5000 : 30000;
  setTimeout(look, wait);
}

if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
begin(document.documentElement.dataset.first);
