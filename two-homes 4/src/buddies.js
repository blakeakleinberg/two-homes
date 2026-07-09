// The three companions. Same jobs, different voices — one shared skeleton.
// Add art at public/buddies/<id>.png (shelly.png, puffy.png, pip.png).
// The app runs without art too (it falls back to the emoji).

export const BUDDIES = [
  {
    id: 'shelly',
    name: 'Shelly',
    emoji: '🐢',
    color: '#7FB069',
    tag: 'She carries her home wherever she goes.',
    lines: {
      meet: "Hi, I'm Shelly! I'm so happy it's you. What should I call you?",
      allset: (n) =>
        `All set${n ? `, ${n}` : ''}! When it's almost time to switch homes, come find me. ` +
        `I'll help you pack — and I'm always here if you want to talk about how you feel.`,
      home: (n) => `Hi again${n ? `, ${n}` : ''}. Take your time — I'm right here.`,
      handoff: (n) => `Hi${n ? `, ${n}` : ''}! Shelly told me you might visit — I'm here now.`,
    },
  },
  {
    id: 'puffy',
    name: 'Puffy',
    emoji: '☁️',
    color: '#9B8FD1',
    tag: 'Puffy floats over both your homes.',
    lines: {
      meet: "Hi there! I'm Puffy. Same sky over both your homes — and now I'm your cloud. What should I call you?",
      allset: (n) =>
        `You're all set${n ? `, ${n}` : ''}! Come float back anytime — to pack, to check your weather, or just to say hi.`,
      home: (n) => `Hi${n ? `, ${n}` : ''}! Same sky today. Glad you're here.`,
      handoff: (n) => `Hi${n ? `, ${n}` : ''}! I'm Puffy — I'll float along with you now.`,
    },
  },
  {
    id: 'pip',
    name: 'Pip',
    emoji: '🐦',
    color: '#E0A458',
    tag: 'Pip has two cozy nests.',
    lines: {
      meet: "Hey! I'm Pip. Two nests, one you, one me — we're a team now. What should I call you?",
      allset: (n) =>
        `Ready to fly${n ? `, ${n}` : ''}! Whenever it's switch day, I've got you — packing, feelings, all of it.`,
      home: (n) => `Hey, you're back${n ? `, ${n}` : ''}! Two nests, one you. Let's go!`,
      handoff: (n) => `Hey${n ? `, ${n}` : ''}! I'm Pip — two nests, one you. Let's fly!`,
    },
  },
];

export const getBuddy = (id) => BUDDIES.find((b) => b.id === id) || BUDDIES[0];
