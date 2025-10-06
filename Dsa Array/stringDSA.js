//1,2,3     totta remianig 18  total =25

//1.
// STRINGS (30 QUESTIONS) 🟢 EASY (10)

// Q 1: Check if parentheses string is valid.
// A string is considered valid if: Every opening bracket has a corresponding closing bracket.
// Brackets are closed in the correct order. Each type of bracket must be closed by the same type.
// TC: O(n) SC: O(n)  Approach: Stack  Input: "()[]{}" → Output: true

// let str="()[]{}"







// . Implement strStr()
// Q2: Return index of first occurrence of needle in haystack.
// haystack: the main string (like a paragraph or sentence)
// needle: the substring you're looking for

// Input: "hello", "ll" → Output: 2

// TC: O(n * m) (KMP: O(n + m))

// SC: O(1)

// Approach: Brute or KMP

// let str= "hello"
// let substr=  "ll" 






// Q: 3 Find longest common prefix among strings.
//A prefix is a substring that appears at the beginning of a string.
//A suffix is a substring that appears at the end of a string.
// Input: ["flower","flow","flight"] → Output: "fl"

// TC: O(n * m) // SC: O(1)
// Approach: Vertical scan / Trie












// . Roman to Integer
// Q:4 Convert Roman numerals to integer.

// Input: "MCMXCIV" → Output: 1994
// TC: O(n) // SC: O(1)
// Approach: Hash map lookup
//***  Normally, you add the values of each symbol.But if a smaller value comes before a larger one, you subtract it.


// let str = "MCMXCIV"
//   const hash = {
//     'I': 1,
//     'V': 5,
//     'X': 10,
//     'L': 50,
//     'C': 100,
//     'D': 500,
//     'M': 1000
//   };
// let sum=0
// for(let i=0; i<str.length; i++){
//     let currVal=hash[str[i]]
//     let nextVal = hash[str[i + 1]]; // undefined if last char
//     if(nextVal && currVal< nextVal){      //nextVal checks if there is a next Roman numeral (avoids undefined errors at the last character).
//         sum-=currVal
//     }else{
//             sum +=currVal
//     }
  
// }

// console.log(sum)



 




// . Valid Palindrome
// Q:5  Check if string is palindrome ignoring non-alphanum.

// Input: "A man, a plan, a canal: Panama" → true
// TC: O(n)

// SC: O(1)
// Approach: Two-pointer

// let str="A man, a plan, a canal: Panama"

// let sta=0;
// let end=str.length-1
// let isPalindrome=false

// function isAlphanum(ch){
//     if(ch >=0  && ch <=9  || ch.toLowerCase() >=" a" && ch.toLowerCase() <= "z"){
//         return true
//     }else{
//         return false 
//     }
// }
// while(sta<end){


//     if(!isAlphanum(str[sta])){
//         sta++; continue;
//     }
//    if(!isAlphanum(str[end])){
//        end--; 
//        continue;
//    }

//     if(str[sta].toLowerCase() === str[end].toLowerCase() ){
//          isPalindrome= true
//     }else{
//         isPalindrome=false
//     }
   
// }

// if(isPalindrome){
//    console.log(" Valid Palindrome")
// }else{
//    console.log("It's not Valid Palindrome")
// }





// . Reverse String
// Q:6 Reverse character array in-place.

// Input: ["h","e","l","l","o"] → ["o","l","l","e","h"]

// TC: O(n)

// SC: O(1)

// Approach: Two-pointer


// let arr =  ["h","e","l","l","o"] 

// let sta=0;
// let end=arr.length-1
// while(sta<end){
//     [arr[sta] , arr[end]] =[ arr[end], arr[sta] ]
//      sta++
//      end--
// }
// console.log(arr)


// . First Unique Character in a String
// Q:7 Return index of first non-repeating character.

// Input: "leetcode" → 0

// TC: O(n)

// SC: O(1)

// let arr=  "lleetcode"
// let hash={}
// for(let i=0; i<arr.length; i++){
//    let current=arr[i]
//      hash[current] =(hash[current] ||0)+1 
// }

// for(let i=0; i<arr.length; i++){
//     if(hash[arr[i]] === 1){
//         console.log(i)
//         break;
//     }
// }
// console.log(hash)

// Approach: Frequency map

//  Ransom Note
// Q:8 Can you construct ransom note from magazine?
//A ransomNote string (the note you want to make) A magazine string (letters available to you)
// Rule of the question:
// Every letter in the ransom note must be available in the magazine.
// And if a letter appears multiple times in the ransom note, it must appear at least that many times in the magazine.
// If any letter from the ransom note is missing or not enough in quantity → return false.


// Input: "a", "b" → false
// TC: O(n) SC: O(1)
// Approach: Hash map

// function construc(){
//    let magazine="aab"
// let ransomNote="aaa"

