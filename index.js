let a = 17;

let b = 14;

if (a === b) {
    a = 0;
    b = 0;
} else if (a > b) {
    b = a;
} else {
    a = b;
}

console.log("if_1:  a = " + a + ",   b = " + b);

// done


let c = 500;

let d = 500;

let e = 700;

if (c < d && c < e) {
    console.log("if_2: eng kichik raqam c:  " + c);
} else if (c > d && e > d) {
    console.log("if_2: eng kichik raqam d:  " + d);
} else if (c > e && d > e) {
    console.log("if_2: eng kichik raqam e:  " + e);
} else {
    console.log("if_2: bu yerda 2 ta yoki undan ko'proq bir hil son bor");
}

// done


let f = 5;

let g = 9;

let h = 10;

if (f < g && f > h || f > g && f < h) {
    console.log("if_3: o'rtanchi raqam f:  " + f);
} else if (f > g && h < g || f < g && h > g) {
    console.log("if_3: o'rtanchi raqam g:  " + g);
} else if (f > h && g < h || f < h && g > h) {
    console.log("if_3: o'rtanchi raqam h:  " + h);
} else {
    console.log("if_3: bu yerda 2 ta yoki undan ko'proq bir hil son bor");
}

// done


let i = 5;

let j = 9;

let k = 1;

if (i < j && i < k && j > k) {
    console.log("if_4: eng kichik raqam i:  " + i + ",   eng katta raqam j: " + j);
} else if (i < j && i < k && j < k) {
    console.log("if_4: eng kichik raqam i:  " + i + ",   eng katta raqam k: " + k);
} else if (i > j && k > j && i > k) {
    console.log("if_4: eng kichik raqam j:  " + j + ",   eng katta raqam i: " + i);
} else if (i > j && k > j && i < k) {
    console.log("if_4: eng kichik raqam j:  " + j + ",   eng katta raqam k: " + k);
} else if (i > k && j > k && i > j) {
    console.log("if_4: eng kichik raqam k:  " + k + ",   eng katta raqam i: " + i);
} else if (i > k && j > k && i < j) {
    console.log("if_4: eng kichik raqam k:  " + k + ",   eng katta raqam j: " + j);
} else {
    console.log("if_4: bu yerda 2 ta yoki undan ko'proq bir hil son bor");
}

// done


let a1 = 5;
let b1 = 9;
let c1 = 10;

if (a1 > b1 && a1 > c1 && b1 > c1) {
    console.log("if_5: eng katta ikkita: a = " + a1 + " va b = " + b1 + ", yig'indi = " + (a1 + b1));
} else if (a1 > b1 && a1 > c1 && c1 > b1) {
    console.log("if_5: eng katta ikkita: a = " + a1 + " va c = " + c1 + ", yig'indi = " + (a1 + c1));
} else if (b1 > a1 && b1 > c1 && a1 > c1) {
    console.log("if_5: eng katta ikkita: b = " + b1 + " va a = " + a1 + ", yig'indi = " + (b1 + a1));
} else if (b1 > a1 && b1 > c1 && c1 > a1) {
    console.log("if_5: eng katta ikkita: b = " + b1 + " va c = " + c1 + ", yig'indi = " + (b1 + c1));
} else if (c1 > a1 && c1 > b1 && a1 > b1) {
    console.log("if_5: eng katta ikkita: c = " + c1 + " va a = " + a1 + ", yig'indi = " + (c1 + a1));
} else if (c1 > a1 && c1 > b1 && b1 > a1) {
    console.log("if_5: eng katta ikkita: c = " + c1 + " va b = " + b1 + ", yig'indi = " + (c1 + b1));
} else {
    console.log("if_5: bu yerda 2 ta yoki undan ko'proq bir xil son bor");
}

// done


let a2 = 3;
let b2 = 70;
let c2 = 9;

if (a2 < b2 && b2 < c2) {
    a2 = a2 * 2;
    b2 = b2 * 2;
    c2 = c2 * 2;
    console.log(
        "if_6: Sonlar o'sish tartibida edi. Yangi qiymatlar: a = " +
        a2 + ", b = " + b2 + ", c = " + c2
    );
} else {
    a2 = -a2;
    b2 = -b2;
    c2 = -c2;
    console.log(
        "if_6: Sonlar o'sish tartibida emas. Qarama-qarshi qiymatlar: a = " +
        a2 + ", b = " + b2 + ", c = " + c2
    );
}

// done


let a3 = 8;
let b3 = 7;
let c3 = 2;

if (a3 < b3 && b3 < c3) {
    a3 = a3 * 2;
    b3 = b3 * 2;
    c3 = c3 * 2;
    console.log(
        "if_7: Sonlar o'sish tartibida edi. Yangi qiymatlar: a = " +
        a3 + ", b = " + b3 + ", c = " + c3
    );

} else if (a3 > b3 && b3 > c3) {
    a3 = a3 * 2;
    b3 = b3 * 2;
    c3 = c3 * 2;
    console.log(
        "if_7: Sonlar kamayish tartibida edi. Yangi qiymatlar: a = " +
        a3 + ", b = " + b3 + ", c = " + c3
    );

} else {
    a3 = -a3;
    b3 = -b3;
    c3 = -c3;
    console.log(
        "if_7: Sonlar tartibda emas. Qarama-qarshi qiymatlar: a = " +
        a3 + ", b = " + b3 + ", c = " + c3
    );
}

// done


let a4 = 30;
let b4 = 3;
let c4 = 30;

if (a4 === b4 && a4 !== c4) {
    console.log("if_8: boshqacha son 3-chi (c), qiymati: " + c4);
} else if (a4 === c4 && a4 !== b4) {
    console.log("if_8: boshqacha son 2-chi (b), qiymati: " + b4);
} else if (b4 === c4 && b4 !== a4) {
    console.log("if_8: boshqacha son 1-chi (a), qiymati: " + a4);
} else {
    console.log("if_8: xatolik! Ikki son teng, biri boshqacha bo‘lishi kerak.");
}

// done


let a5 = 4;
let b5 = 4;
let c5 = 4;
let d5 = 1;

if (b5 === c5 && c5 === d5 && a5 !== b5) {
    console.log("if_9: boshqacha son 1-chi (a), qiymati: " + a5);

} else if (a5 === c5 && c5 === d5 && b5 !== a5) {
    console.log("if_9: boshqacha son 2-chi (b), qiymati: " + b5);

} else if (a5 === b5 && b5 === d5 && c5 !== a5) {
    console.log("if_9: boshqacha son 3-chi (c), qiymati: " + c5);

} else if (a5 === b5 && b5 === c5 && d5 !== a5) {
    console.log("if_9: boshqacha son 4-chi (d), qiymati: " + d5);

} else {
    console.log("if_9: xatolik! Uchta son teng, bittasi boshqacha bo‘lishi kerak.");
}

// done


let a6 = 10;
let b6 = 4;
let c6 = 12;

let distB = Math.abs(a6 - b6);
let distC = Math.abs(a6 - c6);

if (distB < distC) {
    console.log(
        "if_10: b nuqtasi a ga yaqinroq. b = " +
        b6 + ", masofa = " + distB
    );

} else if (distC < distB) {
    console.log(
        "if_10: c nuqtasi a ga yaqinroq. c = " +
        c6 + ", masofa = " + distC
    );

} else {
    console.log(
        "if_10: b va c nuqtalar a dan bir xil masofada!"
    );
}

// done
