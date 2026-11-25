// Gender-aware Arabic text helper.
// gender: 'boy' (masculine) | 'girl' (feminine)
// Returns the masculine form by default when gender is unknown.
export const g = (gender, masculine, feminine) => (gender === 'girl' ? feminine : masculine);