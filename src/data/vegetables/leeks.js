export default {
  id: 'leeks',
  name: 'Leeks',

  images: {
    healthy: '/images/leeks-healthy.jpg',
    spoiled: '/images/leeks-slimy.jpg',
  },

  triage: {
    question: 'Do the leeks smell rotten or feel slimy inside the layers?',
    hint: 'Dirt between layers is normal. Slimy rot is not.',
  },

  paths: {
    useToday: {
      id: 'useToday',
      title: 'Cook and Use Today',
      outcome: 'A simple dish you can eat now—nothing goes to waste.',
      storage: 'plate',
      minTime: 15,
      requires: {
        stove: true,
        pot: false,
        knife: true,
        fridge: false,
        freezer: false,
      },
      steps: [
        'Cut off the dark green tops and roots',
        'Slice leeks into rings',
        'Rinse thoroughly to remove dirt',
        'Heat a pan with butter or oil over medium heat',
        'Add leeks and cook 10-15 minutes until soft and slightly golden',
        'Season with salt and pepper',
        'Serve as a side dish or add to eggs, pasta, or rice',
      ],
      notes: 'Cooked leeks are mild and slightly sweet. They go with almost anything.',
      usageIdeas: [
        { name: 'On toast', desc: 'Pile on buttered toast with a fried egg' },
        { name: 'Mixed into pasta', desc: 'Toss with noodles, olive oil, and parmesan' },
        { name: 'Over rice', desc: 'Simple and filling with a bit of soy sauce' },
      ],
    },

    fridge: {
      id: 'fridge',
      title: 'Quick Store (Buy Time)',
      outcome: '1-2 weeks of fresh storage in your fridge.',
      storage: 'fridge',
      minTime: 15,
      requires: {
        stove: false,
        pot: false,
        knife: true,
        fridge: true,
        freezer: false,
      },
      steps: [
        'Cut off the dark green tops (save for stock or discard)',
        'Trim the roots',
        'Rinse off visible dirt quickly',
        'Store whole leeks loose in fridge drawer',
      ],
      notes: 'This buys you time. Come back when you have more time to freeze them.',
      usageIdeas: [
        { name: 'Potato leek soup', desc: 'Classic comfort food, creamy and simple' },
        { name: 'Sautéed leeks', desc: 'Butter, salt, low heat until soft and sweet' },
        { name: 'Leek and egg scramble', desc: 'Soften leeks first, then add eggs' },
      ],
    },

    freezeRaw: {
      id: 'freezeRaw',
      title: 'Chop and Freeze',
      outcome: 'Frozen leeks ready for soups, stews, or sautés.',
      storage: 'freezer',
      minTime: 30,
      requires: {
        stove: false,
        pot: false,
        knife: true,
        fridge: false,
        freezer: true,
      },
      steps: [
        'Slice leeks into rings',
        'Rinse thoroughly to remove dirt between layers',
        'Drain well (shake off excess water)',
        'Place in freezer bags or reused containers',
        'Freeze',
      ],
      notes: 'Soft texture after freezing is normal and safe. Use directly from frozen in cooking.',
      usageIdeas: [
        { name: 'Soups and stews', desc: 'Add frozen directly to the pot' },
        { name: 'Pasta sauce base', desc: 'Sauté from frozen with garlic and olive oil' },
        { name: 'Quiche or frittata', desc: 'Thaw slightly, squeeze out water, then add' },
      ],
    },

    blanchFreeze: {
      id: 'blanchFreeze',
      title: 'Blanch and Freeze',
      outcome: 'Better texture when cooked later. Worth the extra time.',
      storage: 'freezer',
      minTime: 60,
      requires: {
        stove: true,
        pot: true,
        knife: true,
        fridge: false,
        freezer: true,
      },
      steps: [
        'Slice leeks into rings',
        'Rinse thoroughly to remove dirt',
        'Boil water in your pot',
        'Drop leeks in boiling water for 2-3 minutes',
        'Drain and let cool',
        'Place in freezer bags or containers',
        'Freeze',
      ],
      notes: 'Blanching stops enzyme activity that causes quality loss over time.',
      usageIdeas: [
        { name: 'Soups and stews', desc: 'Add frozen directly to the pot' },
        { name: 'Creamed leeks', desc: 'Simmer in cream with a bit of nutmeg' },
        { name: 'Savory tarts', desc: 'Thaw, drain, mix with cheese and eggs' },
      ],
    },
  },

  warnings: [
    "Don't water-bath can leeks (not safe)",
    "Don't store wet leeks sealed in fridge",
    "Don't ignore slime or strong odor",
  ],
}
