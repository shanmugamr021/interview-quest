// Shan's own study books, shown as PDFs in the Books section. The files live in public/books/.

export interface Book {
  id: string
  title: string
  file: string // file name in public/books
  icon: string
  group: 'interview' | 'scaler'
  blurb: string
  track: string // track id of the cards or programs made from this book
}

export const BOOK_GROUPS: Record<Book['group'], string> = {
  interview: 'Interview books',
  scaler: 'Scaler course books',
}

export const BOOKS: Book[] = [
  { id: 'dotnet', title: '.NET Book', file: 'dotnet.pdf', icon: '⚙️', group: 'interview', track: 'dotnet', blurb: '457 interview topics in plain words, with diagrams, code and a cheat sheet.' },
  { id: 'angular', title: 'Angular Book', file: 'angular.pdf', icon: '🅰️', group: 'interview', track: 'angular', blurb: '256 interview topics in plain words, with diagrams, code and a cheat sheet.' },
  { id: 'react', title: 'React Book', file: 'react.pdf', icon: '⚛️', group: 'interview', track: 'react', blurb: '318 interview topics in plain words, with diagrams, code and a cheat sheet.' },
  { id: 'azure', title: 'Azure Book', file: 'azure.pdf', icon: '☁️', group: 'interview', track: 'azure', blurb: '249 interview topics in plain words, with diagrams, code and a cheat sheet.' },
  { id: 'python-short', title: 'Python Book (Short)', file: 'python-short.pdf', icon: '🐍', group: 'scaler', track: 'pyscaler', blurb: 'Scaler problems day by day: question, sample and Python program.' },
  { id: 'python-detailed', title: 'Python Book (Detailed)', file: 'python-detailed.pdf', icon: '🐍', group: 'scaler', track: 'pyscaler', blurb: 'The same problems with pictures, dry runs and other ways they can be asked.' },
  { id: 'sql', title: 'SQL Book', file: 'sql.pdf', icon: '🗄️', group: 'scaler', track: 'sqlscaler', blurb: 'Scaler SQL and schema design problems with sample tables, queries and output.' },
  { id: 'dsa', title: 'DSA Book', file: 'dsa.pdf', icon: '🧩', group: 'scaler', track: 'dsa', blurb: 'Scaler DSA problems with pictures, dry runs and Python programs.' },
]

export const bookUrl = (b: Book) => `${import.meta.env.BASE_URL}books/${b.file}`
