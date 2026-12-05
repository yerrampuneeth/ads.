import { LabQuestion } from './types';

export const SORT_SEARCH_QUESTIONS: LabQuestion[] = [
  {
    id: 4,
    title: 'Heap Sort',
    operations: [
      {
        id: 'heap-sort',
        label: 'Complete Code',
        filename: 'heap_sort.c',
        code: String.raw`
#include <stdio.h>

void heapify(int a[], int n, int i) {
    int largest = i;
    int left = 2 * i + 1;
    int right = 2 * i + 2;
    int temp;

    if (left < n && a[left] > a[largest]) largest = left;
    if (right < n && a[right] > a[largest]) largest = right;

    if (largest != i) {
        temp = a[i]; a[i] = a[largest]; a[largest] = temp;
        heapify(a, n, largest);
    }
}

void heapSort(int a[], int n) {
    int i, temp;
    for (i = n / 2 - 1; i >= 0; i--)
        heapify(a, n, i);

    for (i = n - 1; i > 0; i--) {
        temp = a[0]; a[0] = a[i]; a[i] = temp;
        heapify(a, i, 0);
    }
}

int main(void) {
    int a[1000], n, i;
    printf("Enter number of elements: ");
    scanf("%d", &n);
    printf("Enter elements: ");
    for (i = 0; i < n; i++) scanf("%d", &a[i]);

    heapSort(a, n);

    printf("Sorted array: ");
    for (i = 0; i < n; i++) printf("%d ", a[i]);
    printf("\n");
    return 0;
}
`.trim(),
      },
    ],
  },
  {
    id: 5,
    title: 'Quick Sort',
    operations: [
      {
        id: 'quick-sort',
        label: 'Complete Code',
        filename: 'quick_sort.c',
        code: String.raw`
#include <stdio.h>

void swap(int *x, int *y) {
    int temp = *x; *x = *y; *y = temp;
}

int partition(int a[], int low, int high) {
    int pivot = a[high];
    int i = low - 1, j;

    for (j = low; j < high; j++) {
        if (a[j] <= pivot) {
            i++;
            swap(&a[i], &a[j]);
        }
    }
    swap(&a[i + 1], &a[high]);
    return i + 1;
}

void quickSort(int a[], int low, int high) {
    if (low < high) {
        int p = partition(a, low, high);
        quickSort(a, low, p - 1);
        quickSort(a, p + 1, high);
    }
}

int main(void) {
    int a[1000], n, i;
    printf("Enter number of elements: ");
    scanf("%d", &n);
    printf("Enter elements: ");
    for (i = 0; i < n; i++) scanf("%d", &a[i]);

    quickSort(a, 0, n - 1);

    printf("Sorted array: ");
    for (i = 0; i < n; i++) printf("%d ", a[i]);
    printf("\n");
    return 0;
}
`.trim(),
      },
    ],
  },
  {
    id: 6,
    title: 'Merge Sort',
    operations: [
      {
        id: 'merge-sort',
        label: 'Complete Code',
        filename: 'merge_sort.c',
        code: String.raw`
#include <stdio.h>

void merge(int a[], int low, int mid, int high) {
    int temp[1000];
    int i = low, j = mid + 1, k = 0;

    while (i <= mid && j <= high) {
        if (a[i] <= a[j]) temp[k++] = a[i++];
        else temp[k++] = a[j++];
    }
    while (i <= mid) temp[k++] = a[i++];
    while (j <= high) temp[k++] = a[j++];

    for (i = low, k = 0; i <= high; i++, k++)
        a[i] = temp[k];
}

void mergeSort(int a[], int low, int high) {
    if (low < high) {
        int mid = low + (high - low) / 2;
        mergeSort(a, low, mid);
        mergeSort(a, mid + 1, high);
        merge(a, low, mid, high);
    }
}

int main(void) {
    int a[1000], n, i;
    printf("Enter number of elements (max 1000): ");
    scanf("%d", &n);
    printf("Enter elements: ");
    for (i = 0; i < n; i++) scanf("%d", &a[i]);

    mergeSort(a, 0, n - 1);

    printf("Sorted array: ");
    for (i = 0; i < n; i++) printf("%d ", a[i]);
    printf("\n");
    return 0;
}
`.trim(),
      },
    ],
  },
  {
    id: 7,
    title: 'Bitonic Generator Sort',
    operations: [
      {
        id: 'bitonic-sort',
        label: 'Complete Code',
        filename: 'bitonic_sort.c',
        code: String.raw`
#include <stdio.h>

void compareAndSwap(int a[], int i, int j, int ascending) {
    if ((ascending && a[i] > a[j]) || (!ascending && a[i] < a[j])) {
        int temp = a[i]; a[i] = a[j]; a[j] = temp;
    }
}

void bitonicMerge(int a[], int low, int count, int ascending) {
    if (count > 1) {
        int k = count / 2, i;
        for (i = low; i < low + k; i++)
            compareAndSwap(a, i, i + k, ascending);
        bitonicMerge(a, low, k, ascending);
        bitonicMerge(a, low + k, k, ascending);
    }
}

void bitonicSort(int a[], int low, int count, int ascending) {
    if (count > 1) {
        int k = count / 2;
        bitonicSort(a, low, k, 1);
        bitonicSort(a, low + k, k, 0);
        bitonicMerge(a, low, count, ascending);
    }
}

int isPowerOfTwo(int n) {
    return n > 0 && (n & (n - 1)) == 0;
}

int main(void) {
    int a[1024], n, i;
    printf("Enter number of elements (power of 2, max 1024): ");
    scanf("%d", &n);

    if (!isPowerOfTwo(n) || n > 1024) {
        printf("Invalid size. Number of elements must be a power of 2.\n");
        return 1;
    }

    printf("Enter elements: ");
    for (i = 0; i < n; i++) scanf("%d", &a[i]);

    bitonicSort(a, 0, n, 1);

    printf("Sorted array: ");
    for (i = 0; i < n; i++) printf("%d ", a[i]);
    printf("\n");
    return 0;
}
`.trim(),
      },
    ],
  },
  {
    id: 8,
    title: 'Fibonacci Search',
    operations: [
      {
        id: 'fibonacci-search',
        label: 'Complete Code',
        filename: 'fibonacci_search.c',
        code: String.raw`
#include <stdio.h>

int fibonacciSearch(int a[], int n, int key) {
    int fib2 = 0, fib1 = 1, fib = fib1 + fib2;
    int offset = -1;

    while (fib < n) {
        fib2 = fib1;
        fib1 = fib;
        fib = fib1 + fib2;
    }

    while (fib > 1) {
        int i = offset + fib2;
        if (i >= n) i = n - 1;

        if (a[i] < key) {
            fib = fib1;
            fib1 = fib2;
            fib2 = fib - fib1;
            offset = i;
        } else if (a[i] > key) {
            fib = fib2;
            fib1 = fib1 - fib2;
            fib2 = fib - fib1;
        } else {
            return i;
        }
    }

    if (fib1 && offset + 1 < n && a[offset + 1] == key)
        return offset + 1;
    return -1;
}

int main(void) {
    int a[1000], n, key, i, result;
    printf("Enter number of elements: ");
    scanf("%d", &n);
    printf("Enter sorted elements in ascending order: ");
    for (i = 0; i < n; i++) scanf("%d", &a[i]);
    printf("Enter element to search: ");
    scanf("%d", &key);

    result = fibonacciSearch(a, n, key);
    if (result == -1) printf("Element not found.\n");
    else printf("Element found at position %d.\n", result + 1);
    return 0;
}
`.trim(),
      },
    ],
  },
  {
    id: 9,
    title: 'Interpolation Search',
    operations: [
      {
        id: 'interpolation-search',
        label: 'Complete Code',
        filename: 'interpolation_search.c',
        code: String.raw`
#include <stdio.h>

int interpolationSearch(int a[], int n, int key) {
    int low = 0, high = n - 1;

    while (low <= high && key >= a[low] && key <= a[high]) {
        if (a[low] == a[high]) {
            if (a[low] == key) return low;
            return -1;
        }

        int pos = low + (int)(((double)(high - low) /
                  (a[high] - a[low])) * (key - a[low]));

        if (a[pos] == key) return pos;
        if (a[pos] < key) low = pos + 1;
        else high = pos - 1;
    }
    return -1;
}

int main(void) {
    int a[1000], n, key, i, result;
    printf("Enter number of elements: ");
    scanf("%d", &n);
    printf("Enter sorted elements in ascending order: ");
    for (i = 0; i < n; i++) scanf("%d", &a[i]);
    printf("Enter element to search: ");
    scanf("%d", &key);

    result = interpolationSearch(a, n, key);
    if (result == -1) printf("Element not found.\n");
    else printf("Element found at position %d.\n", result + 1);
    return 0;
}
`.trim(),
      },
    ],
  },
];
