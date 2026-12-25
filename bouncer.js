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

(() => {
  const LETTERS = {
    'street-tall.webp': { lit: ['street-tall-lit.webp', [0.3507, 0, 0.6493, 0.2713]], lone: ['street-tall-lone.webp', [0.65, 0.0853, 0.1229, 0.0853]] },
    'street-wide.webp': { lit: ['street-wide-lit.webp', [0.4188, 0, 0.5391, 0.4188]], lone: ['street-wide-lone.webp', [0.6469, 0.1125, 0.0871, 0.135]] },
    'sorry-tall.webp': { lit: ['sorry-tall-lit.webp', [0.1486, 0, 0.8514, 0.2948]], lone: ['sorry-tall-lone.webp', [0.5528, 0.1236, 0.1722, 0.0819]] },
    'ear-back.webp': { lit: ['ear-back-lit.webp', [0.0611, 0, 0.9389, 0.1696]] },
    'left-tall.webp': { lit: ['left-tall-lit.webp', [0.4368, 0, 0.5632, 0.2759]] },
    'left-wide.webp': { lit: ['left-wide-lit.webp', [0.3847, 0, 0.6153, 0.2921]] },
    'fallen-tall.webp': { lit: ['fallen-tall-lit.webp', [0.4396, 0, 0.4924, 0.3093]] },
    'fallen-wide.webp': { lit: ['fallen-wide-lit.webp', [0.52, 0, 0.2896, 0.2326]] },
    'ask-man.webp': { lit: ['ask-man-lit.webp', [0.3577, 0, 0.6, 0.6928]] },
    'moment-man.webp': { lit: ['moment-man-lit.webp', [0.341, 0.0006, 0.6185, 0.6867]] },
    'shut-man.webp': { lit: ['shut-man-lit.webp', [0.3501, 0, 0.645, 0.6881]] },
    'wait-man.webp': { lit: ['wait-man-lit.webp', [0.3415, 0, 0.6203, 0.6686]] },
    'later-man.webp': { lit: ['later-man-lit.webp', [0.3374, 0, 0.6481, 0.6927]] },
    'ear-man.webp': { lit: ['ear-man-lit.webp', [0.3924, 0, 0.3536, 0.6988]] }
  };
  const EYES = {
    'ask-man.webp': { box: [0.41107, 0.16795, 0.14528, 0.02589], half: 'ask-man-half.webp', shut: 'ask-man-shut.webp' },
    'wait-man.webp': { box: [0.34006, 0.147, 0.13977, 0.0318], half: 'wait-man-half.webp', shut: 'wait-man-shut.webp' },
    'later-man.webp': { box: [0.26861, 0.12034, 0.1335, 0.0437], half: 'later-man-half.webp', shut: 'later-man-shut.webp' },
    'shut-man.webp': { box: [0.40028, 0.16147, 0.1576, 0.03326], half: 'shut-man-half.webp', shut: 'shut-man-shut.webp' },
  };
  window.SHADES = { door: ['shade-door.webp', [-0.75, 0.9254, 1.9298, 0.315]], cuffs: ['shade-cuffs.webp', [-0.75, 0.9254, 1.9298, 0.3147]] };
  const rope = ['rope.webp', 'still', 0, [0.045, 0.69, 0.8, 0.3141]];
  const street = (file, box, rest) => Object.assign({
    place: 'main', size: [1600, 1000], focus: [0.4, 0.1], word: [0.506, 0.0728, 0.3292, 0.1907], keep: [[0.779, 0.452, 0.1, 0.14], [0.506, 0.0728, 0.3292, 0.1907]], say: [['left', -0.25]], lines: 3,
    near: { past: { width: 0.24, focus: [0.77, 0.5] } }, light: [[0.8289, 0.5217, 0.1]], lights: LETTERS, eyes: EYES,
    layers: [['street-wide.webp', 'far'], [file, 'breathe', 0, box], rope]
  }, rest);
  const corner = (file, box, rest) => street(file, box, Object.assign({ say: [['left', -0.2], ['left', -1.15], ['left', 0.6]] }, rest));
  const close = (file, box, rest) => Object.assign({
    size: [800, 1120], focus: [0.5, 0], width: 1, most: 1.4, word: [0.4661, 0.0503, 0.4328, 0.1119], keep: [[0.84, 0.244, 0.1, 0.1], [0.4661, 0.0503, 0.4328, 0.1119]], say: [['left', -0.25]], light: [[0.8903, 0.3138, 0.15]], lights: LETTERS, eyes: EYES,
    layers: [['street-tall.webp', 'far'], [file, 'breathe', 0, box]]
  }, rest);
  const watching = (file, box, rest) => close(file, box, Object.assign({ say: [['left', -0.1], ['left', -1.1], ['left', 0.55]] }, rest));

  const asking = {
    rain: true,
    tall: close('ask-man.webp', [0.1035, 0.3311, 1.0128, 0.6733], { head: [0.595, 0.456, 0.132, 0.127], mouth: [0.6, 0.512] }),
    wide: street('ask-man.webp', [0.106, 0.2491, 0.5997, 0.893], { head: [0.397, 0.415, 0.078, 0.168], mouth: [0.4, 0.489] })
  };
  const halt = {
    head: [0.4, 0.409, 0.079, 0.157], mouth: [0.401, 0.478], keep: [[0.779, 0.452, 0.1, 0.14], [0.506, 0.0728, 0.3292, 0.1907], [0.124, 0.544, 0.122, 0.344]],
    layers: [['street-wide.webp', 'far'], ['moment-man.webp', 'breathe', 0, [0.0449, 0.255, 0.7031, 0.8994]]]
  };

  window.PANELS = {
    door: {
      rain: true,
      tall: { size: [800, 1480], focus: [0.5, 0.3], width: 1, corners: ['top left', 'bottom right'] },
      wide: { place: 'first', size: [1600, 1000], focus: [0.4, 0.2], corners: ['top left', 'bottom left'] }
    },
    ask: asking,
    moment: {
      rain: true,
      tall: close('moment-man.webp', [0.0237, 0.3363, 1.1806, 0.6742], {
        head: [0.62, 0.452, 0.132, 0.118], mouth: [0.621, 0.503], keep: [[0.84, 0.244, 0.1, 0.1], [0.4661, 0.0503, 0.4328, 0.1119], [0.157, 0.553, 0.205, 0.258]]
      }),
      wide: street('', [], halt)
    },
    list: {
      size: [800, 440], mouth: [-0.12, 0.2], head: [-0.12, 0.2, 0.1, 0.2], say: [['right', 0]], layers: [['list.webp', 'pop']],
      tall: { focus: [0.5, 0.4], width: 0.9, side: 'right' },
      wide: { place: 'close', focus: [0.6, 0.5] }
    },
    ear: {
      size: [800, 760], head: [0.546, 0.619, 0.188, 0.263], mouth: [0.54, 0.762], voice: 'radio', say: [['left', -1]], rain: true, light: [[0.8873, 0.3303, 0.18]], lights: LETTERS,
      layers: [['ear-back.webp', 'far'], ['ear-man.webp', 'breathe', 0, [-0.2222, 0.356, 1.5556, 0.6528]]],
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
    talk: asking,
    open: {
      tall: {
        size: [800, 880], focus: [0.5, 0.4], width: 1, head: [0.585, 0.185, 0.105, 0.135], mouth: [0.6, 0.262], say: [['left', 0.4]], sound: { text: 'CLICK', at: [0.2, 0.22] }, end: [0.3, 0.9], light: [[0, 0.3, 0.5]],
        layers: [['open-tall.webp', 'still']]
      },
      wide: {
        place: 'end', size: [1600, 1000], focus: [0.56, 0.08], head: [0.741, 0.13, 0.06, 0.12], mouth: [0.735, 0.18], say: [['left', 0]], sound: { text: 'CLICK', at: [0.33, 0.3] }, light: [[0.12, 0.4, 0.4]],
        layers: [['open-wide.webp', 'still']]
      }
    },
    shut: {
      rain: true,
      tall: close('shut-man.webp', [0.0868, 0.3243, 0.9463, 0.6801], {
        head: [0.54, 0.452, 0.127, 0.128], mouth: [0.56, 0.511],
        layers: [['street-tall.webp', 'far'], ['shut-man.webp', 'breathe', 0, [0.0868, 0.3243, 0.9463, 0.6801]], ['rope.webp', 'still', 0, [-0.0059, 0.8301, 1.0198, 0.1788]]]
      }),
      wide: street('shut-man.webp', [0.1198, 0.24, 0.5603, 0.902], { place: 'end', layers: [['street-wide.webp', 'far'], ['shut-man.webp', 'breathe', 0, [0.1198, 0.24, 0.5603, 0.902]], ['rope.webp', 'still', 0, [0.0527, 0.7329, 0.6953, 0.273]]], head: [0.388, 0.409, 0.075, 0.169], mouth: [0.4, 0.487] })
    },
    leaving: {
      place: 'all', focus: [0.5, 0.6], width: 1, rain: true, lights: LETTERS,
      tall: {
        size: [800, 900], light: [[0.9436, 0.3633, 0.13]], head: [0.3879, 0.633, 0.0247, 0.0298], mouth: [0.3879, 0.6508], say: [['right', -1]],
        keep: [[0.2917, 0.6819, 0.1833, 0.2812], [0.05, 0.5677, 0.2792, 0.3935]],
        layers: [['left-tall.webp', 'still'], ['left-man.webp', 'still', 0, [0.2917, 0.601, 0.1833, 0.426]], ['left-visitor.webp', 'walk', 0, [0.05, 0.5677, 0.2792, 0.4576]]]
      },
      wide: {
        size: [800, 1248], light: [[0.9546, 0.3638, 0.143]], head: [0.3421, 0.5825, 0.0283, 0.0246], mouth: [0.3421, 0.5972], say: [['right', -1]],
        keep: [[0.2319, 0.6229, 0.2099, 0.2321], [-0.0201, 0.5269, 0.3265, 0.3319]],
        layers: [['left-wide.webp', 'still'], ['left-man.webp', 'still', 0, [0.2319, 0.5561, 0.2099, 0.3517]], ['left-visitor.webp', 'walk', 0, [-0.0201, 0.5269, 0.3265, 0.3859]]]
      }
    },
    steps: {
      place: 'all', size: [800, 440], focus: [0.5, 0.62], width: 0.86, side: 'right', rain: true, sound: { text: 'TAP', at: [0.7, 0.62] },
      layers: [['steps.webp', 'still'], ['left-visitor.webp', 'walk', 0, [0.054, -0.7316, 0.5272, 1.7671]]]
    },
    lookback: {
      place: 'all', size: [800, 940], focus: [0.5, 0.5], width: 1, rain: true, corners: ['top right'], say: [['left', 0, 3.5]], far: [-0.42, 0.03, 1.65, 0.8777],
      wide: { size: [1360, 860], focus: [0.5, 0.25], say: [['right', 2, 3.5]], far: [0.1, 0.05, 0.94, 0.9291] }
    },
    crash: {
      place: 'all', size: [800, 440], focus: [0.5, 0.48], width: 0.86, side: 'right', rain: true, sound: { text: 'CRASH', at: [0.56, 0.44], how: ['large'] }, layers: [['crash.webp', 'still']]
    },
    corner: {
      place: 'all', size: [800, 940], focus: [0.5, 0.5], width: 1, rain: true, corners: ['top right'], end: [0.78, 0.92],
      figures: [['cuffs-man.webp', [-0.0234, 0.0105, 1.0467, 0.9895], ['cuffs-man-lit.webp', [0.1208, 0, 0.8792, 0.9967]]], ['dazed.webp', [0.275, 0.64, 0.3563, 0.32], ['dazed-lit.webp', [0.1005, 0.119, 0.4049, 0.7596]]]], far: [-0.45, 0.03, 1.65, 0.8777],
      wide: { size: [1360, 860], focus: [0.5, 0.5], end: [0.2, 0.86], far: [0.17, 0.02, 0.73, 0.7215] }
    },
    push: {
      place: 'all', size: [800, 900], focus: [0.5, 0], width: 1, rain: true, corners: ['bottom right'], head: [0.5, 0.21, 0.13, 0.17], sound: { text: '?', at: [0.735, 0.12], how: ['late'] }, light: [[0.89, 0.166, 0.15]], lights: LETTERS,
      layers: [['street-tall.webp', 'far', 0, [0, -0.22, 1, 1.244]], ['push-man.webp', 'breathe', 0, [0, 0.0044, 1, 0.9956]]]
    },
    thud: {
      place: 'all', size: [800, 440], focus: [0.5, 0.48], width: 0.86, side: 'right', sound: { text: 'THUD', at: [0.5, 0.48], how: ['large'] }, layers: [['thud.webp', 'still']]
    },
    fallen: {
      place: 'all', focus: [0.5, 0], width: 1, rain: true, lights: LETTERS,
      tall: {
        size: [800, 956], say: [['left', 0.2]], end: [0.5, 0.955], head: [0.3597, 0.15, 0.0361, 0.043], mouth: [0.3556, 0.1826], light: [[0.8278, 0.3814, 0.1042]], keep: [[0.1736, 0.2081, 0.3889, 0.6105], [0.5069, 0.1494, 0.3194, 0.0988]],
        layers: [['fallen-tall.webp', 'still']]
      },
      wide: {
        size: [1360, 860], say: [['left', 0.2, 5]], end: [0.2, 0.72], head: [0.473, 0.0556, 0.0212, 0.0478], mouth: [0.4706, 0.0917], light: [[0.7484, 0.3127, 0.0613]], keep: [[0.3636, 0.1202, 0.2288, 0.6783], [0.5596, 0.0549, 0.1879, 0.1098]],
        layers: [['fallen-wide.webp', 'still']]
      }
    },
    sorry: {
      rain: true,
      tall: close('moment-man.webp', [-0.1417, 0.3752, 1.3889, 0.5552], {
        size: [800, 1600], most: 1.35, word: [0.2732, 0.0901, 0.621, 0.1242], focus: [0.5, 0], head: [0.56, 0.471, 0.156, 0.097], mouth: [0.561, 0.513],
        keep: [[0.822, 0.31, 0.12, 0.09], [0.015, 0.554, 0.241, 0.212], [0.2732, 0.0901, 0.621, 0.1242]], light: [[0.8821, 0.3548, 0.17]],
        layers: [['sorry-tall.webp', 'far'], ['moment-man.webp', 'breathe', 0, [-0.1417, 0.3752, 1.3889, 0.5552]]]
      }),
      wide: street('', [], halt)
    }
  };
})();

window.FRONTS = {
  tesla: {
    captions: ['A garage, half open.', "Somebody's charging."], action: 'Look under the door.', name: 'Tesla',
    panels: { door: {
      man: 'door-man-tesla-lit.webp', feet: [0.5837, 0.842],
      tall: {
        drawing: 'front-tesla-tall.webp', lit: ['front-tesla-tall-lit.webp', [0, 0.0398, 1, 0.905]], lone: ['front-tesla-tall-lone.webp', [0.0451, 0.2282, 0.3632, 0.1723]], glow: ['front-tesla-tall-glow.webp', [0.6111, 0.6081, 0.1535, 0.2812]],
        light: [[0.9582, 0.4522, 0.1846]], sign: { box: [0.1169, 0.165, 0.6278, 0.1655] }, house: { box: [0.6884, 0.3554, 0.241, 0.0469] }
      },
      wide: {
        drawing: 'front-tesla-wide.webp', lit: ['front-tesla-wide-lit.webp', [0.2266, 0, 0.4555, 0.9163]], lone: ['front-tesla-wide-lone.webp', [0.2664, 0.0969, 0.1477, 0.2062]], glow: ['front-tesla-wide-glow.webp', [0.491, 0.5363, 0.0586, 0.3237]],
        light: [[0.625, 0.3563, 0.0719]], sign: { box: [0.2974, 0.0253, 0.2444, 0.1908] }, house: { box: [0.5199, 0.2447, 0.0938, 0.0541] }
      }
    }, corner: { figures: [['cuffs-red.webp', [-0.0234, 0.0105, 1.0467, 0.9895], ['cuffs-red-lit.webp', [0.1208, 0, 0.8792, 0.9967]]], ['dazed-red.webp', [0.275, 0.64, 0.3563, 0.32], ['dazed-red-lit.webp', [0.1005, 0.119, 0.4049, 0.7596]]]] } }
  },
  photos: {
    captions: ["A photographer's window.", 'The flash still goes off.'], action: 'Go in for a look.', name: 'Photos',
    panels: { door: {
      man: 'door-man-photos-lit.webp', feet: [0.5813, 0.835],
      tall: {
        drawing: 'front-photos-tall.webp', lit: ['front-photos-tall-lit.webp', [0, 0, 1, 0.9677]], lone: ['front-photos-tall-lone.webp', [0.3139, 0.1137, 0.3167, 0.1787]],
        light: [[0.9582, 0.4302, 0.1846]], sign: { box: [0.1509, 0.1703, 0.434, 0.1652] }, house: { box: [0.7495, 0.3129, 0.2118, 0.0413] }
      },
      wide: {
        drawing: 'front-photos-wide.webp', lit: ['front-photos-wide-lit.webp', [0.2113, 0, 0.4828, 0.9456]], lone: ['front-photos-wide-lone.webp', [0.3691, 0.0125, 0.1309, 0.1619]],
        light: [[0.625, 0.331, 0.0719]], sign: { box: [0.3107, 0.0314, 0.169, 0.1903] }, house: { box: [0.5437, 0.1958, 0.0825, 0.0476] }
      }
    } }
  },
  radarr: {
    captions: ['The film starts soon.', 'A few good seats are left.'], action: 'Head for the seats.', name: 'Radarr',
    panels: { door: {
      man: 'door-man-radarr-lit.webp', feet: [0.5813, 0.832],
      tall: {
        drawing: 'front-radarr-tall.webp', lit: ['front-radarr-tall-lit.webp', [0, 0, 1, 1]], lone: ['front-radarr-tall-lone.webp', [0.2451, 0.1404, 0.3715, 0.1944]],
        light: [[0.9454, 0.4242, 0.1798]], sign: { box: [0.1162, 0.1718, 0.525, 0.1813] }, house: { box: [0.7495, 0.3129, 0.2118, 0.0413] }
      },
      wide: {
        drawing: 'front-radarr-wide.webp', lit: ['front-radarr-wide-lit.webp', [0.2094, 0, 0.4758, 0.9812]], lone: ['front-radarr-wide-lone.webp', [0.3457, 0.0231, 0.1477, 0.1994]],
        light: [[0.62, 0.324, 0.07]], sign: { box: [0.2971, 0.0331, 0.2044, 0.209] }, house: { box: [0.5437, 0.1958, 0.0825, 0.0476] }
      }
    }, corner: { figures: [['cuffs-red.webp', [-0.0234, 0.0105, 1.0467, 0.9895], ['cuffs-red-lit.webp', [0.1208, 0, 0.8792, 0.9967]]], ['dazed-red.webp', [0.275, 0.64, 0.3563, 0.32], ['dazed-red-lit.webp', [0.1005, 0.119, 0.4049, 0.7596]]]] } }
  },
  haechi: {
    captions: ['A beast guards this door.', 'It knows every lock.'], action: 'Let it sniff your hand.', name: 'Haechi',
    panels: { door: {
      man: 'door-man-haechi-lit.webp', feet: [0.5813, 0.83],
      tall: {
        drawing: 'front-haechi-tall.webp', lit: ['front-haechi-tall-lit.webp', [0, 0, 1, 1]], lone: ['front-haechi-tall-lone.webp', [0.1361, 0.1381, 0.2618, 0.1475]],
        light: [[0.9582, 0.4242, 0.1798]], sign: { box: [0.1468, 0.1628, 0.4104, 0.1896] }, house: { box: [0.7495, 0.3129, 0.2118, 0.0413] }
      },
      wide: {
        drawing: 'front-haechi-wide.webp', lit: ['front-haechi-wide-lit.webp', [0.2102, 0, 0.4996, 1]], lone: ['front-haechi-wide-lone.webp', [0.3027, 0.0262, 0.1051, 0.1419]],
        light: [[0.625, 0.324, 0.07]], sign: { box: [0.309, 0.0228, 0.1598, 0.2185] }, house: { box: [0.5437, 0.1958, 0.0825, 0.0476] }
      }
    } }
  },
  studio: {
    captions: ['The cameras are rolling.', 'The red light is on.'], action: 'Go in anyway.', name: 'Studio',
    panels: { door: {
      man: 'door-man-studio-lit.webp', feet: [0.5813, 0.831],
      tall: {
        drawing: 'front-studio-tall.webp', lit: ['front-studio-tall-lit.webp', [0, 0.0131, 1, 0.9869]], lone: ['front-studio-tall-lone.webp', [0.1313, 0.1659, 0.2597, 0.125]],
        light: [[0.9582, 0.4242, 0.1798]], sign: { box: [0.1509, 0.1707, 0.4222, 0.1824] }, house: { box: [0.7495, 0.3129, 0.2118, 0.0413] }
      },
      wide: {
        drawing: 'front-studio-wide.webp', lit: ['front-studio-wide-lit.webp', [0.2137, 0, 0.466, 1]], lone: ['front-studio-wide-lone.webp', [0.302, 0.0387, 0.1125, 0.1313]],
        light: [[0.625, 0.324, 0.07]], sign: { box: [0.3107, 0.0318, 0.1644, 0.2102] }, house: { box: [0.5437, 0.1958, 0.0825, 0.0476] }
      }
    } }
  },
  lidarr: {
    captions: ['A record is playing.', "It's two walls away."], action: 'Follow the music.', name: 'Lidarr',
    panels: { door: {
      man: 'door-man-lidarr-lit.webp', feet: [0.5813, 0.832],
      tall: {
        drawing: 'front-lidarr-tall.webp', lit: ['front-lidarr-tall-lit.webp', [0, 0, 1, 1]], lone: ['front-lidarr-tall-lone.webp', [0.2299, 0.1025, 0.3951, 0.2185]],
        light: [[0.9582, 0.4242, 0.1798]], sign: { box: [0.1093, 0.1692, 0.4903, 0.1802] }, house: { box: [0.7495, 0.3129, 0.2118, 0.0413] }
      },
      wide: {
        drawing: 'front-lidarr-wide.webp', lit: ['front-lidarr-wide-lit.webp', [0.2098, 0, 0.4609, 1]], lone: ['front-lidarr-wide-lone.webp', [0.3391, 0.0081, 0.1598, 0.1944]],
        light: [[0.625, 0.324, 0.07]], sign: { box: [0.2944, 0.0301, 0.1909, 0.2077] }, house: { box: [0.5437, 0.1958, 0.0825, 0.0476] }
      }
    }, corner: { figures: [['cuffs-pink.webp', [-0.0234, 0.0105, 1.0467, 0.9895], ['cuffs-pink-lit.webp', [0.1208, 0, 0.8792, 0.9967]]], ['dazed-pink.webp', [0.275, 0.64, 0.3563, 0.32], ['dazed-pink-lit.webp', [0.1005, 0.119, 0.4049, 0.7596]]]] } }
  }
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

  return { seeded, room, cluster, outline, tail };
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

  const still = matchMedia('(prefers-reduced-motion: reduce)');
  let last = null;
  function flicker(node, { frames, long, from }) {
    node.animate(frames.map(([at, opacity]) => ({ offset: at / long, opacity })), { duration: long }).startTime = from;
  }
  function play(who, frames) {
    last = { who, frames, long: frames[frames.length - 1][0], from: document.timeline.currentTime };
    for (const node of document.querySelectorAll('.' + who)) flicker(node, last);
    return last.long;
  }
  function join(node) {
    if (last && last.who === 'power' && document.timeline.currentTime < last.from + last.long) flicker(node, last);
    return node;
  }

  let typed = -1e9, timer = 0;
  const unlit = document.documentElement.classList;
  document.addEventListener('input', () => { typed = performance.now(); });
  function start(quiet) {
    clearTimeout(timer);
    unlit.remove('unlit');
    const go = event => {
      timer = setTimeout(() => {
        if (performance.now() - typed < 3000) return go(Object.assign(event, { wait: 3000 }));
        const long = still.matches || document.hidden ? 0 : play(event.who, event.frames);
        timer = setTimeout(() => go(next(Math.random, quiet())), long);
      }, event.wait);
    };
    const long = still.matches ? 0 : play('power', START);
    timer = setTimeout(() => go(next(Math.random, quiet())), long);
  }

  return { start, next, join, START, dark: () => unlit.add('unlit') };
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

const SAY = window.SCRIPT, PANELS = window.PANELS, SHADES = window.SHADES, call = DEMO.call, OWN = '';
let FRONT = DEMO.front();
const strip = document.getElementById('strip'), around = document.getElementById('around');
const still = matchMedia('(prefers-reduced-motion: reduce)');
const touch = matchMedia('(pointer: coarse)');
const beats = [];
let strolling = false; // › Whether the visitor has left, and scrolls through the last page.
let run = 0;         // › Goes up whenever a new scene starts, so an older one knows to stop.
let hurry = null;    // › Ends the current pause early once there is news.
let heard = 0;       // › The last of the owner's lines that he has passed on.
let draft = '';      // › What the visitor was typing when he said something else.
let typing = false;   // › Whether they were, so that the next field takes over the cursor.
let doubted = '';    // › The name he has asked for a second time.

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
const UPRIGHT = [0.2519, -0.16485, 0.38934, 1.15245], MAN = 'door-man.webp';
const LEVEL = 0.387, BELOW = 0.925, SHAPE = 356 / 965;
function standing([x, y], frame) {
  const height = (y - LEVEL) / BELOW, width = height * SHAPE / 1.6, box = [x - width / 2, y - height, width, height], [left, top, across, down] = UPRIGHT;
  return frame === 'wide' ? box : [(box[0] - left) / across, (box[1] - top) / down, width / across, height / down];
}

function framed(name, frame = wide ? 'wide' : 'tall') {
  const usual = PANELS[name], own = FRONT.panels[name] || {}, panel = Object.assign({}, usual, usual[frame], own, own[frame]);
  if (name === 'door') {
    panel.stands = standing(panel.feet, frame);
    panel.layers = [[panel.drawing, 'still'], [MAN, 'still', 0, panel.stands]];
    panel.lights = { [panel.drawing]: { lit: panel.lit, lone: panel.lone, glow: panel.glow }, [MAN]: { lit: [panel.man, [0, 0, 1, 1]] } };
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
  const [x, y, w, h] = at(door.stands), his = ([left, top, across, down]) => [x + left * w, y + top * h, across * w, down * h], head = [x + w * 0.529, y + h * 0.08, w * 0.142, h * 0.08], people = panel.figures || [];
  const signs = [sign, house].filter(Boolean).map(({ box }) => at(box));
  const lamps = door.light.map(([x, y, radius]) => at([x - radius / 5, y - radius / 5 * wider, radius / 2.5, radius / 2.5 * wider]));
  return Object.assign(panel, {
    drawing: door.drawing, lights: Object.assign({}, door.lights, ...people.map(([file, , lit]) => ({ [file]: { lit } }))),
    layers: [[door.drawing, 'distant', 0, panel.far], ...(people.length ? people.map(([file, box], other) => [file, 'still', 0, (other ? at : his)(box)]) : [[MAN, 'still', 0, [x, y, w, h]]])],
    light: door.light.map(([x, y, radius]) => [...at([x, y, 0, 0]).slice(0, 2), radius * across]),
    sign: { box: signs[0] }, house: house && { box: signs[1] }, head, mouth: [head[0], head[1] + h * 0.065], keep: [[x, y + h * 0.17, w, h * 0.83], ...signs, ...lamps]
  });
}

const shaded = file => SHADES[file.split('-')[0]] || [];
const images = {};
const LOOKS = ['up', 'half', 'shut'];
const bring = (name, lit) => {
  const { layers, eyes = {}, lights = {} } = framed(name);
  const files = layers.flatMap(([file]) => lit ? Object.values(lights[file] || {}).map(part => part && part[0]) : [file, shaded(file)[0], ...LOOKS.map(look => (eyes[file] || {})[look])]);
  return files.filter(Boolean).map(file => {
    if (!images[file]) (images[file] = new Image()).src = OWN + 'art/' + file;
    return images[file];
  });
};
const drawings = (name, lit) => Promise.all(bring(name, lit).map(image =>
  image.complete || new Promise(done => ['load', 'error'].forEach(end => image.addEventListener(end, done)))));
async function load() {
  await Promise.all([drawings('door').then(() => drawings('door', true)), drawings('ask')]);
  await drawings('ask', true);
  if (beats.length > 1) loadRest();
}
const loadRest = () => { for (const lit of [false, true]) Object.keys(PANELS).forEach(name => bring(name, lit)); };

const loaded = name => Promise.race([new Promise(done => setTimeout(done, 3000)), drawings(name)]);

function show(name) {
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
  fit(beat);
  follow();
  if (beat.panel.eyes) blinking(beat);
  return beat;
}

function dress(beat) {
  const panel = beat.panel = framed(beat.name), { node, frame } = beat;
  node.style.setProperty('--width', panel.width * 100 + '%');
  node.classList.toggle('inset', !!panel.side);
  for (const side of ['left', 'right']) node.classList.toggle(side, panel.side === side);
  frame.textContent = '';
  for (const [file, move, delay, part] of panel.layers) {
    const layer = make('div', 'layer ' + move);
    if (delay) layer.style.animationDelay = delay + 's';
    if (part) place(layer, part);
    const [under, box] = shaded(file);
    if (under) {
      const shade = make('img', 'shade');
      shade.alt = '';
      shade.src = OWN + 'art/' + under;
      place(shade, box);
      layer.append(shade);
    }
    const image = make('img');
    image.alt = '';
    image.src = OWN + 'art/' + file;
    layer.append(image);
    if (panel.lights && panel.lights[file]) layer.append(...lights(beat.name, panel, file));
    const eyes = panel.eyes && panel.eyes[file];
    if (eyes) {
      const looks = make('div', 'eyes');
      place(looks, eyes.box);
      for (const look of LOOKS.filter(one => eyes[one])) {
        const image = make('img', look);
        image.alt = '';
        image.src = OWN + 'art/' + eyes[look];
        looks.append(image);
      }
      layer.append(looks);
    }
    frame.append(layer);
  }
  for (const [x, y, radius] of panel.light || []) {
    const light = make('div', 'light'), across = radius * 2, [width, height] = panel.size;
    place(light, [x, y, across, across * width / height]);
    frame.append(light);
  }
  const rain = beat.view.querySelector('.rain');
  if (rain) rain.remove();
  if (panel.rain) beat.view.append(make('div', 'rain'));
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

function lights(name, panel, file) {
  const power = make('div', 'power'), all = [FLICKER.join(power)], { lit, lone, glow } = panel.lights[file];
  for (const [part, kind] of [[lit, ''], [lone, 'tired'], [glow, 'breath']]) {
    if (!part) continue;
    const image = make('img', kind);
    image.alt = '';
    const show = () => { image.src = OWN + 'art/' + part[0]; };
    if (images[part[0]] && images[part[0]].complete) show();
    else drawings(name).then(show);
    place(image, part[1]);
    if (part === glow) all.push(image);
    else power.append(image);
  }
  if (panel.sign && file === panel.drawing) {
    power.setAttribute('role', 'img');
    power.setAttribute('aria-label', FRONT.name);
  }
  return all;
}

const place = (node, box) => { [node.style.left, node.style.top, node.style.width, node.style.height] = box.map(part => part * 100 + '%'); };

async function blinking(beat) {
  const mine = run, rest = ms => new Promise(done => setTimeout(done, ms)), some = (from, to) => rest(from + Math.random() * (to - from));
  const here = () => mine === run && beat.node.classList.contains('now');
  const look = (kind, on) => beat.frame.querySelectorAll('.eyes .' + kind).forEach(eyes => eyes.classList.toggle('on', on));
  const blink = async () => {
    for (const [kind, ms] of [['half', 45], ['shut', 95], ['half', 55]]) {
      look(kind, true);
      await rest(ms);
      look(kind, false);
    }
  };
  for (let first = true; here(); first = false) {
    await (first ? rest(1500) : some(2600, 7500));
    if (still.matches || document.hidden) continue;
    if (!beat.frame.querySelector('.eyes .up')) { await blink(); continue; }
    look('up', true);
    await some(650, 900);
    await blink();
    await some(700, 1300);
    look('up', false);
    await some(1500, 3500);
  }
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
  const sign = panel.corners && panel.sign ? (beside ? 12 : EDGE + 2.25 * parseFloat(getComputedStyle(document.documentElement).fontSize)) - panel.sign.box[1] * down * scale : -Infinity;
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
  const [side, height, aside = 0] = limits.gone ? ['right', 0] : panel.say[beat.turn % panel.say.length];
  let sign = side === 'left' ? -1 : 1;
  beat.lines.style.fontSize = '';
  const full = parseFloat(getComputedStyle(beat.lines).fontSize);
  let best = null, size = full;
  for (let tries = 0; tries < 2 && !best; tries++) {
    if (tries) sign = -sign;
    for (const small of [1, 0.92, 0.85, 0.78, 0.7]) {
      size = Math.max(full * small, 18);
      beat.lines.style.fontSize = size + 'px';
      const bodies = bubbles.map(one => BALLOONS.room(one.words.offsetWidth, size, kind)), gap = size * 0.35;
      const start = head.y + (height - 0.15) * head.h, way = height > 0.3 ? 1 : -1;
      const lean = sign * size * (kind === 'radio' ? 1.3 : -1.3);
      (bubbles.length > 1 ? [lean, -lean, 0] : [0]).forEach((step, other) => {
        const block = BALLOONS.cluster(bodies, step);
        for (let move = 0; move < 400; move += 4) {
          const cost = move + (1 - small) * full * 11 + other * size * 1.4;
          if (best && best.cost <= cost) break;
          const y = clamp(start - block.h / 2, limits.top, limits.bottom - block.h) + way * move;
          if (y < limits.top || y + block.h > limits.bottom) break;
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
  const cheek = head.x + towards * head.w;
  let tip = [mouth.x + towards * head.w * 0.56, mouth.y];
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

const EDGE = 16;    // › Nothing comes closer to the edge of the screen.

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
    if (block.classList.contains('card')) spell(block);
    const tall = block.offsetHeight, over = column(free - tall);
    slant(block, over - left, right - left);
    block.style.left = left + 'px';
    block.style.top = free - tall + 'px';
    block.style.setProperty('--in', column(top) - left + 'px');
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
    speak(main, { left: y => Math.max(m + u, start(y) + u), right: y => Math.min(limit(y) - u, end - 2 * u), top: top + u * 1.5, bottom: low - u, taken: [] });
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
  while (node.words.offsetWidth > most(beat) && short.length > 3) {
    short = short.slice(0, -1);
    letter(node.words, line, Object.assign({}, values, { name: short.join('').replace(/[\s-]+$/, '') + '…' }));
  }
  fit(beat);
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
  for (const fact of card.querySelectorAll('dd')) {
    fact.classList.remove('long');
    fact.style.fontSize = '';
    const full = parseFloat(getComputedStyle(fact).fontSize), room = () => fact.clientWidth / fact.scrollWidth;
    if (!fact.clientWidth || room() >= 1) continue;
    fact.classList.toggle('long', room() < 0.85);
    for (let size = full; room() < 1 && size > 8; size -= 0.25) fact.style.fontSize = size + 'px';
  }
}

function surround(panel) {
  const file = OWN + 'art/' + (panel.around || panel.layers[0][0]), shown = around.lastChild;
  if (wide || innerWidth < 760 || (shown && shown.getAttribute('src') === file)) return;
  const image = make('img');
  image.alt = '';
  image.src = file;
  around.append(image);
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
    for (const beat of beats.slice(-3)) {
      const box = beat.box.getBoundingClientRect(), off = clamp((box.top + box.height / 2) / innerHeight - 0.5, -1, 1);
      for (const layer of beat.frame.querySelectorAll('.far')) layer.style.translate = '0 ' + (off * -4).toFixed(2) + '%';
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
    load();
    strip.style.cssText = '';
    for (const beat of beats) {
      for (const node of [beat.box, beat.view, beat.box.firstChild, ...beat.side.children]) node.style.cssText = '';
      beat.node.classList.remove('past', 'small', 'echo');
      dress(beat);
      corners(beat);
    }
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
load();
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

function details() {
  const now = new Date(), two = n => ('0' + n).slice(-2);
  let timezone = '';
  try { timezone = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (_) { }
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
  strolling = false;
  beats.length = 0;
  strip.textContent = '';
  heard = 0;
}

async function begin(first) {
  clear();
  const mine = run;
  FLICKER.dark();
  const beat = show('door');
  drawings('door').then(() => drawings('door', true)).then(() => { if (beats.includes(beat)) FLICKER.start(() => (wide && beats.length > 1) || (document.activeElement && document.activeElement.tagName === 'INPUT')); });
  const [now] = await Promise.all([call('status'), loaded('door')]);
  if (mine !== run) return;
  if (now.state !== 'checking' && now.state !== 'let-in') return outside(beat);
  await Promise.all([pause(still.matches ? 0 : 1800), loaded('wait')]);
  if (mine !== run) return;
  if (now.state === 'checking') wait(now);
  else settle(now, false);
}

function outside(beat) {
  const mine = run;
  captions(beat, FRONT.captions);
  offer(beat, choice(FRONT.action, async () => {
    deed(beat, FRONT.action);
    const [now] = await Promise.all([call('status'), loaded('ask')]);
    if (mine !== run) return;
    if (now.state === 'start') ask(now);
    else if (now.state === 'checking') wait(now);
    else settle(now, false);
  }), anotherDoor());
}

const anotherDoor = () => choice(SAY.choices.next, () => { DEMO.next(); turnTo(); }, true);

function turnTo() {
  FRONT = DEMO.front();
  load();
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
  const beat = show('ask');
  loadRest();
  SAY.ask.forEach(line => say(beat, line));
  beat.side.append(card(now.you));
  question(beat);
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
    for (const [name, lines] of [['moment', odd ? SAY.writtenDown : SAY.moment], ['list', SAY.checking]]) {
      const beat = show(name);
      lines.forEach(line => say(beat, line));
      await pause(1500);
    }
    now = await asking;
  }
  if (mine !== run) return;
  if (now.state === 'bad-name') return question(again(SAY.badName));
  if (now.state === 'odd-name') return doubt();
  if (now.state !== 'checking') return settle(now, false);
  const watching = watch(now, done => { news = done; if (hurry) hurry(); });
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
  const remark = index => {
    if (!telling()) return;
    mutter(lines[index % lines.length]);
    setTimeout(() => { if (telling()) checking(true); }, 5000);
    setTimeout(remark, 20000, index + 1);
  };
  if (first) setTimeout(() => { if (telling()) checking(true); }, 4000);
  else checking();
  setTimeout(remark, 15000, 0);
}

function settle(now, live) {
  if (now.state === 'let-in') return enter();
  if (now.state === 'turned-away') return refuse();
  if (['start', 'checking'].includes(now.state)) return begin('');
  sorry(now);
}

function refuse() {
  run += 1;
  const beat = show('shut');
  SAY.turnedAway.forEach(line => say(beat, line));
  offer(beat, choice(SAY.choices.goAway, () => { said(beat, SAY.choices.goAway); stroll('refused', SAY.wise); }),
    choice(SAY.choices.push, () => { deed(beat, SAY.choices.push); call('push', {}); stroll('pushed'); }, true));
}

const left = lines => stroll('left', lines);

function stroll(ending, lines = []) {
  run += 1;
  const tale = SAY.endings[ending], from = beats.length;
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
      const now = performance.now(), start = wide || still.matches ? now : Math.max(now, free);
      free = start + (tale[all.findIndex(beat => beat.box === target)].pause || 0) * 1000;
      setTimeout(() => target.parentNode.classList.add('seen'), start - now);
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
