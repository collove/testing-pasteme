import { Snippet } from '../types/types';

export const snippets: Snippet[] = [
  {
    title: 'Hello World in JavaScript',
    body: "console.log('Hello, world!');",
    language: 'js',
    expiriesIn: 7,
    theme: 'github',
    assertion:
      'a JavaScript code snippet in light theme, available for one week.'
  },
  {
    title: 'Simple Python Function',
    body: `def greet(name):
    return f"Hello, {name}!"`,
    language: 'python',
    expiriesIn: 30,
    theme: 'atom-one-dark',
    assertion:
      'a Python greeting function in Atom One Dark theme, available for one month.'
  },
  {
    title: 'Basic Bash Script',
    body: `#!/bin/bash echo "Starting script..." date`,
    language: 'bash',
    expiriesIn: 1,
    theme: 'dark',
    assertion:
      'a Bash echoing script in dark theme, available for one day.'
  }
];