// let hash={}

// for(let ch of magazine){
//     hash[ch]=(hash[ch] ||0)+1
// }
// console.log(hash)

// for(let ch of ransomNote){
//     if(!hash[ch]){              // in this if our  rensomenot leeter not in maganize  or if count is 0 then we return false
//         return false
//     }                        //but if it exist we reduce this leeter count because we using this  leter 
//      hash[ch]--
     
// }
// return true
// }
// let res=construc()
// console.log(res)


// . Valid Anagram
// Q:9 Are two strings anagrams?
//two strings are anagrams if they contain the same letters with the same frequencies(count), just possibly in a different order.

// Input: "anagram", "nagaram" → true
// TC: O(n) // SC: O(1)
// Approach: Frequency count  
//i use hash map aproch


// function  strAnagrams(){
//    let str1="anagram"
// let str2="nagaram"
// let hash={}

// if(str1.length !== str2.length) return false
// for(ch of str1){
//     hash[ch]=(hash[ch] ||0)+1
// }
// console.log(hash)
// for(let ch of str2){
//     if(!hash[ch]){
//         return false
//     }
//     hash[ch]--
// }
//  return true
// }
// let res =strAnagrams()
// console.log(res)

// Palindrome Number
// Q:10 Is an integer a palindrome?

// Input: 121 → true

// TC: O(log n)

// SC: O(1)

// Approach: Revert half of the number

// 🟡 MEDIUM (15)
//  Longest Palindromic Substring
// Q: 11 Return longest palindrome in string.

// Input: "babad" → "bab"

// TC: O(n^2) (Expand around center) or O(n) (Manacher’s)
// SC: O(1)

// 12. String to Integer (atoi)
// Q: Implement atoi function.

// TC: O(n)  // SC: O(1)

// Approach: Manual parsing

//  ZigZag Conversion
// Q:13 Convert string to zigzag pattern.

// Input: "PAYPALISHIRING", 3 → "PAHNAPLSIIGYIR"

// TC: O(n)

// SC: O(n)

// Approach: Simulate row filling

// Letter Combinations of a Phone Number
// Q:14 Return all letter combinations for digits.

// Input: "23" → ["ad","ae","af","bd","be","bf","cd","ce","cf"]

// TC: O(3^n)

// SC: O(n)

// Approach: DFS / Backtracking

//  Generate Parentheses
// Q:15 Generate all combinations of n pairs of valid parentheses.

// Input: n = 3 → ["((()))","(()())","(())()","()(())","()()()"]

// TC: O(2^n)

// SC: O(n)

// Approach: Backtracking

// . Multiply Strings
// Q: 16 Multiply two strings as integers.

// Input: "123", "456" → "56088"

// TC: O(n × m)

// SC: O(n + m)

// Approach: Manual digit multiplication

// 17 Permutations in String
// Q: Is s2 permutation of s1 (anywhere)?

// Input: "ab", "eidbaooo" → true

// TC: O(n)

// SC: O(1)

// Approach: Sliding window + count arrays

//  Find All Anagrams in a String
// Q:18 Find all start indices of s1 anagrams in s2.

// Input: "cbaebabacd", "abc" → [0,6]

// TC: O(n)

// SC: O(1)

// Approach: Sliding window + hash

//  Partition Labels
// Q:19 Partition string so that each letter appears in only one part.

// Input: "ababcbacadefegdehijhklij" → [9,7,8]

// TC: O(n)

// SC: O(1)

// Approach: Track last index of each char

// Decode String
// Q:20 Decode nested encoded string format k[encoded_string]

// Input: "3[a2[c]]" → "accaccacc"

// TC: O(n)

// SC: O(n)

// Approach: Stack

//  Remove Invalid Parentheses
// Q:21 Remove the fewest invalid parentheses to make string valid.

// Input: "()())()" → ["()()()", "(())()"]

// TC: O(2^n) worst-case

// SC: O(n)

// Approach: BFS / DFS

// Longest Repeating Character Replacement
// Q:22 Replace up to k chars to get longest repeating char string.

// Input: "ABAB", k = 2 → 4

// TC: O(n)

// SC: O(1)

// Approach: Sliding window + freq array

// . Palindromic Substrings
// Q:23 Count how many palindromic substrings exist.

// Input: "aaa" → 6

// TC: O(n^2)

// SC: O(1)

// Approach: Expand around center

//  Group Shifted Strings
// Q24. Group strings that belong to same shifting sequence.

// Input: ["abc","bcd","acef","xyz","az","ba","a","z"]

// TC: O(n*k) where k = max string length

// SC: O(n)

// Approach: Normalize using difference

//  One Edit Distance
// Q25  Return true if two strings are one edit (insert/delete/replace) apart.

// Input: "ab", "acb" → true

// TC: O(n)

// SC: O(1)

// Approach: Character-by-character compare