#include <stdio.h>

int main(void) {
    FILE *input = fopen("inputs/day4.txt", "r");
    if (input == NULL) {
        fprintf(stderr, "Error opening file\n");
        return 1;
    }

    char line[256];
    while (fgets(line, sizeof line, input) != NULL) {
        printf("%s", line);
    }

    fclose(input);
    return 0;
}
