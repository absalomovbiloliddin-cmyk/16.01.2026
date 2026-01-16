// Berilgan s = "A man, a plan, a canal: Panama" — faqat harf va sonlarni hisobga olib palindrom ekanini tekshiring.

const isPalindrome = (s) => {
    const clean = s.toLowerCase().replace(/[^a-z0-9]/g, "");
    return clean === clean.split("").reverse().join("");
};


console.log(isPalindrome("A man, a plan, a canal: Panama"));