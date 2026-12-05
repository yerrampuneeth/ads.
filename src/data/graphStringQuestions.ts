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

#define MAX 20

int adj[MAX][MAX];
int visited[MAX];

void dfs(int v, int n) {
    printf("%d ", v);
    visited[v] = 1;

    for (int i = 0; i < n; i++) {
        if (adj[v][i] == 1 && !visited[i]) {
            dfs(i, n);
        }
    }
}

int main() {
    int n, start;

    printf("Enter number of vertices: ");
    scanf("%d", &n);

    printf("Enter adjacency matrix (%dx%d):\n", n, n);
    for (int i = 0; i < n; i++) {
        visited[i] = 0;
        for (int j = 0; j < n; j++) {
            scanf("%d", &adj[i][j]);
        }
    }

    printf("Enter starting vertex (0 to %d): ", n - 1);
    scanf("%d", &start);

    printf("DFS Traversal: ");
    dfs(start, n);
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

#define MAX 20

int adj[MAX][MAX];
int visited[MAX];

void bfs(int start, int n) {
    int queue[MAX];
    int front = 0, rear = 0;

    visited[start] = 1;
    queue[rear++] = start;

    while (front < rear) {
        int v = queue[front++];
        printf("%d ", v);

        for (int i = 0; i < n; i++) {
            if (adj[v][i] == 1 && !visited[i]) {
                visited[i] = 1;
                queue[rear++] = i;
            }
        }
    }
}

int main() {
    int n, start;

    printf("Enter number of vertices: ");
    scanf("%d", &n);

    printf("Enter adjacency matrix (%dx%d):\n", n, n);
    for (int i = 0; i < n; i++) {
        visited[i] = 0;
        for (int j = 0; j < n; j++) {
            scanf("%d", &adj[i][j]);
        }
    }

    printf("Enter starting vertex (0 to %d): ", n - 1);
    scanf("%d", &start);

    printf("BFS Traversal: ");
    bfs(start, n);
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

#define MAX 50

struct Edge {
    int u, v, w;
};

int parent[MAX];

int find(int i) {
    while (parent[i] != i)
        i = parent[i];
    return i;
}

void unionSet(int a, int b) {
    parent[a] = b;
}

int main() {
    struct Edge edges[MAX], temp;
    int V, E, totalCost = 0;

    printf("Enter number of vertices and edges: ");
    scanf("%d %d", &V, &E);

    printf("Enter edges (u v weight):\n");
    for (int i = 0; i < E; i++)
        scanf("%d %d %d", &edges[i].u, &edges[i].v, &edges[i].w);

    for (int i = 0; i < E - 1; i++) {
        for (int j = 0; j < E - i - 1; j++) {
            if (edges[j].w > edges[j + 1].w) {
                temp = edges[j];
                edges[j] = edges[j + 1];
                edges[j + 1] = temp;
            }
        }
    }

    for (int i = 0; i < V; i++)
        parent[i] = i;

    printf("\nEdges in Minimum Spanning Tree:\n");
    int count = 0;
    for (int i = 0; i < E && count < V - 1; i++) {
        int a = find(edges[i].u);
        int b = find(edges[i].v);

        if (a != b) {
            printf("%d - %d : %d\n", edges[i].u, edges[i].v, edges[i].w);
            totalCost += edges[i].w;
            unionSet(a, b);
            count++;
        }
    }

    printf("Total Minimum Cost = %d\n", totalCost);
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

#define MAX 20
#define INF 9999

int main() {
    int n, cost[MAX][MAX], visited[MAX] = {0};
    int totalCost = 0;

    printf("Enter number of vertices: ");
    scanf("%d", &n);

    printf("Enter cost adjacency matrix (0 for no edge):\n");
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < n; j++) {
            scanf("%d", &cost[i][j]);
            if (cost[i][j] == 0)
                cost[i][j] = INF;
        }
    }

    visited[0] = 1;
    printf("\nEdges in Minimum Spanning Tree:\n");

    for (int edges = 0; edges < n - 1; edges++) {
        int min = INF, u = -1, v = -1;

        for (int i = 0; i < n; i++) {
            if (visited[i]) {
                for (int j = 0; j < n; j++) {
                    if (!visited[j] && cost[i][j] < min) {
                        min = cost[i][j];
                        u = i;
                        v = j;
                    }
                }
            }
        }

        if (u != -1 && v != -1) {
            printf("%d - %d : %d\n", u, v, min);
            totalCost += min;
            visited[v] = 1;
        }
    }

    printf("Total Minimum Cost = %d\n", totalCost);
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

void computeLPS(char pat[], int m, int lps[]) {
    int len = 0;
    lps[0] = 0;
    int i = 1;

    while (i < m) {
        if (pat[i] == pat[len]) {
            len++;
            lps[i] = len;
            i++;
        } else {
            if (len != 0)
                len = lps[len - 1];
            else {
                lps[i] = 0;
                i++;
            }
        }
    }
}

void kmpSearch(char text[], char pat[]) {
    int n = strlen(text);
    int m = strlen(pat);
    int lps[100];
    int found = 0;

    computeLPS(pat, m, lps);

    int i = 0, j = 0;
    while (i < n) {
        if (pat[j] == text[i]) {
            i++;
            j++;
        }
        if (j == m) {
            printf("Pattern found at index %d\n", i - j);
            found = 1;
            j = lps[j - 1];
        } else if (i < n && pat[j] != text[i]) {
            if (j != 0)
                j = lps[j - 1];
            else
                i++;
        }
    }

    if (!found)
        printf("Pattern not found\n");
}

int main() {
    char text[200], pat[100];

    printf("Enter text: ");
    fgets(text, sizeof(text), stdin);
    text[strcspn(text, "\n")] = '\0';

    printf("Enter pattern: ");
    fgets(pat, sizeof(pat), stdin);
    pat[strcspn(pat, "\n")] = '\0';

    kmpSearch(text, pat);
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

#define NO_OF_CHARS 256

int max(int a, int b) {
    return (a > b) ? a : b;
}

void badCharHeuristic(char pat[], int m, int badChar[]) {
    for (int i = 0; i < NO_OF_CHARS; i++)
        badChar[i] = -1;

    for (int i = 0; i < m; i++)
        badChar[(unsigned char)pat[i]] = i;
}

void boyerMooreSearch(char text[], char pat[]) {
    int n = strlen(text);
    int m = strlen(pat);
    int badChar[NO_OF_CHARS];
    int found = 0;

    badCharHeuristic(pat, m, badChar);

    int s = 0;
    while (s <= n - m) {
        int j = m - 1;

        while (j >= 0 && pat[j] == text[s + j])
            j--;

        if (j < 0) {
            printf("Pattern found at index %d\n", s);
            found = 1;
            s += (s + m < n) ? m - badChar[(unsigned char)text[s + m]] : 1;
        } else {
            s += max(1, j - badChar[(unsigned char)text[s + j]]);
        }
    }

    if (!found)
        printf("Pattern not found\n");
}

int main() {
    char text[200], pat[100];

    printf("Enter text: ");
    fgets(text, sizeof(text), stdin);
    text[strcspn(text, "\n")] = '\0';

    printf("Enter pattern: ");
    fgets(pat, sizeof(pat), stdin);
    pat[strcspn(pat, "\n")] = '\0';

    boyerMooreSearch(text, pat);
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

#define d 256
#define q 101

void rabinKarpSearch(char text[], char pat[]) {
    int n = strlen(text);
    int m = strlen(pat);
    int p = 0, t = 0, h = 1;
    int found = 0;

    if (m > n || m == 0) {
        printf("Pattern not found\n");
        return;
    }

    for (int i = 0; i < m - 1; i++)
        h = (h * d) % q;

    for (int i = 0; i < m; i++) {
        p = (d * p + (unsigned char)pat[i]) % q;
        t = (d * t + (unsigned char)text[i]) % q;
    }

    for (int i = 0; i <= n - m; i++) {
        if (p == t) {
            int j;
            for (j = 0; j < m; j++) {
                if (text[i + j] != pat[j])
                    break;
            }
            if (j == m) {
                printf("Pattern found at index %d\n", i);
                found = 1;
            }
        }

        if (i < n - m) {
            t = (d * (t - (unsigned char)text[i] * h) + (unsigned char)text[i + m]) % q;
            if (t < 0)
                t += q;
        }
    }

    if (!found)
        printf("Pattern not found\n");
}

int main() {
    char text[200], pat[100];

    printf("Enter text: ");
    fgets(text, sizeof(text), stdin);
    text[strcspn(text, "\n")] = '\0';

    printf("Enter pattern: ");
    fgets(pat, sizeof(pat), stdin);
    pat[strcspn(pat, "\n")] = '\0';

    rabinKarpSearch(text, pat);
    return 0;
}
`.trim(),
      },
    ],
  },
];
