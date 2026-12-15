#include<iostream>
#include<string>
#include<vector>
#include<algorithm>
using namespace std;

struct Matrix {
    int row1[3];
    int row2[3];
    int row3[3];
}

void printMatrix(Matrix m){
    for (int i = 0; i < 3; i++){
        cout << row1[i] << " ";
    }
    cout << endl;
    for (int i = 0; i < 3; i++){
        cout << row2[i] << " ";
    }
    cout << endl;
    for (int i = 0; i < 3; i++){
        cout << row3[i] << " ";
    }
    cout << endl;
}

Matrix add(Matrix m1, Matrix m2){
    Matrix result;
    for (int i = 0; i < 3; i++) {
        result.row1[i] = m1.row1[i] + m2.row1[i];
        result.row2[i] = m1.row2[i] + m2.row2[i];
        result.row3[i] = m1.row3[i] + m2.row3[i];
    }
    return result;
}

Matrix sum(Matrix mats[], int size) {
    Matrix result = mats[0];
    for (int i = 1; i < size; i++)
        result = add(result, mats[i]);
    return result;
}

int main() {
    Matrix m1 = {{1,2,3}, {4,5,6}, {7,8,9}};
    Matrix m2 = {{9,8,7}, {6,5,4}, {3,2,1}};

    cout << "m1:" << endl;
    printMatrix(m1);

    cout << "m2:" << endl;
    printMatrix(m2);

    cout << "m1 + m2:" << endl;
    printMatrix(add(m1, m2));

    Matrix mats[] = {m1, m2};
    cout << "sum:" << endl;
    printMatrix(sum(mats, 2));

    return 0;
}