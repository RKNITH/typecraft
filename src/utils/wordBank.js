export const COMMON_WORDS = [
  'the', 'be', 'to', 'of', 'and', 'a', 'in', 'that', 'have', 'it',
  'for', 'not', 'on', 'with', 'he', 'as', 'you', 'do', 'at', 'this',
  'but', 'his', 'by', 'from', 'they', 'we', 'say', 'her', 'she', 'or',
  'an', 'will', 'my', 'one', 'all', 'would', 'there', 'their', 'what',
  'so', 'up', 'out', 'if', 'about', 'who', 'get', 'which', 'go', 'me',
  'when', 'make', 'can', 'like', 'time', 'no', 'just', 'him', 'know',
  'take', 'people', 'into', 'year', 'your', 'good', 'some', 'could',
  'them', 'see', 'other', 'than', 'then', 'now', 'look', 'only', 'come',
  'its', 'over', 'think', 'also', 'back', 'after', 'use', 'two', 'how',
  'our', 'work', 'first', 'well', 'way', 'even', 'new', 'want', 'because',
  'any', 'these', 'give', 'day', 'most', 'us', 'great', 'between', 'need',
  'large', 'often', 'hand', 'high', 'place', 'hold', 'turn', 'help', 'where',
  'through', 'much', 'before', 'line', 'right', 'too', 'mean', 'old', 'any',
  'same', 'tell', 'boy', 'follow', 'came', 'want', 'show', 'also', 'around',
  'form', 'three', 'small', 'set', 'put', 'end', 'does', 'another', 'well',
  'large', 'need', 'big', 'play', 'spell', 'air', 'away', 'animal', 'house',
  'point', 'page', 'letter', 'mother', 'answer', 'found', 'study', 'still',
  'learn', 'plant', 'cover', 'food', 'sun', 'four', 'between', 'state',
  'keep', 'eye', 'never', 'last', 'door', 'head', 'grow', 'face', 'watch',
  'far', 'land', 'side', 'without', 'once', 'white', 'book', 'always',
  'those', 'both', 'paper', 'together', 'example', 'hear', 'until', 'river',
  'light', 'thought', 'city', 'tree', 'cross', 'farm', 'hard', 'start',
  'might', 'story', 'song', 'mountain', 'cut', 'young', 'talk', 'soon',
  'list', 'song', 'leave', 'family', 'body', 'music', 'color', 'stand',
  'sun', 'question', 'black', 'short', 'numeral', 'class', 'wind', 'rock',
  'space', 'ground', 'fire', 'south', 'piece', 'told', 'knew', 'pass',
  'since', 'top', 'whole', 'king', 'street', 'inch', 'multiply', 'nothing',
  'course', 'stay', 'wheel', 'full', 'force', 'blue', 'object', 'decide',
  'surface', 'deep', 'moon', 'island', 'foot', 'system', 'busy', 'test',
  'record', 'boat', 'common', 'gold', 'possible', 'plane', 'instead', 'dry',
  'wonder', 'laugh', 'thousand', 'ago', 'ran', 'check', 'game', 'shape',
  'equate', 'hot', 'miss', 'brought', 'heat', 'snow', 'tire', 'bring',
  'yes', 'distant', 'fill', 'east', 'paint', 'language', 'among',
]

export const QUOTES = [
  {
    text: "The only way to do great work is to love what you do. If you haven't found it yet, keep looking. Don't settle.",
    author: 'Steve Jobs',
    length: 'short',
  },
  {
    text: "In the middle of every difficulty lies opportunity. The measure of intelligence is the ability to change.",
    author: 'Albert Einstein',
    length: 'short',
  },
  {
    text: "It does not matter how slowly you go as long as you do not stop. Our greatest glory is not in never falling but in rising every time we fall.",
    author: 'Confucius',
    length: 'medium',
  },
  {
    text: "The future belongs to those who believe in the beauty of their dreams. Do not go where the path may lead; go instead where there is no path and leave a trail.",
    author: 'Eleanor Roosevelt',
    length: 'medium',
  },
  {
    text: "Success is not final, failure is not fatal: it is the courage to continue that counts. Never give in except to convictions of honor and good sense.",
    author: 'Winston Churchill',
    length: 'medium',
  },
  {
    text: "Programming is the art of telling another human being what one wants the computer to do. Any sufficiently advanced technology is indistinguishable from magic.",
    author: 'Donald Knuth',
    length: 'medium',
  },
  {
    text: "The greatest danger for most of us is not that our aim is too high and we miss it, but that it is too low and we reach it. Whatever the mind can conceive and believe, it can achieve.",
    author: 'Michelangelo',
    length: 'long',
  },
  {
    text: "I have not failed. I've just found ten thousand ways that won't work. Genius is one percent inspiration and ninety-nine percent perspiration. The value of an idea lies in the using of it.",
    author: 'Thomas Edison',
    length: 'long',
  },
]

export const CODE_SNIPPETS = [
  {
    language: 'JavaScript',
    code: `function fibonacci(n) {
  if (n <= 1) return n;
  return fibonacci(n - 1) + fibonacci(n - 2);
}`,
  },
  {
    language: 'Python',
    code: `def binary_search(arr, target):
  left, right = 0, len(arr) - 1
  while left <= right:
    mid = (left + right) // 2
    if arr[mid] == target:
      return mid
    elif arr[mid] < target:
      left = mid + 1
    else:
      right = mid - 1
  return -1`,
  },
  {
    language: 'JavaScript',
    code: `const debounce = (fn, delay) => {
  let timeout;
  return (...args) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => fn(...args), delay);
  };
};`,
  },
  {
    language: 'Python',
    code: `class Node:
  def __init__(self, val):
    self.val = val
    self.next = None

class LinkedList:
  def __init__(self):
    self.head = None

  def append(self, val):
    node = Node(val)
    if not self.head:
      self.head = node
      return
    curr = self.head
    while curr.next:
      curr = curr.next
    curr.next = node`,
  },
  {
    language: 'JavaScript',
    code: `async function fetchData(url) {
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error('Network response was not ok');
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Fetch error:', error);
    throw error;
  }
}`,
  },
]

export const NUMBERS_WORDS = Array.from({ length: 200 }, () =>
  String(Math.floor(Math.random() * 1000))
)

export function generateWords(count = 60, options = {}) {
  const { punctuation = false, numbers = false } = options
  const pool = [...COMMON_WORDS]

  const words = []
  for (let i = 0; i < count; i++) {
    let word = pool[Math.floor(Math.random() * pool.length)]

    if (numbers && Math.random() < 0.15) {
      word = String(Math.floor(Math.random() * 100))
    }

    if (punctuation && Math.random() < 0.1) {
      const puncts = [',', '.', '!', '?', ';', ':']
      word += puncts[Math.floor(Math.random() * puncts.length)]
    }

    words.push(word)
  }

  return words
}

export function getRandomQuote(length = 'medium') {
  const filtered = QUOTES.filter(q => q.length === length)
  const pool = filtered.length ? filtered : QUOTES
  const quote = pool[Math.floor(Math.random() * pool.length)]
  return quote.text.split(' ')
}

export function getCodeSnippet() {
  const snippet = CODE_SNIPPETS[Math.floor(Math.random() * CODE_SNIPPETS.length)]
  return snippet.code.split('\n').flatMap(line => {
    const words = line.split(' ').filter(Boolean)
    return words.length ? [...words.slice(0, -1).map(w => w + ' '), words[words.length - 1] + '\n'] : ['\n']
  }).join(' ').split(' ').filter(Boolean)
}
