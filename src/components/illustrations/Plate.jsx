// Platos ilustrados del prototipo original (3 variantes).
const variants = [
  <>
    <path d="M76 112L96 55 179 82 158 130Z M96 55L158 130 M92 97Q121 60 163 89M111 111Q135 79 175 100" />
    <path d="M64 69L42 44M186 120L213 141" />
  </>,
  <>
    <path d="M79 110Q50 70 98 54Q138 38 146 84Q153 128 111 130Q88 129 79 110Z M149 101Q149 59 182 66Q216 76 192 115Q171 142 149 101Z" />
    <path d="M90 73Q102 86 110 67M112 103L129 85M167 83L181 99" />
  </>,
  <path d="M76 47Q102 30 134 47L184 91Q203 119 171 136L84 137Q55 132 55 112Z M78 57L170 125 M62 113L119 72 M100 135L156 92" />,
];

export default function Plate({ variant = 0 }) {
  return (
    <svg viewBox="0 0 260 180" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <ellipse cx="130" cy="90" rx="102" ry="70" />
      <ellipse cx="130" cy="90" rx="87" ry="55" />
      {variants[variant % variants.length]}
    </svg>
  );
}
