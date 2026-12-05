import { LabQuestion } from './types';

export const GRAPH_STRING_QUESTIONS: LabQuestion[] = [
  {
    id: 10,
    title: 'Depth First Search (DFS)',
    operations: [
      {
        id: 'dfs',
        label: 'Complete Code',
        filename: 'dfs.c',
        code: String.raw`
#include <stdio.h>

#define MAX 100

int graph[MAX][MAX], visited[MAX], n;

void DFS(int vertex) {
    int i;
    visited[vertex] = 1;
    printf("%d ", vertex);

    for (i = 0; i < n; i++) {
        if (graph[vertex][i] == 1 && !visited[i])
            DFS(i);
    }
}

int main(void) {
    int i, j, start;
    printf("Enter number of vertices: ");
    scanf("%d", &n);

    printf("Enter adjacency matrix (%d x %d):\n", n, n);
    for (i = 0; i < n; i++)
        for (j = 0; j < n; j++)
            scanf("%d", &graph[i][j]);

    printf("Enter starting vertex (0 to %d): ", n - 1);
    scanf("%d", &start);

    if (start < 0 || start >= n) {
        printf("Invalid starting vertex.\n");
        return 1;
    }

    for (i = 0; i < n; i++) visited[i] = 0;

    printf("DFS traversal: ");
    DFS(start);
    printf("\n");
    return 0;
}
`.trim(),
      },
    ],
  },
  {
    id: 11,
    title: 'Breadth First Search (BFS)',
    operations: [
      {
        id: 'bfs',
        label: 'Complete Code',
        filename: 'bfs.c',
        code: String.raw`
#include <stdio.h>

#define MAX 100

int main(void) {
    int graph[MAX][MAX], visited[MAX] = {0};
    int queue[MAX], front = 0, rear = 0;
    int n, i, j, start;

    printf("Enter number of vertices: ");
    scanf("%d", &n);
    printf("Enter adjacency matrix (%d x %d):\n", n, n);
    for (i = 0; i < n; i++)
        for (j = 0; j < n; j++)
            scanf("%d", &graph[i][j]);

    printf("Enter starting vertex (0 to %d): ", n - 1);
    scanf("%d", &start);
    if (start < 0 || start >= n) {
        printf("Invalid starting vertex.\n");
        return 1;
    }

    visited[start] = 1;
    queue[rear++] = start;

    printf("BFS traversal: ");
    while (front < rear) {
        int vertex = queue[front++];
        printf("%d ", vertex);

        for (i = 0; i < n; i++) {
            if (graph[vertex][i] == 1 && !visited[i]) {
                visited[i] = 1;
                queue[rear++] = i;
            }
        }
    }
    printf("\n");
    return 0;
}
`.trim(),
      },
    ],
  },
  {
    id: 12,
    title: 'Kruskal’s Algorithm',
    operations: [
      {
        id: 'kruskal',
        label: 'Complete Code',
        filename: 'kruskal.c',
        code: String.raw`
#include <stdio.h>
#include <stdlib.h>

#define MAX 100

struct Edge {
    int u, v, weight;
};

int parent[MAX];

int compare(const void *a, const void *b) {
    const struct Edge *x = (const struct Edge *)a;
    const struct Edge *y = (const struct Edge *)b;
    return x->weight - y->weight;
}

int find(int x) {
    if (parent[x] != x)
        parent[x] = find(parent[x]);
    return parent[x];
}

void unite(int a, int b) {
    parent[find(a)] = find(b);
}

int main(void) {
    struct Edge edges[MAX * MAX];
    int n, m, i, count = 0, total = 0;

    printf("Enter number of vertices and edges: ");
    scanf("%d%d", &n, &m);

    printf("Enter each edge as: source destination weight (vertices 0 to %d)\n", n - 1);
    for (i = 0; i < m; i++)
        scanf("%d%d%d", &edges[i].u, &edges[i].v, &edges[i].weight);

    for (i = 0; i < n; i++) parent[i] = i;
    qsort(edges, m, sizeof(edges[0]), compare);

    printf("Edges in Minimum Spanning Tree:\n");
    for (i = 0; i < m && count < n - 1; i++) {
        int u = edges[i].u, v = edges[i].v;
        if (find(u) != find(v)) {
            printf("%d - %d : %d\n", u, v, edges[i].weight);
            total += edges[i].weight;
            unite(u, v);
            count++;
        }
    }

    if (count != n - 1)
        printf("Graph is disconnected; spanning tree does not exist.\n");
    else
        printf("Total MST weight = %d\n", total);
    return 0;
}
`.trim(),
      },
    ],
  },
  {
    id: 13,
    title: 'Prim’s Algorithm',
    operations: [
      {
        id: 'prim',
        label: 'Complete Code',
        filename: 'prim.c',
        code: String.raw`
#include <stdio.h>

#define MAX 100
#define INF 999999

int main(void) {
    int cost[MAX][MAX], selected[MAX] = {0};
    int n, i, j, edges = 0, total = 0;
    int min, x = -1, y = -1;

    printf("Enter number of vertices: ");
    scanf("%d", &n);
    printf("Enter cost adjacency matrix (use 0 for no edge):\n");
    for (i = 0; i < n; i++) {
        for (j = 0; j < n; j++) {
            scanf("%d", &cost[i][j]);
            if (i != j && cost[i][j] == 0)
                cost[i][j] = INF;
        }
    }

    selected[0] = 1;
    printf("Edges in Minimum Spanning Tree:\n");

    while (edges < n - 1) {
        min = INF;
        x = y = -1;

        for (i = 0; i < n; i++) {
            if (selected[i]) {
                for (j = 0; j < n; j++) {
                    if (!selected[j] && cost[i][j] < min) {
                        min = cost[i][j];
                        x = i;
                        y = j;
                    }
                }
            }
        }

        if (x == -1) {
            printf("Graph is disconnected; spanning tree does not exist.\n");
            return 0;
        }

        printf("%d - %d : %d\n", x, y, min);
        total += min;
        selected[y] = 1;
        edges++;
    }

    printf("Total MST weight = %d\n", total);
    return 0;
}
`.trim(),
      },
    ],
  },
  {
    id: 14,
    title: 'Knuth-Morris-Pratt (KMP)',
    operations: [
      {
        id: 'kmp',
        label: 'Complete Code',
        filename: 'kmp_search.c',
        code: String.raw`
#include <stdio.h>
#include <string.h>

#define MAX 1000

void buildLPS(char pattern[], int m, int lps[]) {
    int len = 0, i = 1;
    lps[0] = 0;

    while (i < m) {
        if (pattern[i] == pattern[len]) {
            lps[i++] = ++len;
        } else if (len != 0) {
            len = lps[len - 1];
        } else {
            lps[i++] = 0;
        }
    }
}

void KMPSearch(char text[], char pattern[]) {
    int n = (int)strlen(text), m = (int)strlen(pattern);
    int lps[MAX], i = 0, j = 0, found = 0;

    if (m == 0) {
        printf("Pattern is empty.\n");
        return;
    }

    buildLPS(pattern, m, lps);

    while (i < n) {
        if (text[i] == pattern[j]) {
            i++;
            j++;
        }

        if (j == m) {
            printf("Pattern found at index %d (position %d).\n", i - j, i - j + 1);
            found = 1;
            j = lps[j - 1];
        } else if (i < n && text[i] != pattern[j]) {
            if (j != 0) j = lps[j - 1];
            else i++;
        }
    }

    if (!found) printf("Pattern not found.\n");
}

int main(void) {
    char text[MAX], pattern[MAX];
    printf("Enter text (no spaces): ");
    scanf("%999s", text);
    printf("Enter pattern (no spaces): ");
    scanf("%999s", pattern);
    KMPSearch(text, pattern);
    return 0;
}
`.trim(),
      },
    ],
  },
  {
    id: 15,
    title: 'Boyer-Moore String Matching',
    operations: [
      {
        id: 'boyer-moore',
        label: 'Complete Code',
        filename: 'boyer_moore.c',
        code: String.raw`
#include <stdio.h>
#include <string.h>

#define MAX 1000
#define CHAR 256

void badCharTable(char pattern[], int m, int badchar[]) {
    int i;
    for (i = 0; i < CHAR; i++) badchar[i] = -1;
    for (i = 0; i < m; i++)
        badchar[(unsigned char)pattern[i]] = i;
}

void boyerMoore(char text[], char pattern[]) {
    int n = (int)strlen(text), m = (int)strlen(pattern);
    int badchar[CHAR], shift = 0, found = 0;

    if (m == 0) {
        printf("Pattern is empty.\n");
        return;
    }
    badCharTable(pattern, m, badchar);

    while (shift <= n - m) {
        int j = m - 1;

        while (j >= 0 && pattern[j] == text[shift + j])
            j--;

        if (j < 0) {
            printf("Pattern found at index %d (position %d).\n", shift, shift + 1);
            found = 1;
            if (shift + m < n)
                shift += m - badchar[(unsigned char)text[shift + m]];
            else
                shift += 1;
        } else {
            int move = j - badchar[(unsigned char)text[shift + j]];
            shift += (move > 1) ? move : 1;
        }
    }

    if (!found) printf("Pattern not found.\n");
}

int main(void) {
    char text[MAX], pattern[MAX];
    printf("Enter text (no spaces): ");
    scanf("%999s", text);
    printf("Enter pattern (no spaces): ");
    scanf("%999s", pattern);
    boyerMoore(text, pattern);
    return 0;
}
`.trim(),
      },
    ],
  },
  {
    id: 16,
    title: 'Rabin-Karp String Matching',
    operations: [
      {
        id: 'rabin-karp',
        label: 'Complete Code',
        filename: 'rabin_karp.c',
        code: String.raw`
#include <stdio.h>
#include <string.h>

#define MAX 1000
#define PRIME 101
#define BASE 256

void rabinKarp(char text[], char pattern[]) {
    int n = (int)strlen(text), m = (int)strlen(pattern);
    int i, j, pHash = 0, tHash = 0, h = 1, found = 0;

    if (m == 0) {
        printf("Pattern is empty.\n");
        return;
    }
    if (m > n) {
        printf("Pattern not found.\n");
        return;
    }

    for (i = 0; i < m - 1; i++)
        h = (h * BASE) % PRIME;

    for (i = 0; i < m; i++) {
        pHash = (BASE * pHash + (unsigned char)pattern[i]) % PRIME;
        tHash = (BASE * tHash + (unsigned char)text[i]) % PRIME;
    }

    for (i = 0; i <= n - m; i++) {
        if (pHash == tHash) {
            for (j = 0; j < m; j++)
                if (text[i + j] != pattern[j]) break;

            if (j == m) {
                printf("Pattern found at index %d (position %d).\n", i, i + 1);
                found = 1;
            }
        }

        if (i < n - m) {
            tHash = (BASE * (tHash -
                    (unsigned char)text[i] * h) +
                    (unsigned char)text[i + m]) % PRIME;
            if (tHash < 0) tHash += PRIME;
        }
    }

    if (!found) printf("Pattern not found.\n");
}

int main(void) {
    char text[MAX], pattern[MAX];
    printf("Enter text (no spaces): ");
    scanf("%999s", text);
    printf("Enter pattern (no spaces): ");
    scanf("%999s", pattern);
    rabinKarp(text, pattern);
    return 0;
}
`.trim(),
      },
    ],
  },
];
