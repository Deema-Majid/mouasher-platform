export const THEMES = {
  boy: {
    key: 'boy',
    label: 'فضاء وأبطال',
    palette: { primary: '#5B6CF0', accent: '#FFD36E', bg: '#E8F0FF', soft: '#9CC9FF' },
    icons: { jigsaw: '🚀', shape: '🦸', memory: '⭐', color: '🚗' },
    jigsawPieces: ['🚀', '🛸', '🪐', '⭐', '👽', '🌌'],
    memoryButtons: ['🚀', '🪐', '⭐', '👽', '🛸', '🌌', '☄️', '🌙', '🛰️'],
    colors: [
      { name: 'أزرق', hex: '#5B6CF0', emoji: '🚗' },
      { name: 'أحمر', hex: '#FF6B6B', emoji: '🚒' },
      { name: 'أصفر', hex: '#FFD36E', emoji: '🚁' },
      { name: 'أخضر', hex: '#5CCB8A', emoji: '🚜' },
    ],
    praise: ['بطل!', 'رائع!', 'انطلق!', 'نجم فضاء!'],
    mascots: [
      { emoji: '🚀', name: 'صاروخ' },
      { emoji: '🤖', name: 'روبو' },
      { emoji: '👾', name: 'زيك' },
      { emoji: '🐵', name: 'تيتو' },
    ],
  },
  girl: {
    key: 'girl',
    label: 'أميرات وحيوانات',
    palette: { primary: '#FF9A8B', accent: '#C3B5FF', bg: '#FFF0F5', soft: '#FFD36E' },
    icons: { jigsaw: '🦄', shape: '👑', memory: '🌸', color: '🦋' },
    jigsawPieces: ['🦄', '👑', '🌸', '🦋', '🐰', '🌈'],
    memoryButtons: ['🌸', '🦋', '👑', '🐰', '🦄', '🌈', '🌺', '🦊', '🐧'],
    colors: [
      { name: 'وردي', hex: '#FF9A8B', emoji: '🌸' },
      { name: 'بنفسجي', hex: '#C3B5FF', emoji: '🦋' },
      { name: 'أصفر', hex: '#FFD36E', emoji: '⭐' },
      { name: 'أخضر', hex: '#8FD9C0', emoji: '🌿' },
    ],
    praise: ['جميلة!', 'رائعة!', 'أنتِ أميرة!', 'ممتازة!'],
    mascots: [
      { emoji: '🦄', name: 'نونة' },
      { emoji: '🐰', name: 'هدهد' },
      { emoji: '🧚', name: 'وردة' },
      { emoji: '🐱', name: 'ميمي' },
    ],
  },
};

export const getTheme = (gender) => THEMES[gender] || THEMES.boy;