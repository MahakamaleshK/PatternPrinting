// 1. Square Hollow Pattern
function pattern1_SquareHollow(n) {
    let str = "";
    for (let i = 1; i <= n; i++) {
        for (let j = 1; j <= n; j++){
        str += (i === 1 || j === 1 || i === n || j === n) ? "* " : "  ";
        }
        str += "\n";
    }
    return str;
}

// 2. Number Triangle
function pattern2_NumberTriangle(n) {
    let str = "";
    for (let i = 1; i <= n; i++) {
        for (let s = 1; s <= n - i; s++) {
        str += " ";
        }
        for (let j = 1; j <= i; j++) {
        str += i + " ";
        }
        str += "\n";
    }
    return str;
}

// 3. Number Increasing Pyramid
function pattern3_NumberIncreasingPyramid(n) {
    let str = "";
    for (let i = 1; i <= n; i++) {
        for (let j = 1; j <= i; j++) {
        str += j + " ";
        }
        str += "\n";
    }
    return str;
}

// 4. Number Increasing Reverse Pyramid
function pattern4_NumberIncreasingReverse(n) {
    let str = "";
    for (let i = n; i >= 1; i--) {
        for (let j = 1; j <= i; j++) {
            str += j + " ";
        }
        str += "\n";
    }
    return str;
}

// 5. Number Changing Pyramid
function pattern5_NumberChangingPyramid(n) {
    let str = "";
    let num = 1;
    for (let i = 1; i <= n; i++) {
        for (let j = 1; j <= i; j++) {
            str += num++ + " ";
        }
        str += "\n";
    }
    return str;
}

// 6. Zero-One Triangle
function pattern6_ZeroOneTriangle(n) {
    let str = "";
    for (let i = 1; i <= n; i++) {
        for (let j = 1; j <= i; j++) {
            str += ((i + j) % 2 === 0 ? "1 " : "0 ");
        }
        str += "\n";
    }
    return str;
}

// 7. Palindrome Triangle
function pattern7_PalindromeTriangle(n) {
    let str = "";
    for (let i = 1; i <= n; i++) {
        for (let s = 1; s <= n - i; s++) {
            str += "  ";
        }
        for (let j = i; j >= 1; j--) {
            str += j + " ";
        }
        for (let j = 2; j <= i; j++) {
            str += j + " ";
        }
        str += "\n";
    }
    return str;
}

// 8. Rhombus Pattern
function pattern8_Rhombus(n) {
    let str = "";
    for (let i = 1; i <= n; i++) {
        for (let s = 1; s <= i - 1; s++) {
            str += " ";
        }
        for (let j = 1; j <= n; j++) {
            str += "* ";
        }
        str += "\n";
    }
    return str;
}

// 9. Diamond Pattern
function pattern9_Diamond(n) {
    let str = "";
    for (let i = 1; i <= n; i++) {
        for (let s = 1; s <= n - i; s++) {
            str += " ";
        }
        for (let j = 1; j <= i; j++) {
            str += "* ";
        }
        str += "\n";
    }
    for (let i = n - 1; i >= 1; i--) {
        for (let s = 1; s <= n - i; s++) {
            str += " ";
        }
        for (let j = 1; j <= i; j++) {
            str += "* ";
        }
        str += "\n";
    }
    return str;
}

// 10. Butterfly Pattern
function pattern10_Butterfly(n) {
    let str = "";
    for (let i = 1; i <= n; i++) {
        for (let j = 1; j <= i; j++) {
            str += "* ";
        }
        for (let s = 1; s <= 2 * (n - i); s++) {
            str += "  ";
        }
        for (let j = 1; j <= i; j++) {
            str += "* ";
        }
        str += "\n";
    }
    for (let i = (n - 1); i >= 1; i--) {
        for (let j = 1; j <= i; j++) {
            str += "* ";
        }
        for (let s = 1; s <= 2 * (n - i); s++) {
            str += "  ";
        }
        for (let j = 1; j <= i; j++) {
            str += "* ";
        }
        str += "\n";
    }
    return str;
}

// 11. Square Fill Pattern
function pattern11_SquareFill(n) {
    let str = "";
    for (let i = 1; i <= n; i++) {
        for (let j = 1; j <= n; j++) {
            str += "* ";
        }
        str += "\n";
    }
    return str;
}

