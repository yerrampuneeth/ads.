import { LabQuestion } from './types';

export const TREE_QUESTIONS: LabQuestion[] = [
  {
    id: 1,
    title: 'Binary Tree Operations',
    operations: [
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

struct Node* createNode(int val) {
    struct Node* n = (struct Node*)malloc(sizeof(struct Node));
    n->data = val;
    n->left = n->right = NULL;
    return n;
}

struct Node* createTree() {
    int val;
    printf("Enter node value (-1 for NULL): ");
    scanf("%d", &val);

    if (val == -1)
        return NULL;

    struct Node* root = createNode(val);
    printf("Enter left child of %d:\n", val);
    root->left = createTree();
    printf("Enter right child of %d:\n", val);
    root->right = createTree();

    return root;
}

int main() {
    struct Node* root = createTree();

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

struct Node* createNode(int val) {
    struct Node* n = (struct Node*)malloc(sizeof(struct Node));
    n->data = val;
    n->left = n->right = NULL;
    return n;
}

struct Node* insert(struct Node* root, int val) {
    struct Node* newNode = createNode(val);
    if (root == NULL)
        return newNode;

    struct Node* queue[100];
    int front = 0, rear = 0;
    queue[rear++] = root;

    while (front < rear) {
        struct Node* temp = queue[front++];

        if (temp->left == NULL) {
            temp->left = newNode;
            return root;
        } else {
            queue[rear++] = temp->left;
        }

        if (temp->right == NULL) {
            temp->right = newNode;
            return root;
        } else {
            queue[rear++] = temp->right;
        }
    }
    return root;
}

void levelOrder(struct Node* root) {
    if (root == NULL)
        return;

    struct Node* queue[100];
    int front = 0, rear = 0;
    queue[rear++] = root;

    while (front < rear) {
        struct Node* temp = queue[front++];
        printf("%d ", temp->data);
        if (temp->left != NULL)
            queue[rear++] = temp->left;
        if (temp->right != NULL)
            queue[rear++] = temp->right;
    }
}

int main() {
    struct Node* root = NULL;
    int n, val;

    printf("Enter number of nodes to insert: ");
    scanf("%d", &n);

    printf("Enter %d values:\n", n);
    for (int i = 0; i < n; i++) {
        scanf("%d", &val);
        root = insert(root, val);
    }

    printf("Binary Tree (Level Order): ");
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

struct Node* createNode(int val) {
    struct Node* n = (struct Node*)malloc(sizeof(struct Node));
    n->data = val;
    n->left = n->right = NULL;
    return n;
}

struct Node* createTree() {
    int val;
    printf("Enter value (-1 for NULL): ");
    scanf("%d", &val);
    if (val == -1)
        return NULL;

    struct Node* root = createNode(val);
    printf("Left child of %d:\n", val);
    root->left = createTree();
    printf("Right child of %d:\n", val);
    root->right = createTree();
    return root;
}

void inorder(struct Node* root) {
    if (root == NULL)
        return;
    inorder(root->left);
    printf("%d ", root->data);
    inorder(root->right);
}

int main() {
    struct Node* root = createTree();

    printf("\nInorder Traversal: ");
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

struct Node* createNode(int val) {
    struct Node* n = (struct Node*)malloc(sizeof(struct Node));
    n->data = val;
    n->left = n->right = NULL;
    return n;
}

struct Node* createTree() {
    int val;
    printf("Enter value (-1 for NULL): ");
    scanf("%d", &val);
    if (val == -1)
        return NULL;

    struct Node* root = createNode(val);
    printf("Left child of %d:\n", val);
    root->left = createTree();
    printf("Right child of %d:\n", val);
    root->right = createTree();
    return root;
}

void preorder(struct Node* root) {
    if (root == NULL)
        return;
    printf("%d ", root->data);
    preorder(root->left);
    preorder(root->right);
}

int main() {
    struct Node* root = createTree();

    printf("\nPreorder Traversal: ");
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

struct Node* createNode(int val) {
    struct Node* n = (struct Node*)malloc(sizeof(struct Node));
    n->data = val;
    n->left = n->right = NULL;
    return n;
}

struct Node* createTree() {
    int val;
    printf("Enter value (-1 for NULL): ");
    scanf("%d", &val);
    if (val == -1)
        return NULL;

    struct Node* root = createNode(val);
    printf("Left child of %d:\n", val);
    root->left = createTree();
    printf("Right child of %d:\n", val);
    root->right = createTree();
    return root;
}

void postorder(struct Node* root) {
    if (root == NULL)
        return;
    postorder(root->left);
    postorder(root->right);
    printf("%d ", root->data);
}

int main() {
    struct Node* root = createTree();

    printf("\nPostorder Traversal: ");
    postorder(root);
    printf("\n");

    return 0;
}
`.trim(),
      },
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

struct Node* createNode(int val) {
    struct Node* n = (struct Node*)malloc(sizeof(struct Node));
    n->data = val;
    n->left = n->right = NULL;
    return n;
}

struct Node* createTree() {
    int val;
    printf("Enter value (-1 for NULL): ");
    scanf("%d", &val);
    if (val == -1)
        return NULL;

    struct Node* root = createNode(val);
    printf("Left child of %d:\n", val);
    root->left = createTree();
    printf("Right child of %d:\n", val);
    root->right = createTree();
    return root;
}

struct Node* insert(struct Node* root, int val) {
    struct Node* newNode = createNode(val);
    if (root == NULL)
        return newNode;

    struct Node* queue[100];
    int front = 0, rear = 0;
    queue[rear++] = root;

    while (front < rear) {
        struct Node* temp = queue[front++];
        if (temp->left == NULL) {
            temp->left = newNode;
            return root;
        } else {
            queue[rear++] = temp->left;
        }
        if (temp->right == NULL) {
            temp->right = newNode;
            return root;
        } else {
            queue[rear++] = temp->right;
        }
    }
    return root;
}

void inorder(struct Node* root) {
    if (root == NULL) return;
    inorder(root->left);
    printf("%d ", root->data);
    inorder(root->right);
}

void preorder(struct Node* root) {
    if (root == NULL) return;
    printf("%d ", root->data);
    preorder(root->left);
    preorder(root->right);
}

void postorder(struct Node* root) {
    if (root == NULL) return;
    postorder(root->left);
    postorder(root->right);
    printf("%d ", root->data);
}

int main() {
    struct Node* root = NULL;
    int choice, val;

    while (1) {
        printf("\n1. Create Tree\n2. Insert Node\n3. Inorder\n4. Preorder\n5. Postorder\n6. Exit\n");
        printf("Enter choice: ");
        scanf("%d", &choice);

        switch (choice) {
            case 1:
                root = createTree();
                break;
            case 2:
                printf("Enter value to insert: ");
                scanf("%d", &val);
                root = insert(root, val);
                break;
            case 3:
                printf("Inorder: ");
                inorder(root);
                printf("\n");
                break;
            case 4:
                printf("Preorder: ");
                preorder(root);
                printf("\n");
                break;
            case 5:
                printf("Postorder: ");
                postorder(root);
                printf("\n");
                break;
            case 6:
                return 0;
            default:
                printf("Invalid choice\n");
        }
    }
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

struct Node* createNode(int val) {
    struct Node* n = (struct Node*)malloc(sizeof(struct Node));
    n->data = val;
    n->left = n->right = NULL;
    return n;
}

struct Node* insert(struct Node* root, int val) {
    if (root == NULL)
        return createNode(val);
    if (val < root->data)
        root->left = insert(root->left, val);
    else if (val > root->data)
        root->right = insert(root->right, val);
    return root;
}

void inorderIterative(struct Node* root) {
    struct Node* stack[100];
    int top = -1;
    struct Node* curr = root;

    while (curr != NULL || top != -1) {
        while (curr != NULL) {
            stack[++top] = curr;
            curr = curr->left;
        }
        curr = stack[top--];
        printf("%d ", curr->data);
        curr = curr->right;
    }
}

int main() {
    struct Node* root = NULL;
    int n, val;

    printf("Enter number of nodes: ");
    scanf("%d", &n);

    printf("Enter %d values:\n", n);
    for (int i = 0; i < n; i++) {
        scanf("%d", &val);
        root = insert(root, val);
    }

    printf("Iterative Inorder Traversal: ");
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

struct Node* createNode(int val) {
    struct Node* n = (struct Node*)malloc(sizeof(struct Node));
    n->data = val;
    n->left = n->right = NULL;
    return n;
}

struct Node* insert(struct Node* root, int val) {
    if (root == NULL)
        return createNode(val);
    if (val < root->data)
        root->left = insert(root->left, val);
    else if (val > root->data)
        root->right = insert(root->right, val);
    return root;
}

void preorderIterative(struct Node* root) {
    if (root == NULL)
        return;

    struct Node* stack[100];
    int top = -1;
    stack[++top] = root;

    while (top != -1) {
        struct Node* curr = stack[top--];
        printf("%d ", curr->data);

        if (curr->right != NULL)
            stack[++top] = curr->right;
        if (curr->left != NULL)
            stack[++top] = curr->left;
    }
}

int main() {
    struct Node* root = NULL;
    int n, val;

    printf("Enter number of nodes: ");
    scanf("%d", &n);

    printf("Enter %d values:\n", n);
    for (int i = 0; i < n; i++) {
        scanf("%d", &val);
        root = insert(root, val);
    }

    printf("Iterative Preorder Traversal: ");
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

struct Node* createNode(int val) {
    struct Node* n = (struct Node*)malloc(sizeof(struct Node));
    n->data = val;
    n->left = n->right = NULL;
    return n;
}

struct Node* insert(struct Node* root, int val) {
    if (root == NULL)
        return createNode(val);
    if (val < root->data)
        root->left = insert(root->left, val);
    else if (val > root->data)
        root->right = insert(root->right, val);
    return root;
}

void postorderIterative(struct Node* root) {
    if (root == NULL)
        return;

    struct Node *s1[100], *s2[100];
    int top1 = -1, top2 = -1;
    s1[++top1] = root;

    while (top1 != -1) {
        struct Node* curr = s1[top1--];
        s2[++top2] = curr;

        if (curr->left != NULL)
            s1[++top1] = curr->left;
        if (curr->right != NULL)
            s1[++top1] = curr->right;
    }

    while (top2 != -1) {
        printf("%d ", s2[top2--]->data);
    }
}

int main() {
    struct Node* root = NULL;
    int n, val;

    printf("Enter number of nodes: ");
    scanf("%d", &n);

    printf("Enter %d values:\n", n);
    for (int i = 0; i < n; i++) {
        scanf("%d", &val);
        root = insert(root, val);
    }

    printf("Iterative Postorder Traversal: ");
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

struct Node* createNode(int val) {
    struct Node* n = (struct Node*)malloc(sizeof(struct Node));
    n->data = val;
    n->left = n->right = NULL;
    return n;
}

struct Node* insert(struct Node* root, int val) {
    if (root == NULL)
        return createNode(val);
    if (val < root->data)
        root->left = insert(root->left, val);
    else if (val > root->data)
        root->right = insert(root->right, val);
    return root;
}

void spiralOrder(struct Node* root) {
    if (root == NULL)
        return;

    struct Node *s1[100], *s2[100];
    int top1 = -1, top2 = -1;
    s1[++top1] = root;

    while (top1 != -1 || top2 != -1) {
        while (top1 != -1) {
            struct Node* temp = s1[top1--];
            printf("%d ", temp->data);
            if (temp->left != NULL)
                s2[++top2] = temp->left;
            if (temp->right != NULL)
                s2[++top2] = temp->right;
        }
        while (top2 != -1) {
            struct Node* temp = s2[top2--];
            printf("%d ", temp->data);
            if (temp->right != NULL)
                s1[++top1] = temp->right;
            if (temp->left != NULL)
                s1[++top1] = temp->left;
        }
    }
}

int main() {
    struct Node* root = NULL;
    int n, val;

    printf("Enter number of nodes: ");
    scanf("%d", &n);

    printf("Enter %d values:\n", n);
    for (int i = 0; i < n; i++) {
        scanf("%d", &val);
        root = insert(root, val);
    }

    printf("Spiral Order Traversal: ");
    spiralOrder(root);
    printf("\n");

    return 0;
}
`.trim(),
      },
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

struct Node* createNode(int val) {
    struct Node* n = (struct Node*)malloc(sizeof(struct Node));
    n->data = val;
    n->left = n->right = NULL;
    return n;
}

struct Node* insert(struct Node* root, int val) {
    if (root == NULL)
        return createNode(val);
    if (val < root->data)
        root->left = insert(root->left, val);
    else if (val > root->data)
        root->right = insert(root->right, val);
    return root;
}

void inorder(struct Node* root) {
    struct Node* stack[100];
    int top = -1;
    struct Node* curr = root;

    while (curr != NULL || top != -1) {
        while (curr != NULL) {
            stack[++top] = curr;
            curr = curr->left;
        }
        curr = stack[top--];
        printf("%d ", curr->data);
        curr = curr->right;
    }
}

void preorder(struct Node* root) {
    if (root == NULL) return;
    struct Node* stack[100];
    int top = -1;
    stack[++top] = root;

    while (top != -1) {
        struct Node* curr = stack[top--];
        printf("%d ", curr->data);
        if (curr->right != NULL) stack[++top] = curr->right;
        if (curr->left != NULL) stack[++top] = curr->left;
    }
}

void postorder(struct Node* root) {
    if (root == NULL) return;
    struct Node *s1[100], *s2[100];
    int top1 = -1, top2 = -1;
    s1[++top1] = root;

    while (top1 != -1) {
        struct Node* curr = s1[top1--];
        s2[++top2] = curr;
        if (curr->left != NULL) s1[++top1] = curr->left;
        if (curr->right != NULL) s1[++top1] = curr->right;
    }
    while (top2 != -1) {
        printf("%d ", s2[top2--]->data);
    }
}

void spiralOrder(struct Node* root) {
    if (root == NULL) return;
    struct Node *s1[100], *s2[100];
    int top1 = -1, top2 = -1;
    s1[++top1] = root;

    while (top1 != -1 || top2 != -1) {
        while (top1 != -1) {
            struct Node* temp = s1[top1--];
            printf("%d ", temp->data);
            if (temp->left != NULL) s2[++top2] = temp->left;
            if (temp->right != NULL) s2[++top2] = temp->right;
        }
        while (top2 != -1) {
            struct Node* temp = s2[top2--];
            printf("%d ", temp->data);
            if (temp->right != NULL) s1[++top1] = temp->right;
            if (temp->left != NULL) s1[++top1] = temp->left;
        }
    }
}

int main() {
    struct Node* root = NULL;
    int n, val, choice;

    printf("Enter number of nodes to build BST: ");
    scanf("%d", &n);
    printf("Enter %d values:\n", n);
    for (int i = 0; i < n; i++) {
        scanf("%d", &val);
        root = insert(root, val);
    }

    while (1) {
        printf("\n1. Inorder\n2. Preorder\n3. Postorder\n4. Spiral Order\n5. Exit\n");
        printf("Enter choice: ");
        scanf("%d", &choice);

        switch (choice) {
            case 1:
                printf("Inorder: ");
                inorder(root);
                printf("\n");
                break;
            case 2:
                printf("Preorder: ");
                preorder(root);
                printf("\n");
                break;
            case 3:
                printf("Postorder: ");
                postorder(root);
                printf("\n");
                break;
            case 4:
                printf("Spiral Order: ");
                spiralOrder(root);
                printf("\n");
                break;
            case 5:
                return 0;
            default:
                printf("Invalid choice\n");
        }
    }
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

struct Node* createNode(int val) {
    struct Node* n = (struct Node*)malloc(sizeof(struct Node));
    n->data = val;
    n->left = n->right = NULL;
    return n;
}

struct Node* insert(struct Node* root, int val) {
    if (root == NULL)
        return createNode(val);
    if (val < root->data)
        root->left = insert(root->left, val);
    else if (val > root->data)
        root->right = insert(root->right, val);
    return root;
}

void inorder(struct Node* root) {
    if (root == NULL)
        return;
    inorder(root->left);
    printf("%d ", root->data);
    inorder(root->right);
}

int main() {
    struct Node* root = NULL;
    int n, val;

    printf("Enter number of nodes: ");
    scanf("%d", &n);

    printf("Enter %d elements:\n", n);
    for (int i = 0; i < n; i++) {
        scanf("%d", &val);
        root = insert(root, val);
    }

    printf("BST created (Inorder): ");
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

struct Node* createNode(int val) {
    struct Node* n = (struct Node*)malloc(sizeof(struct Node));
    n->data = val;
    n->left = n->right = NULL;
    return n;
}

struct Node* insert(struct Node* root, int val) {
    if (root == NULL)
        return createNode(val);
    if (val < root->data)
        root->left = insert(root->left, val);
    else if (val > root->data)
        root->right = insert(root->right, val);
    return root;
}

void inorder(struct Node* root) {
    if (root == NULL)
        return;
    inorder(root->left);
    printf("%d ", root->data);
    inorder(root->right);
}

int main() {
    struct Node* root = NULL;
    int n, val;

    printf("Enter initial number of nodes: ");
    scanf("%d", &n);
    printf("Enter %d values:\n", n);
    for (int i = 0; i < n; i++) {
        scanf("%d", &val);
        root = insert(root, val);
    }

    printf("Enter value to insert: ");
    scanf("%d", &val);
    root = insert(root, val);

    printf("BST after insertion (Inorder): ");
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

struct Node* createNode(int val) {
    struct Node* n = (struct Node*)malloc(sizeof(struct Node));
    n->data = val;
    n->left = n->right = NULL;
    return n;
}

struct Node* insert(struct Node* root, int val) {
    if (root == NULL)
        return createNode(val);
    if (val < root->data)
        root->left = insert(root->left, val);
    else if (val > root->data)
        root->right = insert(root->right, val);
    return root;
}

struct Node* findMin(struct Node* root) {
    while (root->left != NULL)
        root = root->left;
    return root;
}

struct Node* deleteNode(struct Node* root, int key) {
    if (root == NULL)
        return NULL;

    if (key < root->data) {
        root->left = deleteNode(root->left, key);
    } else if (key > root->data) {
        root->right = deleteNode(root->right, key);
    } else {
        if (root->left == NULL) {
            struct Node* temp = root->right;
            free(root);
            return temp;
        } else if (root->right == NULL) {
            struct Node* temp = root->left;
            free(root);
            return temp;
        }
        struct Node* temp = findMin(root->right);
        root->data = temp->data;
        root->right = deleteNode(root->right, temp->data);
    }
    return root;
}

void inorder(struct Node* root) {
    if (root == NULL)
        return;
    inorder(root->left);
    printf("%d ", root->data);
    inorder(root->right);
}

int main() {
    struct Node* root = NULL;
    int n, val, key;

    printf("Enter number of nodes: ");
    scanf("%d", &n);
    printf("Enter %d values:\n", n);
    for (int i = 0; i < n; i++) {
        scanf("%d", &val);
        root = insert(root, val);
    }

    printf("Enter key to delete: ");
    scanf("%d", &key);
    root = deleteNode(root, key);

    printf("BST after deletion (Inorder): ");
    inorder(root);
    printf("\n");

    return 0;
}
`.trim(),
      },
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

struct Node* createNode(int val) {
    struct Node* n = (struct Node*)malloc(sizeof(struct Node));
    n->data = val;
    n->left = n->right = NULL;
    return n;
}

struct Node* insert(struct Node* root, int val) {
    if (root == NULL)
        return createNode(val);
    if (val < root->data)
        root->left = insert(root->left, val);
    else if (val > root->data)
        root->right = insert(root->right, val);
    return root;
}

struct Node* findMin(struct Node* root) {
    while (root->left != NULL)
        root = root->left;
    return root;
}

struct Node* deleteNode(struct Node* root, int key) {
    if (root == NULL)
        return NULL;

    if (key < root->data) {
        root->left = deleteNode(root->left, key);
    } else if (key > root->data) {
        root->right = deleteNode(root->right, key);
    } else {
        if (root->left == NULL) {
            struct Node* temp = root->right;
            free(root);
            return temp;
        } else if (root->right == NULL) {
            struct Node* temp = root->left;
            free(root);
            return temp;
        }
        struct Node* temp = findMin(root->right);
        root->data = temp->data;
        root->right = deleteNode(root->right, temp->data);
    }
    return root;
}

void inorder(struct Node* root) {
    if (root == NULL) return;
    inorder(root->left);
    printf("%d ", root->data);
    inorder(root->right);
}

int main() {
    struct Node* root = NULL;
    int choice, n, val;

    while (1) {
        printf("\n1. Create BST\n2. Insert\n3. Delete\n4. Display (Inorder)\n5. Exit\n");
        printf("Enter choice: ");
        scanf("%d", &choice);

        switch (choice) {
            case 1:
                root = NULL;
                printf("Enter number of nodes: ");
                scanf("%d", &n);
                printf("Enter %d values:\n", n);
                for (int i = 0; i < n; i++) {
                    scanf("%d", &val);
                    root = insert(root, val);
                }
                break;
            case 2:
                printf("Enter value to insert: ");
                scanf("%d", &val);
                root = insert(root, val);
                break;
            case 3:
                printf("Enter value to delete: ");
                scanf("%d", &val);
                root = deleteNode(root, val);
                break;
            case 4:
                printf("BST (Inorder): ");
                inorder(root);
                printf("\n");
                break;
            case 5:
                return 0;
            default:
                printf("Invalid choice\n");
        }
    }
}
`.trim(),
      },
    ],
  },
];
