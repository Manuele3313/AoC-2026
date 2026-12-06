import { readFileSync } from "node:fs";

const input = readFileSync("inputs/day3.txt", "utf8");

const MapOfTrees : string[][] = [];

let row = 0;
for (const line of input.split("\n")) {
    let column = 0;
    MapOfTrees[row] = [];
    for (const char of line) {
        MapOfTrees[row][column] = char;
        column++;
    }
    row++;
    column = 0;
}

let squaresCount : number = 0;
let rotatedSquaresCount : number = 0;
for (let i = 0; i < MapOfTrees.length; i++) {
    for (let j = 0; j < MapOfTrees[i].length; j++) {
        if (MapOfTrees[i][j] === "#") {
            for (const indexOfTreeInTheSameRow of findIndexesOfTreesInTheSameRow(i, j)) {
                if (checkForSquareFromTwoPoints(i, j, indexOfTreeInTheSameRow)) {
                    squaresCount++;
                } 
            }
            
            let vectors = findAllTreesVector(i, j);
            for (const vector of vectors) {
                let secondTreeRow = i + vector.row;
                let secondTreeColumn = j + vector.column;
                let ortogonalVector = findOrtogonalVector(vector);
                let thirdTreeRow = secondTreeRow + ortogonalVector.row;
                let thirdTreeColumn = secondTreeColumn + ortogonalVector.column;
                let fourthTreeRow = i + ortogonalVector.row;
                let fourthTreeColumn = j + ortogonalVector.column;
                if (thirdTreeRow < MapOfTrees.length && thirdTreeRow >= 0 && 
                    thirdTreeColumn < MapOfTrees[thirdTreeRow].length && thirdTreeColumn >= 0 &&
                    fourthTreeRow < MapOfTrees.length && fourthTreeRow >= 0 &&
                    fourthTreeColumn < MapOfTrees[fourthTreeRow].length && fourthTreeColumn >= 0) {
                        if (MapOfTrees[secondTreeRow][secondTreeColumn] === "#" &&
                            MapOfTrees[thirdTreeRow][thirdTreeColumn] === "#" &&
                            MapOfTrees[fourthTreeRow][fourthTreeColumn] === "#") {
                                console.log(`First tree: (${i}, ${j}), Second tree: (${secondTreeRow}, ${secondTreeColumn}), Third tree: (${thirdTreeRow}, ${thirdTreeColumn}), Fourth tree: (${fourthTreeRow}, ${fourthTreeColumn})`);
                                rotatedSquaresCount++;
                        }
                }  
            }
        }
    }
}
console.log(`Count of squares: ${squaresCount}`);
console.log(`Count of rotated squares: ${rotatedSquaresCount}`);


function findIndexesOfTreesInTheSameRow(row: number, column: number): number[] {
    const indices: number[] = [];
    for (let i = column+1; i < MapOfTrees[row].length; i++) {
        if (MapOfTrees[row][i] === "#") {
            indices.push(i);
        }
    } 
    return indices;
}

function checkForSquareFromTwoPoints(row: number, column: number, indexOfTreeInTheSameRow: number): boolean {
    const distanceBetweenTrees : number = Math.abs(column - indexOfTreeInTheSameRow);
    let squareRow : number = row + distanceBetweenTrees;
    if (squareRow >= MapOfTrees.length || squareRow < 0) {
        return false;
    }
    if (MapOfTrees[squareRow][column] === "#" && MapOfTrees[squareRow][indexOfTreeInTheSameRow] === "#") {
        return true;
    }
    return false;
}

function findTreesVector(startRow: number, startColumn: number): {row: number, column: number} {
    for (let i = startRow; i < MapOfTrees.length; i++) {
        for (let j = startColumn+1; j < MapOfTrees[i].length; j++) {
            if (MapOfTrees[i][j] === "#") {
                return {row: i - startRow, column: j - startColumn};
            }
        }
    }
    return {row: -1, column: -1};
}

function findAllTreesVector(startRow: number, startColumn: number): {row: number, column: number}[] {
    const vectors: {row: number, column: number}[] = [];
    for (let i = startRow; i < MapOfTrees.length; i++) {
        for (let j = startColumn+1; j < MapOfTrees[i].length; j++) {
            if (MapOfTrees[i][j] === "#") {
                vectors.push({row: i - startRow, column: j - startColumn});
            }
        }
    }
    return vectors;
}

function findOrtogonalVector(vector: {row: number, column: number}): {row: number, column: number} {
    return {row: -vector.column, column: vector.row};
}