type Language =
  | 'bash'
  | 'c'
  | 'cpp'
  | 'csharp'
  | 'css'
  | 'go'
  | 'html'
  | 'java'
  | 'js'
  | 'json'
  | 'lua'
  | 'md'
  | 'php'
  | 'plaintext'
  | 'python'
  | 'rb';

type Expiry = 1 | 7 | 30;

type Theme =
  | 'default'
  | 'dark'
  | 'atom-one-light'
  | 'atom-one-dark'
  | 'github'
  | 'github-dark';

type Assertion = {
  assertion: string;
};

export type Snippet = Assertion & {
  title: string;
  body: string;
  language: Language;
  expiriesIn: Expiry;
  theme: Theme;
};