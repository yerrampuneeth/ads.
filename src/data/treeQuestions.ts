import { LabQuestion } from './types';

export const TREE_QUESTIONS: LabQuestion[] = [
  {
    id: 1,
    title: 'Binary Tree Operations',
    operations: [
      {
        id: 'bt-all',
        label: 'All Operations Combined',
        filename: 'bt_all_operations.c',
        code: String.raw`
#include <stdio.h>
#include <stdlib.h>

struct Node {
    int data;
    struct Node *left, *right;
};

struct Node *createNode(int value) {
    struct Node *newNode = (struct Node *)malloc(sizeof(struct Node));
    if (newNode == NULL) {
        printf("Memory allocation failed\n");
        exit(1);
    }
    newNode->data = value;
    newNode->left = newNode->right = NULL;
    return newNode;
}

/* Insert at the first available position (level order). */
struct Node *insert(struct Node *root, int value) {
    struct Node *queue[1000];
    int front = 0, rear = 0;

    struct Node *newNode = createNode(value);
    if (root == NULL)
        return newNode;

    queue[rear++] = root;
    while (front < rear) {
        struct Node *current = queue[front++];

        if (current->left == NULL) {
            current->left = newNode;
            return root;
        } else {
            queue[rear++] = current->left;
        }

        if (current->right == NULL) {
            current->right = newNode;
            return root;
        } else {
            queue[rear++] = current->right;
        }
    }
    return root;
}

void inorder(struct Node *root) {
    if (root != NULL) {
        inorder(root->left);
        printf("%d ", root->data);
        inorder(root->right);
    }
}

void preorder(struct Node *root) {
    if (root != NULL) {
        printf("%d ", root->data);
        preorder(root->left);
        preorder(root->right);
    }
}

void postorder(struct Node *root) {
    if (root != NULL) {
        postorder(root->left);
        postorder(root->right);
        printf("%d ", root->data);
    }
}

int main(void) {
    struct Node *root = NULL;
    int n, value, i;

    printf("Enter number of nodes: ");
    scanf("%d", &n);

    for (i = 0; i < n; i++) {
        printf("Enter value: ");
        scanf("%d", &value);
        root = insert(root, value);
    }

    printf("\nInorder traversal: ");
    inorder(root);
    printf("\nPreorder traversal: ");
    preorder(root);
    printf("\nPostorder traversal: ");
    postorder(root);
    printf("\n");
    return 0;
}
`.trim(),
      },
      {
        id: 'bt-creation',
        label: 'Creation',
        filename: 'bt_creation.c',
        code: String.raw`
#include <stdio.h>
#include <stdlib.h>

struct Node {
    int data;
    struct Node *left, *right;
};

struct Node *createNode(int value) {
    struct Node *newNode = (struct Node *)malloc(sizeof(struct Node));
    if (newNode == NULL) {
        printf("Memory allocation failed\n");
        exit(1);
    }
    newNode->data = value;
    newNode->left = newNode->right = NULL;
    return newNode;
}

struct Node *createTree(void) {
    int value;
    printf("Enter node value (-1 for NULL): ");
    scanf("%d", &value);

    if (value == -1)
        return NULL;

    struct Node *root = createNode(value);
    printf("Enter left child of %d:\n", value);
    root->left = createTree();
    printf("Enter right child of %d:\n", value);
    root->right = createTree();
    return root;
}

int main(void) {
    struct Node *root = createTree();

    if (root != NULL)
        printf("\nBinary Tree created successfully. Root = %d\n", root->data);
    else
        printf("\nEmpty Binary Tree created.\n");

    return 0;
}
`.trim(),
      },
      {
        id: 'bt-insertion',
        label: 'Insertion',
        filename: 'bt_insertion.c',
        code: String.raw`
#include <stdio.h>
#include <stdlib.h>

struct Node {
    int data;
    struct Node *left, *right;
};

struct Node *createNode(int value) {
    struct Node *newNode = (struct Node *)malloc(sizeof(struct Node));
    if (newNode == NULL) {
        printf("Memory allocation failed\n");
        exit(1);
    }
    newNode->data = value;
    newNode->left = newNode->right = NULL;
    return newNode;
}

/* Insert at the first available position (level order). */
struct Node *insert(struct Node *root, int value) {
    struct Node *queue[1000];
    int front = 0, rear = 0;

    struct Node *newNode = createNode(value);
    if (root == NULL)
        return newNode;

    queue[rear++] = root;
    while (front < rear) {
        struct Node *current = queue[front++];

        if (current->left == NULL) {
            current->left = newNode;
            return root;
        } else {
            queue[rear++] = current->left;
        }

        if (current->right == NULL) {
            current->right = newNode;
            return root;
        } else {
            queue[rear++] = current->right;
        }
    }
    return root;
}

void levelOrder(struct Node *root) {
    struct Node *queue[1000];
    int front = 0, rear = 0;
    if (root == NULL) return;

    queue[rear++] = root;
    while (front < rear) {
        struct Node *current = queue[front++];
        printf("%d ", current->data);
        if (current->left != NULL) queue[rear++] = current->left;
        if (current->right != NULL) queue[rear++] = current->right;
    }
}

int main(void) {
    struct Node *root = NULL;
    int n, value, i;

    printf("Enter number of nodes: ");
    scanf("%d", &n);

    for (i = 0; i < n; i++) {
        printf("Enter value: ");
        scanf("%d", &value);
        root = insert(root, value);
    }

    printf("\nBinary Tree (level order): ");
    levelOrder(root);
    printf("\n");
    return 0;
}
`.trim(),
      },
      {
        id: 'bt-inorder',
        label: 'Inorder Traversal (Recursive)',
        filename: 'bt_inorder.c',
        code: String.raw`
#include <stdio.h>
#include <stdlib.h>

struct Node {
    int data;
    struct Node *left, *right;
};

struct Node *createNode(int value) {
    struct Node *newNode = (struct Node *)malloc(sizeof(struct Node));
    if (newNode == NULL) {
        printf("Memory allocation failed\n");
        exit(1);
    }
    newNode->data = value;
    newNode->left = newNode->right = NULL;
    return newNode;
}

/* Insert at the first available position (level order). */
struct Node *insert(struct Node *root, int value) {
    struct Node *queue[1000];
    int front = 0, rear = 0;

    struct Node *newNode = createNode(value);
    if (root == NULL)
        return newNode;

    queue[rear++] = root;
    while (front < rear) {
        struct Node *current = queue[front++];

        if (current->left == NULL) {
            current->left = newNode;
            return root;
        } else {
            queue[rear++] = current->left;
        }

        if (current->right == NULL) {
            current->right = newNode;
            return root;
        } else {
            queue[rear++] = current->right;
        }
    }
    return root;
}

void inorder(struct Node *root) {
    if (root != NULL) {
        inorder(root->left);
        printf("%d ", root->data);
        inorder(root->right);
    }
}

int main(void) {
    struct Node *root = NULL;
    int n, value, i;

    printf("Enter number of nodes: ");
    scanf("%d", &n);

    for (i = 0; i < n; i++) {
        printf("Enter value: ");
        scanf("%d", &value);
        root = insert(root, value);
    }

    printf("\nInorder traversal: ");
    inorder(root);
    printf("\n");
    return 0;
}
`.trim(),
      },
      {
        id: 'bt-preorder',
        label: 'Preorder Traversal (Recursive)',
        filename: 'bt_preorder.c',
        code: String.raw`
#include <stdio.h>
#include <stdlib.h>

struct Node {
    int data;
    struct Node *left, *right;
};

struct Node *createNode(int value) {
    struct Node *newNode = (struct Node *)malloc(sizeof(struct Node));
    if (newNode == NULL) {
        printf("Memory allocation failed\n");
        exit(1);
    }
    newNode->data = value;
    newNode->left = newNode->right = NULL;
    return newNode;
}

/* Insert at the first available position (level order). */
struct Node *insert(struct Node *root, int value) {
    struct Node *queue[1000];
    int front = 0, rear = 0;

    struct Node *newNode = createNode(value);
    if (root == NULL)
        return newNode;

    queue[rear++] = root;
    while (front < rear) {
        struct Node *current = queue[front++];

        if (current->left == NULL) {
            current->left = newNode;
            return root;
        } else {
            queue[rear++] = current->left;
        }

        if (current->right == NULL) {
            current->right = newNode;
            return root;
        } else {
            queue[rear++] = current->right;
        }
    }
    return root;
}

void preorder(struct Node *root) {
    if (root != NULL) {
        printf("%d ", root->data);
        preorder(root->left);
        preorder(root->right);
    }
}

int main(void) {
    struct Node *root = NULL;
    int n, value, i;

    printf("Enter number of nodes: ");
    scanf("%d", &n);

    for (i = 0; i < n; i++) {
        printf("Enter value: ");
        scanf("%d", &value);
        root = insert(root, value);
    }

    printf("\nPreorder traversal: ");
    preorder(root);
    printf("\n");
    return 0;
}
`.trim(),
      },
      {
        id: 'bt-postorder',
        label: 'Postorder Traversal (Recursive)',
        filename: 'bt_postorder.c',
        code: String.raw`
#include <stdio.h>
#include <stdlib.h>

struct Node {
    int data;
    struct Node *left, *right;
};

struct Node *createNode(int value) {
    struct Node *newNode = (struct Node *)malloc(sizeof(struct Node));
    if (newNode == NULL) {
        printf("Memory allocation failed\n");
        exit(1);
    }
    newNode->data = value;
    newNode->left = newNode->right = NULL;
    return newNode;
}

/* Insert at the first available position (level order). */
struct Node *insert(struct Node *root, int value) {
    struct Node *queue[1000];
    int front = 0, rear = 0;

    struct Node *newNode = createNode(value);
    if (root == NULL)
        return newNode;

    queue[rear++] = root;
    while (front < rear) {
        struct Node *current = queue[front++];

        if (current->left == NULL) {
            current->left = newNode;
            return root;
        } else {
            queue[rear++] = current->left;
        }

        if (current->right == NULL) {
            current->right = newNode;
            return root;
        } else {
            queue[rear++] = current->right;
        }
    }
    return root;
}

void postorder(struct Node *root) {
    if (root != NULL) {
        postorder(root->left);
        postorder(root->right);
        printf("%d ", root->data);
    }
}

int main(void) {
    struct Node *root = NULL;
    int n, value, i;

    printf("Enter number of nodes: ");
    scanf("%d", &n);

    for (i = 0; i < n; i++) {
        printf("Enter value: ");
        scanf("%d", &value);
        root = insert(root, value);
    }

    printf("\nPostorder traversal: ");
    postorder(root);
    printf("\n");
    return 0;
}
`.trim(),
      },
    ],
  },
  {
    id: 2,
    title: 'Binary Search Tree Traversal Without Recursion',
    operations: [
      {
        id: 'bst-iter-all',
        label: 'All Traversals Combined',
        filename: 'bst_all_iterative_traversals.c',
        code: String.raw`
#include <stdio.h>
#include <stdlib.h>

struct Node {
    int data;
    struct Node *left, *right;
};

struct Node *newNode(int value) {
    struct Node *node = (struct Node *)malloc(sizeof(struct Node));
    node->data = value;
    node->left = node->right = NULL;
    return node;
}

struct Node *insert(struct Node *root, int value) {
    if (root == NULL) return newNode(value);
    if (value < root->data) root->left = insert(root->left, value);
    else if (value > root->data) root->right = insert(root->right, value);
    return root;
}

void inorderIterative(struct Node *root) {
    struct Node *stack[1000];
    int top = -1;
    struct Node *current = root;

    while (current != NULL || top != -1) {
        while (current != NULL) {
            stack[++top] = current;
            current = current->left;
        }
        current = stack[top--];
        printf("%d ", current->data);
        current = current->right;
    }
}

void preorderIterative(struct Node *root) {
    struct Node *stack[1000];
    int top = -1;
    if (root == NULL) return;
    stack[++top] = root;

    while (top != -1) {
        struct Node *current = stack[top--];
        printf("%d ", current->data);
        if (current->right) stack[++top] = current->right;
        if (current->left) stack[++top] = current->left;
    }
}

void postorderIterative(struct Node *root) {
    struct Node *s1[1000], *s2[1000];
    int top1 = -1, top2 = -1;
    if (root == NULL) return;
    s1[++top1] = root;

    while (top1 != -1) {
        struct Node *current = s1[top1--];
        s2[++top2] = current;
        if (current->left) s1[++top1] = current->left;
        if (current->right) s1[++top1] = current->right;
    }
    while (top2 != -1)
        printf("%d ", s2[top2--]->data);
}

void spiralOrder(struct Node *root) {
    struct Node *stack1[1000], *stack2[1000];
    int top1 = -1, top2 = -1;
    if (root == NULL) return;
    stack1[++top1] = root;

    /* Alternate direction at each level. */
    while (top1 != -1 || top2 != -1) {
        while (top1 != -1) {
            struct Node *node = stack1[top1--];
            printf("%d ", node->data);
            if (node->left) stack2[++top2] = node->left;
            if (node->right) stack2[++top2] = node->right;
        }
        while (top2 != -1) {
            struct Node *node = stack2[top2--];
            printf("%d ", node->data);
            if (node->right) stack1[++top1] = node->right;
            if (node->left) stack1[++top1] = node->left;
        }
    }
}

int main(void) {
    struct Node *root = NULL;
    int n, value, i;

    printf("Enter number of nodes: ");
    scanf("%d", &n);
    for (i = 0; i < n; i++) {
        printf("Enter value: ");
        scanf("%d", &value);
        root = insert(root, value);
    }

    printf("\nInorder (non-recursive): ");
    inorderIterative(root);
    printf("\nPreorder (non-recursive): ");
    preorderIterative(root);
    printf("\nPostorder (non-recursive): ");
    postorderIterative(root);
    printf("\nSpiral order: ");
    spiralOrder(root);
    printf("\n");
    return 0;
}
`.trim(),
      },
      {
        id: 'bst-iter-inorder',
        label: 'Inorder',
        filename: 'bst_iterative_inorder.c',
        code: String.raw`
#include <stdio.h>
#include <stdlib.h>

struct Node {
    int data;
    struct Node *left, *right;
};

struct Node *newNode(int value) {
    struct Node *node = (struct Node *)malloc(sizeof(struct Node));
    node->data = value;
    node->left = node->right = NULL;
    return node;
}

struct Node *insert(struct Node *root, int value) {
    if (root == NULL) return newNode(value);
    if (value < root->data) root->left = insert(root->left, value);
    else if (value > root->data) root->right = insert(root->right, value);
    return root;
}

void inorderIterative(struct Node *root) {
    struct Node *stack[1000];
    int top = -1;
    struct Node *current = root;

    while (current != NULL || top != -1) {
        while (current != NULL) {
            stack[++top] = current;
            current = current->left;
        }
        current = stack[top--];
        printf("%d ", current->data);
        current = current->right;
    }
}

int main(void) {
    struct Node *root = NULL;
    int n, value, i;

    printf("Enter number of nodes: ");
    scanf("%d", &n);
    for (i = 0; i < n; i++) {
        printf("Enter value: ");
        scanf("%d", &value);
        root = insert(root, value);
    }

    printf("\nInorder (non-recursive): ");
    inorderIterative(root);
    printf("\n");
    return 0;
}
`.trim(),
      },
      {
        id: 'bst-iter-preorder',
        label: 'Preorder',
        filename: 'bst_iterative_preorder.c',
        code: String.raw`
#include <stdio.h>
#include <stdlib.h>

struct Node {
    int data;
    struct Node *left, *right;
};

struct Node *newNode(int value) {
    struct Node *node = (struct Node *)malloc(sizeof(struct Node));
    node->data = value;
    node->left = node->right = NULL;
    return node;
}

struct Node *insert(struct Node *root, int value) {
    if (root == NULL) return newNode(value);
    if (value < root->data) root->left = insert(root->left, value);
    else if (value > root->data) root->right = insert(root->right, value);
    return root;
}

void preorderIterative(struct Node *root) {
    struct Node *stack[1000];
    int top = -1;
    if (root == NULL) return;
    stack[++top] = root;

    while (top != -1) {
        struct Node *current = stack[top--];
        printf("%d ", current->data);
        if (current->right) stack[++top] = current->right;
        if (current->left) stack[++top] = current->left;
    }
}

int main(void) {
    struct Node *root = NULL;
    int n, value, i;

    printf("Enter number of nodes: ");
    scanf("%d", &n);
    for (i = 0; i < n; i++) {
        printf("Enter value: ");
        scanf("%d", &value);
        root = insert(root, value);
    }

    printf("\nPreorder (non-recursive): ");
    preorderIterative(root);
    printf("\n");
    return 0;
}
`.trim(),
      },
      {
        id: 'bst-iter-postorder',
        label: 'Postorder',
        filename: 'bst_iterative_postorder.c',
        code: String.raw`
#include <stdio.h>
#include <stdlib.h>

struct Node {
    int data;
    struct Node *left, *right;
};

struct Node *newNode(int value) {
    struct Node *node = (struct Node *)malloc(sizeof(struct Node));
    node->data = value;
    node->left = node->right = NULL;
    return node;
}

struct Node *insert(struct Node *root, int value) {
    if (root == NULL) return newNode(value);
    if (value < root->data) root->left = insert(root->left, value);
    else if (value > root->data) root->right = insert(root->right, value);
    return root;
}

void postorderIterative(struct Node *root) {
    struct Node *s1[1000], *s2[1000];
    int top1 = -1, top2 = -1;
    if (root == NULL) return;
    s1[++top1] = root;

    while (top1 != -1) {
        struct Node *current = s1[top1--];
        s2[++top2] = current;
        if (current->left) s1[++top1] = current->left;
        if (current->right) s1[++top1] = current->right;
    }
    while (top2 != -1)
        printf("%d ", s2[top2--]->data);
}

int main(void) {
    struct Node *root = NULL;
    int n, value, i;

    printf("Enter number of nodes: ");
    scanf("%d", &n);
    for (i = 0; i < n; i++) {
        printf("Enter value: ");
        scanf("%d", &value);
        root = insert(root, value);
    }

    printf("\nPostorder (non-recursive): ");
    postorderIterative(root);
    printf("\n");
    return 0;
}
`.trim(),
      },
      {
        id: 'bst-iter-spiral',
        label: 'Spiral Order',
        filename: 'bst_spiral_order.c',
        code: String.raw`
#include <stdio.h>
#include <stdlib.h>

struct Node {
    int data;
    struct Node *left, *right;
};

struct Node *newNode(int value) {
    struct Node *node = (struct Node *)malloc(sizeof(struct Node));
    node->data = value;
    node->left = node->right = NULL;
    return node;
}

struct Node *insert(struct Node *root, int value) {
    if (root == NULL) return newNode(value);
    if (value < root->data) root->left = insert(root->left, value);
    else if (value > root->data) root->right = insert(root->right, value);
    return root;
}

void spiralOrder(struct Node *root) {
    struct Node *stack1[1000], *stack2[1000];
    int top1 = -1, top2 = -1;
    if (root == NULL) return;
    stack1[++top1] = root;

    /* Alternate direction at each level. */
    while (top1 != -1 || top2 != -1) {
        while (top1 != -1) {
            struct Node *node = stack1[top1--];
            printf("%d ", node->data);
            if (node->left) stack2[++top2] = node->left;
            if (node->right) stack2[++top2] = node->right;
        }
        while (top2 != -1) {
            struct Node *node = stack2[top2--];
            printf("%d ", node->data);
            if (node->right) stack1[++top1] = node->right;
            if (node->left) stack1[++top1] = node->left;
        }
    }
}

int main(void) {
    struct Node *root = NULL;
    int n, value, i;

    printf("Enter number of nodes: ");
    scanf("%d", &n);
    for (i = 0; i < n; i++) {
        printf("Enter value: ");
        scanf("%d", &value);
        root = insert(root, value);
    }

    printf("\nSpiral order: ");
    spiralOrder(root);
    printf("\n");
    return 0;
}
`.trim(),
      },
    ],
  },
  {
    id: 3,
    title: 'Binary Search Tree Operations',
    operations: [
      {
        id: 'bst-all',
        label: 'All Operations Combined',
        filename: 'bst_all_operations.c',
        code: String.raw`
#include <stdio.h>
#include <stdlib.h>

struct Node {
    int data;
    struct Node *left, *right;
};

struct Node *newNode(int value) {
    struct Node *node = (struct Node *)malloc(sizeof(struct Node));
    node->data = value;
    node->left = node->right = NULL;
    return node;
}

struct Node *insert(struct Node *root, int value) {
    if (root == NULL) return newNode(value);
    if (value < root->data) root->left = insert(root->left, value);
    else if (value > root->data) root->right = insert(root->right, value);
    else printf("Duplicate value ignored.\n");
    return root;
}

struct Node *minimumNode(struct Node *root) {
    while (root != NULL && root->left != NULL)
        root = root->left;
    return root;
}

struct Node *deleteNode(struct Node *root, int key) {
    if (root == NULL) return NULL;

    if (key < root->data)
        root->left = deleteNode(root->left, key);
    else if (key > root->data)
        root->right = deleteNode(root->right, key);
    else {
        if (root->left == NULL) {
            struct Node *temp = root->right;
            free(root);
            return temp;
        } else if (root->right == NULL) {
            struct Node *temp = root->left;
            free(root);
            return temp;
        }

        /* Replace with inorder successor. */
        struct Node *temp = minimumNode(root->right);
        root->data = temp->data;
        root->right = deleteNode(root->right, temp->data);
    }
    return root;
}

void inorder(struct Node *root) {
    if (root != NULL) {
        inorder(root->left);
        printf("%d ", root->data);
        inorder(root->right);
    }
}

int main(void) {
    struct Node *root = NULL;
    int choice, value;

    do {
        printf("\n1.Insert  2.Delete  3.Display inorder  4.Exit\n");
        printf("Enter choice: ");
        scanf("%d", &choice);

        switch (choice) {
            case 1:
                printf("Enter value: ");
                scanf("%d", &value);
                root = insert(root, value);
                break;
            case 2:
                printf("Enter value to delete: ");
                scanf("%d", &value);
                root = deleteNode(root, value);
                break;
            case 3:
                printf("BST inorder: ");
                inorder(root);
                printf("\n");
                break;
            case 4:
                break;
            default:
                printf("Invalid choice.\n");
        }
    } while (choice != 4);

    return 0;
}
`.trim(),
      },
      {
        id: 'bst-creation',
        label: 'Creation',
        filename: 'bst_creation.c',
        code: String.raw`
#include <stdio.h>
#include <stdlib.h>

struct Node {
    int data;
    struct Node *left, *right;
};

struct Node *newNode(int value) {
    struct Node *node = (struct Node *)malloc(sizeof(struct Node));
    node->data = value;
    node->left = node->right = NULL;
    return node;
}

struct Node *insert(struct Node *root, int value) {
    if (root == NULL) return newNode(value);
    if (value < root->data) root->left = insert(root->left, value);
    else if (value > root->data) root->right = insert(root->right, value);
    else printf("Duplicate value ignored.\n");
    return root;
}

void inorder(struct Node *root) {
    if (root != NULL) {
        inorder(root->left);
        printf("%d ", root->data);
        inorder(root->right);
    }
}

int main(void) {
    struct Node *root = NULL;
    int n, value, i;

    printf("Enter number of nodes: ");
    scanf("%d", &n);
    for (i = 0; i < n; i++) {
        printf("Enter value: ");
        scanf("%d", &value);
        root = insert(root, value);
    }

    printf("BST inorder: ");
    inorder(root);
    printf("\n");
    return 0;
}
`.trim(),
      },
      {
        id: 'bst-insertion',
        label: 'Insertion',
        filename: 'bst_insertion.c',
        code: String.raw`
#include <stdio.h>
#include <stdlib.h>

struct Node {
    int data;
    struct Node *left, *right;
};

struct Node *newNode(int value) {
    struct Node *node = (struct Node *)malloc(sizeof(struct Node));
    node->data = value;
    node->left = node->right = NULL;
    return node;
}

struct Node *insert(struct Node *root, int value) {
    if (root == NULL) return newNode(value);
    if (value < root->data) root->left = insert(root->left, value);
    else if (value > root->data) root->right = insert(root->right, value);
    else printf("Duplicate value ignored.\n");
    return root;
}

void inorder(struct Node *root) {
    if (root != NULL) {
        inorder(root->left);
        printf("%d ", root->data);
        inorder(root->right);
    }
}

int main(void) {
    struct Node *root = NULL;
    int n, value, i;

    printf("Enter initial number of nodes: ");
    scanf("%d", &n);
    for (i = 0; i < n; i++) {
        printf("Enter value: ");
        scanf("%d", &value);
        root = insert(root, value);
    }

    printf("Enter value to insert: ");
    scanf("%d", &value);
    root = insert(root, value);

    printf("BST inorder: ");
    inorder(root);
    printf("\n");
    return 0;
}
`.trim(),
      },
      {
        id: 'bst-deletion',
        label: 'Deletion',
        filename: 'bst_deletion.c',
        code: String.raw`
#include <stdio.h>
#include <stdlib.h>

struct Node {
    int data;
    struct Node *left, *right;
};

struct Node *newNode(int value) {
    struct Node *node = (struct Node *)malloc(sizeof(struct Node));
    node->data = value;
    node->left = node->right = NULL;
    return node;
}

struct Node *insert(struct Node *root, int value) {
    if (root == NULL) return newNode(value);
    if (value < root->data) root->left = insert(root->left, value);
    else if (value > root->data) root->right = insert(root->right, value);
    else printf("Duplicate value ignored.\n");
    return root;
}

struct Node *minimumNode(struct Node *root) {
    while (root != NULL && root->left != NULL)
        root = root->left;
    return root;
}

struct Node *deleteNode(struct Node *root, int key) {
    if (root == NULL) return NULL;

    if (key < root->data)
        root->left = deleteNode(root->left, key);
    else if (key > root->data)
        root->right = deleteNode(root->right, key);
    else {
        if (root->left == NULL) {
            struct Node *temp = root->right;
            free(root);
            return temp;
        } else if (root->right == NULL) {
            struct Node *temp = root->left;
            free(root);
            return temp;
        }

        /* Replace with inorder successor. */
        struct Node *temp = minimumNode(root->right);
        root->data = temp->data;
        root->right = deleteNode(root->right, temp->data);
    }
    return root;
}

void inorder(struct Node *root) {
    if (root != NULL) {
        inorder(root->left);
        printf("%d ", root->data);
        inorder(root->right);
    }
}

int main(void) {
    struct Node *root = NULL;
    int n, value, i;

    printf("Enter number of nodes: ");
    scanf("%d", &n);
    for (i = 0; i < n; i++) {
        printf("Enter value: ");
        scanf("%d", &value);
        root = insert(root, value);
    }

    printf("Enter value to delete: ");
    scanf("%d", &value);
    root = deleteNode(root, value);

    printf("BST inorder: ");
    inorder(root);
    printf("\n");
    return 0;
}
`.trim(),
      },
    ],
  },
];