// 12. Right Half Pyramid
function pattern12_RightHalfPyramid(n) {
    let str = "";
    for (let i = 1; i <= n; i++) {
        for (let j = 1; j <= i; j++) {
            str += "* ";
        }
        str += "\n";
    }
    return str;
}

// 13. Reverse Right Half Pyramid
function pattern13_ReverseRightHalf(n) {
    let str = "";
    for (let i = n; i >= 1; i--) {
        for (let j = 1; j <= i; j++) {
            str += "* ";
        }
        str += "\n";
    }
    return str;
}

// 14. Left Half Pyramid
function pattern14_LeftHalfPyramid(n) {
    let str = "";
    for (let i = 1; i <= n; i++) {
        for (let s = 1; s <= n - i; s++) {
            str += "  ";
        }
        for (let j = 1; j <= i; j++) {
            str += "* ";
        }
        str += "\n";
    }
    return str;
}

// 15. Reverse Left Half Pyramid
function pattern15_ReverseLeftHalf(n) {
    let str = "";
    for (let i = n; i >= 1; i--) {
        for (let s = 1; s <= n - i; s++) {
            str += "  ";
        }
        for (let j = 1; j <= i; j++) {
            str += "* ";
        }
        str += "\n";
    }
    return str;
}

// 16. K Pattern
function pattern16_KShape(n) {
    let str = "";
    for (let i = n; i >= 1; i--) {
        for (let j = 1; j <= i; j++) {
            str += "* ";
        }
        str += "\n";
    }
    for (let i = 2; i <= n; i++) {
        for (let j = 1; j <= i; j++) {
            str += "* ";
        }
        str += "\n";
    }
    return str;
}

// 17. Triangle Star Pattern
function pattern17_TriangleStar(n) {
    let str = "";
    for (let i = 1; i <= n; i++) {
        for (let s = 1; s <= n - i; s++) {
            str += " ";
        }
        for (let j = 1; j <= i; j++) {
            str += "* ";
        }
        str += "\n";
    }
    return str;
}

// 18. Reverse Number Triangle
function pattern18_ReverseNumberTriangle(n) {
    let str = "";
    for (let i = 1; i <= n; i++) {
        for (let s = 1; s <= i - 1; s++) {
            str += " ";
        }
        for (let j = i; j <= n; j++) {
            str += j + " ";
        }
        str += "\n";
    }
    return str;
}

// 19. Mirror Image Triangle
function pattern19_MirrorImageTriangle(n) {
    let str = "";
    for (let i = 1; i <= n; i++) {
        for (let s = 1; s <= i - 1; s++) {
            str += " ";
        }
        for (let j = i; j <= n; j++) {
            str += j + " ";
        }
        str += "\n";
    }
    for (let i = n - 1; i >= 1; i--) {
        for (let s = 1; s <= i - 1; s++) {
            str += " ";
        }
        for (let j = i; j <= n; j++) {
            str += j + " ";
        }
        str += "\n";
    }
    return str;
}

// 20. Hollow Triangle
function pattern20_HollowTriangle(n) {
    let str = "";
    for (let i = 1; i <= n; i++) {
        for (let s = 1; s <= n - i; s++) {
            str += " ";
        }
        for (let j = 1; j <= i; j++) {
            str += (j === 1 || j === i || i === n) ? "* " : "  ";
        }
        str += "\n";
    }
    return str;
}

// 21. Hollow Reverse Triangle
function pattern21_HollowReverseTriangle(n) {
    let str = "";
    for (let i = n; i >= 1; i--) {
        for (let s = 1; s <= n - i; s++) {
            str += " ";
        }
        for (let j = 1; j <= i; j++) {
            str += (j === 1 || j === i || i === n) ? "* " : "  ";
        }
        str += "\n";
    }
    return str;
}

// 22. Hollow Diamond Pyramid
function pattern22_HollowDiamondPyramid(n) {
    let str = "";
    for (let i = 1; i <= n; i++) {
        for (let s = 1; s <= n - i; s++) {
            str += " ";
        }
        for (let j = 1; j <= i; j++) {
            str += (j === 1 || j === i) ? "* " : "  ";
        }
        str += "\n";
    }
    for (let i = n - 1; i >= 1; i--) {
        for (let s = 1; s <= n - i; s++) {
            str += " ";
        }
        for (let j = 1; j <= i; j++) {
            str += (j === 1 || j === i) ? "* " : "  ";
        }
        str += "\n";
    }
    return str;
}

