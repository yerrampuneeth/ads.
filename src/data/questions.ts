import { TREE_QUESTIONS } from './treeQuestions';
import { SORT_SEARCH_QUESTIONS } from './sortSearchQuestions';
import { GRAPH_STRING_QUESTIONS } from './graphStringQuestions';
import { AVL_QUESTION } from './avlQuestion';
import { LabQuestion } from './types';

export const LAB_QUESTIONS: LabQuestion[] = [
  ...TREE_QUESTIONS,
  ...SORT_SEARCH_QUESTIONS,
  ...GRAPH_STRING_QUESTIONS,
  AVL_QUESTION,
];