// 23. Hollow Hourglass
function pattern23_HollowHourglass(n) {
    let str = "";
    for (let i = n; i >= 1; i--) {
        for (let s = 1; s <= n - i; s++) {
            str += " ";
        }
        for (let j = 1; j <= i; j++) {
            str += (j === 1 || j === i || i === n) ? "* " : "  ";
        }
        str += "\n";
    }
    for (let i = 2; i <= n; i++) {
        for (let s = 1; s <= n - i; s++) {
            str += " ";
        }
        for (let j = 1; j <= i; j++) {
            str += (j === 1 || j === i || i === n) ? "* " : "  ";
        }
        str += "\n";
    }
    return str;
}

// 24. Pascal's Triangle
function pattern24_PascalsTriangle(n) {
    let str = "";
    for (let i = 0; i < n; i++) {
        for (let s = 0; s < n - i; s++) {
            str += " ";
        }
        let val = 1;
        for (let j = 0; j <= i; j++) {
            str += val + " ";
            val = val * (i - j) / (j + 1);
        }
        str += "\n";
    }
    return str;
}

// 25. Right Pascal's Triangle
function pattern25_RightPascal(n) {
    let str = "";
    for (let i = 1; i <= n; i++) {
        for (let j = 1; j <= i; j++) {
            str += "* ";
        }
        str += "\n";
    }
    for (let i = n - 1; i >= 1; i--) {
        for (let j = 1; j <= i; j++) {
            str += "* ";
        }
        str += "\n";
    }
    return str;
}

// Print all patterns
function to_Print_patterns() {
    const n = Number(prompt("Enter number for n : "));

    console.log("1. Square Hollow Pattern:\n" + pattern1_SquareHollow(n));
    console.log("2. Number Triangle:\n" + pattern2_NumberTriangle(n));
    console.log("3. Number Increasing Pyramid:\n" + pattern3_NumberIncreasingPyramid(n));
    console.log("4. Number Increasing Reverse Pyramid:\n" + pattern4_NumberIncreasingReverse(n));
    console.log("5. Number Changing Pyramid:\n" + pattern5_NumberChangingPyramid(n));
    console.log("6. Zero-One Triangle:\n" + pattern6_ZeroOneTriangle(n));
    console.log("7. Palindrome Triangle:\n" + pattern7_PalindromeTriangle(n));
    console.log("8. Rhombus Pattern:\n" + pattern8_Rhombus(n));
    console.log("9. Diamond Pattern:\n" + pattern9_Diamond(n));
    console.log("10. Butterfly Pattern:\n" + pattern10_Butterfly(n));
    console.log("11. Square Fill Pattern:\n" + pattern11_SquareFill(n));
    console.log("12. Right Half Pyramid:\n" + pattern12_RightHalfPyramid(n));
    console.log("13. Reverse Right Half Pyramid:\n" + pattern13_ReverseRightHalf(n));
    console.log("14. Left Half Pyramid:\n" + pattern14_LeftHalfPyramid(n));
    console.log("15. Reverse Left Half Pyramid:\n" + pattern15_ReverseLeftHalf(n));
    console.log("16. K Pattern:\n" + pattern16_KShape(n));
    console.log("17. Triangle Star Pattern:\n" + pattern17_TriangleStar(n));
    console.log("18. Reverse Number Triangle:\n" + pattern18_ReverseNumberTriangle(n));
    console.log("19. Mirror Image Triangle:\n" + pattern19_MirrorImageTriangle(n));
    console.log("20. Hollow Triangle:\n" + pattern20_HollowTriangle(n));
    console.log("21. Hollow Reverse Triangle:\n" + pattern21_HollowReverseTriangle(n));
    console.log("22. Hollow Diamond Pyramid:\n" + pattern22_HollowDiamondPyramid(n));
    console.log("23. Hollow Hourglass:\n" + pattern23_HollowHourglass(n));
    console.log("24. Pascal's Triangle:\n" + pattern24_PascalsTriangle(n));
    console.log("25. Right Pascal's Triangle:\n" + pattern25_RightPascal(n));
}

to_Print_patterns();
