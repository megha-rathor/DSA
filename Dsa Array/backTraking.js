  //       backtraking remaining 6  total =15       

// 🔑 Core idea of Backtracking:

// Backtracking means:
// We try a choice → explore deeper → when we return, the function call is popped →
//  we’re back to the previous state → then try another choice.

// 👉 In JavaScript recursion, the "going back" (backtracking) happens automatically
//  when the recursive call finishes and returns.



// 186. Generate Parentheses




// LeetCode #22
// Problem: Given n, generate all combinations of well-formed parentheses.
// Approach: Backtracking, add "(" when count < n, add ")" when  ")" <   "(".
// Optimized TC: O(4^n / √n) (Catalan number growth).
// Input: n = 3
// Output: ["((()))","(()())","(())()","()(())","()()()"]
// Uses pruning to avoid generating invalid parentheses.
// let n=3
// function generateParenthesis(n){
 
//   let ans=[]
 

//    function validParenthes(openCount,closeCount ,path){
//       if(path.length == 2*n){
//             ans.push(path)
//            return  
//             //when we first posible valid str is enter in result this return send to us on prvious  state and if this privious state  is also give same valid str we then this return send return send to us pivous to privious step until if other possible str is we get  and No more valid choices left.
//       }
       
//         // Add "(" if we still have opens left
//       if(openCount<n)(
//           validParenthes(openCount + 1, closeCount , path +"(")
//       )
//         // Add ")" if it doesn't break validit y
//        if(closeCount <openCount){     //we start open nad close count to 0 s0 we do not need <=
//           validParenthes( openCount, closeCount + 1, path +")");
//        }
//    }

//     validParenthes(0, 0,"")
//      return ans;
// }
// let res= generateParenthesis(n)
// console.log(res)

// backtrack(0, 0, "")
// │
// ├── backtrack(1, 0, "(")
// │   │
// │   ├── backtrack(2, 0, "((")
// │   │   │
// │   │   ├── backtrack(3, 0, "(((")
// │   │   │   │
// │   │   │   └── backtrack(3, 1, "((()")
// │   │   │       │
// │   │   │       └── backtrack(3, 2, "((())")
// │   │   │           │
// │   │   │           └── backtrack(3, 3, "((()))") ✅ 🔙
// │   │   │
// │   │   │       🔙 back to (3,2,"((())")
// │   │   │   🔙 back to (3,1,"((()")
// │   │   🔙 back to (3,0,"(((")
// │   │
// │   │   └── backtrack(2, 1, "(()")
// │   │       │
// │   │       ├── backtrack(3, 1, "(()(")
// │   │       │   │
// │   │       │   └── backtrack(3, 2, "(()()")
// │   │       │       │
// │   │       │       └── backtrack(3, 3, "(()())") ✅ 🔙
// │   │       │
// │   │       │   🔙 back to (3,2,"(()()")
// │   │       │🔙 back to (3,1,"(()(")
// │   │
// │   │       └── backtrack(2, 2, "(())")
// │   │           │
// │   │           └── backtrack(3, 2, "(())(")
// │   │               │
// │   │               └── backtrack(3, 3, "(())()") ✅ 🔙
// │   │
// │   │           🔙 back to (2,2,"(())")
// │   │       🔙 back to (2,1,"(()")
// │   │   🔙 back to (2,0,"((")
// │   │
// │   └── backtrack(1, 1, "()")
// │       │
// │       ├── backtrack(2, 1, "()(")
// │       │   │
// │       │   ├── backtrack(3, 1, "()((")
// │       │   │   │
// │       │   │   └── backtrack(3, 2, "()(())")
// │       │   │       │
// │       │   │       └── backtrack(3, 3, "()(())") ✅ 🔙
// │       │   │
// │       │   │   🔙 back to (3,2,"()(())")
// │       │   │🔙 back to (3,1,"()((")
// │       │   │
// │       │   └── backtrack(2, 2, "()()")
// │       │       │
// │       │       └── backtrack(3, 2, "()()(")
// │       │           │
// │       │           └── backtrack(3, 3, "()()()") ✅ 🔙
// │       │
// │       │       🔙 back to (2,2,"()()")
// │       │   🔙 back to (2,1,"()(")
// │       🔙 back to (1,1,"()")
// │   🔙 back to (1,0,"(")
// 🔙 back to (0,0,"")




// 187. Letter Combinations of a Phone Number

// Problem: LeetCode #17
// Given a string containing digits from 2–9, return all possible letter combinations the number could represent (phone keypad mapping).
// Keypad mapping:
// 2 → "abc"
// 3 → "def"
// 4 → "ghi"
// 5 → "jkl"
// 6 → "mno"
// 7 → "pqrs"
// 8 → "tuv"
// 9 → "wxyz"
// Input: "23"
// Output: ["ad","ae","af","bd","be","bf","cd","ce","cf"]
// Task
// Using the given digit string, generate all possible combinations of letters it could represent.
// Each digit must be replaced with one of its possible letters.
// The final result should include every possible combination.

// let str= "23"

// function generateCombination(str){
//   let res=[]
//    const phoneMap = {
//         "2": "abc",
//         "3": "def",
//         "4": "ghi",
//         "5": "jkl",
//         "6": "mno",
//         "7": "pqrs",
//         "8": "tuv",
//         "9": "wxyz"
//     };


//    function allPosibleCombination(index, path){
//       if(index  == str.length){
//          res.push(path)
//          return
//       }
//       let letters = phoneMap[str[index]];
//       for(let chr of letters){
//         allPosibleCombination(index+1, path +chr)
//       }
//    }
    
//    allPosibleCombination(0 ,"")
//    return res 

// }
// let ans=generateCombination(str)
// console.log(ans)



// 🔎 Example with "23"
// 1. Start
// allPosibleCombination(0, "")


// index = 0 → digit "2" → letters "abc"

// Loop runs:

// first chr = 'a' → calls allPosibleCombination(1, "a")

// 2. Inside call for "a"
// allPosibleCombination(1, "a")


// index = 1 → digit "3" → letters "def"

// Loop runs:

// chr = 'd' → call allPosibleCombination(2, "ad")

// chr = 'e' → call allPosibleCombination(2, "ae")

// chr = 'f' → call allPosibleCombination(2, "af")

// 3. Inside call for "ad"
// allPosibleCombination(2, "ad")


// Now index = 2

// But digits.length = 2 → ✅ base case

// So it stops and adds "ad" to result.

// 4. Backtracking

// When "ad" is done, that function returns.
// We go back to "a" call, where the loop continues with 'e'.
// That makes "ae", then "af".
// Then the "a" call finishes.

// Now we backtrack to the root call, and the outer loop moves to 'b'.
// Call: allPosibleCombination(0, "")
//  → loop 'a' → allPosibleCombination(1, "a")
//        → loop 'd' → allPosibleCombination(2, "ad") → result "ad" → return
//        → loop 'e' → allPosibleCombination(2, "ae") → result "ae" → return
//        → loop 'f' → allPosibleCombination(2, "af") → result "af" → return
//  (done with 'a', back to root)

//  → loop 'b' → allPosibleCombination(1, "b")
//        → loop 'd' → allPosibleCombination(2, "bd") → result "bd" → return
//        → loop 'e' → allPosibleCombination(2, "be") → result "be" → return
//        → loop 'f' → allPosibleCombination(2, "bf") → result "bf" → return
//  (done with 'b', back to root)

//  → loop 'c' → allPosibleCombination(1, "c")
//        → loop 'd' → allPosibleCombination(2, "cd") → result "cd" → return
//        → loop 'e' → allPosibleCombination(2, "ce") → result "ce" → return
//        → loop 'f' → allPosibleCombination(2, "cf") → result "cf" → return
//  (done with 'c', back to root)


// index increases by +1 only in the new call.
// When that call finishes, you go back to the previous index.
// That’s why recursion + backtracking works like a tree traversal.



// 188. Combination Sum

// Problem:
// Given an array of distinct integers candidates and a targe target, return all unique combinations where the chosen numbers sum to
//  target. You may reuse numbers.
// Approach: Backtracking, explore inclusion/exclusion.
// Optimized TC: O(2^t) (where t = target/minCandidate).
// Input: candidates = [2,3,6,7], target = 7
// Output: [[2,2,3],[7]]
// Efficient pruning by skipping candidates when sum exceeds target.

// let candidates = [2,3,6,7]
// let target = 7

// function  combinationSum(candidates ,target){

//   let ans=[]

//    function backTrack( start, currSum, path){

//        // ✅ Base cases
//     if (currSum === target) {
//       ans.push([...path]); // make a copy
//       return;
//     }
//        if (currSum > target) return; // prune


//     // Explore choices
//     for (let i = start; i < candidates.length; i++) {
//       //each recursion level has its own for loop starting from its own start.
//       path.push(candidates[i]); // choose
//       backTrack(i, currSum + candidates[i], path); // not i+1 (can reuse same element)
//       path.pop(); // undo choice (backtrack)
//     }
      
//    }
//    backTrack( 0 ,0,[])
//     return ans
// }
// let res=combinationSum(candidates ,target)
// console.log(res)


// Start []
//  ├─ pick 2 → [2], sum=2
//  │    ├─ pick 2 → [2,2], sum=4
//  │    │    ├─ pick 2 → [2,2,2], sum=6
//  │    │    │    ├─ pick 2 → sum=8 ❌ stop
//  │    │    │    └─ pick 3 → [2,2,3] ✅ sum=7 (solution)
//  │    │    └─ pick 6 → sum=10 ❌ stop
//  │    │    └─ pick 7 → sum=11 ❌ stop
//  │    └─ pick 3 → [2,3], sum=5
//  │         ├─ pick 3 → sum=8 ❌ stop
//  │         ├─ pick 6 → sum=11 ❌ stop
//  │         └─ pick 7 → sum=12 ❌ stop
//  │    └─ pick 6 → sum=12 ❌
//  │    └─ pick 7 → sum=13 ❌
//  ├─ pick 3 → [3], sum=3
//  │    ├─ pick 3 → [3,3], sum=6
//  │    │    ├─ pick 3 → sum=9 ❌
//  │    │    └─ pick 6/7 too big ❌
//  │    └─ pick 6 → sum=9 ❌
//  │    └─ pick 7 → sum=10 ❌
//  ├─ pick 6 → [6], sum=6
//  │    └─ pick 6 → sum=12 ❌
//  │    └─ pick 7 → sum=13 ❌
//  └─ pick 7 → [7], sum=7 ✅ solution




// Medium (10)
// 189. Permutations

// Problem:
// Given a collection of distinct integers, return all permutations.

// Input: [1,2,3]
// Output: [[1,2,3],[1,3,2],[2,1,3],[2,3,1],[3,1,2],[3,2,1]]
// Optimal TC:TC: O(n·n!).




// let arr=  [1,2,3]


// function permutations(arr) {
//   let ans = [];
//   function backTrack(idx) {
//     if (idx === arr.length) {
//       ans.push([...arr]);
//       return;
//     }
//     for (let i = idx; i < arr.length; i++) {
            
//       [arr[idx], arr[i]] = [arr[i], arr[idx]];
//       backTrack(idx + 1);
//       [arr[idx],arr[i]] = [arr[i], arr[idx]];   //Because recursion explores all possibilities. If we don’t revert, the array stays changed for the next iteration of the loop. That means the next branch will start with a corrupted state.
     
//     }
//   }
//   backTrack(0);
//   return ans;
// }


// let res = permutations(arr);
// console.log(res);


// Dry Run Example: arr = [1,2,3]
// Step 1: Call backTrack(0)

// idx = 0

// Loop: i = 0 → 2

// 👉 i = 0

// Swap(0,0) → [1,2,3]

// Call backTrack(1)

// Step 2: Now inside backTrack(1)

// idx = 1

// Loop: i = 1 → 2

// 👉 i = 1

// Swap(1,1) → [1,2,3]

// Call backTrack(2)

// Step 3: Now inside backTrack(2)

// idx = 2

// Loop: i = 2 → 2

// 👉 i = 2

// Swap(2,2) → [1,2,3]

// Call backTrack(3)

// Step 4: backTrack(3)

// Base case → print [1,2,3]

// Return to backTrack(2)

// Step 5: Back to backTrack(2)

// After return, undo swap(2,2)

// Loop finished (since i = 2 was last)

// Return to backTrack(1)

// Step 6: Back to backTrack(1)

// After i = 1 branch finishes, undo swap(1,1)

// Continue loop → now i = 2

// Swap(1,2) → [1,3,2]

// Call backTrack(2) again …

// 🚨 Notice what happened?

// The outer loop (i=0 in backTrack(0)) was “paused” at line backTrack(1).

// Only after the entire recursion of backTrack(1) finished, the loop at idx=0 resumes to i=1.

// Key Point:

// ➡️ Loops don’t “run together”. Each function call runs its own loop independently.
// ➡️ The parent loop continues only after the recursive child return







// 190. Permutations II

// Problem:
// Like 189, but the array may contain duplicates — return only unique permutations.

// Optimal TC:
// Backtracking with sorting + skip duplicates: 
// O(n!⋅n).


// var permuteUnique = function(nums) {
//     nums.sort((a, b) => a - b);  // Step 1: Sort to handle duplicates
//     const result = [];
//     const path = [];
//     const used = new Array(nums.length).fill(false);

//     function backtrack() {
//         if (path.length === nums.length) {
//             result.push([...path]);  // found one permutation
//             return;
//         }

//         for (let i = 0; i < nums.length; i++) {
//             // skip already used
//             if (used[i]) continue;

//             // skip duplicates (only if previous duplicate not used in this branch)
//             if (i > 0 && nums[i] === nums[i - 1] && !used[i - 1]) {
//                 continue;
//             }

//             // choose
//             path.push(nums[i]);
//             used[i] = true;

//             // explore
//             backtrack();

//             // un-choose (backtrack)
//             path.pop();
//             used[i] = false;
//         }
//     }

//     backtrack();
//     return result;
// };

// 191. Combinations

// Problem:
// Given two integers n and k, return all possible combinations of k numbers out of the range [1, n].

// Input: n = 4, k = 2
// Output: [[1,2],[1,3],[1,4],[2,3],[2,4],[3,4]]
// Optimal TC: O(k⋅(n/k)) (output-sensitive).
// let n=4
// let k=2
// function  combinations(n,k){
//     let ans=[]

//    function backTrack(idx ,path){
     
//       if( path.length==k){
//           ans.push([...path])
//           return
//       }
//       for(let i=idx; i<=n ; i++){
           
//             path.push(i)
//             backTrack(i+1, path)
//             path.pop()

//       }
      
//    }
   
//    backTrack(1,[])
//    return ans
// }
// let res=combinations(n,k)
// console.log(res)

//legnnitude
// 192. Combination Sum II

// Problem:
// Like 188, but each candidate may be used at most once. The array may contain duplicates.
// You are given a list of candidates (may contain duplicates).
// Each number can be used at most once.
// Return all unique combinations where the sum is equal to target.
// Answer must not contain duplicate combinations.
//in this question  we can not skip dulicate for caluculating sum from candidates we skip duplicate in out  for eg we have one out [2, 2, 3] in this
//first 2  is from candidtae idx 0 ele and second 2 is from candidtae idx 1 so use can took duplicate no from input but in out u not same no more then one time u canuse its duplicatefrom orignal candidates
// Input: candidates = [2,3,6,7], target = 7  out[7]
// Optimal TC:
// Backtracking with skip duplicates: 

// let candidates = [2,2,3,6,7]
// let target = 7

// function combinationSum2(candidates , target){
//       candidates.sort((a, b) => a - b); // sort to group duplicates
//     let ans=[]
//     function backTrack(start,sum ,path){

//         if(sum === target){
           
//            ans.push([...path])
//            return
//        }
//        if (sum > target) return;   // this condition when sum is not eql to target and our this sum === target condition never met then backtracking never return so stop this we rigth this 
//        for(let i=start; i<candidates.length; i++){
          
//         // Skip duplicates at the same recursion depth
//              if (i > start && candidates[i] === candidates[i - 1]) continue;

//                path.push(candidates[i]);
//            backTrack(i + 1, sum + candidates[i], path); // move to i+1 since each number can be used once
          
//              path.pop()
//        }

//     }
//     backTrack(0,0,[])
//     return ans
    
// }
// let res=combinationSum2(candidates , target)
// console.log(res)

// []
// ├─ pick 2 (i=0) → path [2], remain=5
// │   ├─ pick 2 (i=1) → [2,2], remain=3
// │   │   ├─ pick 3 (i=2) → [2,2,3], remain=0 ✅ solution
// │   │   ├─ pick 6 (i=3) → remain=-3 ✘ stop
// │   │   ├─ pick 7 (i=4) → remain=-4 ✘ stop
// │   │   ◄─ backtrack → [2]
// │   │
// │   ├─ skip duplicate at i=1 (because nums[1]==nums[0] and i>start)
// │   ├─ pick 3 (i=2) → [2,3], remain=2
// │   │   ├─ pick 6 → remain=-4 ✘
// │   │   ├─ pick 7 → remain=-5 ✘
// │   │   ◄─ backtrack → [2]
// │   ├─ pick 6 (i=3) → [2,6], remain=-1 ✘
// │   ├─ pick 7 (i=4) → [2,7], remain=-2 ✘
// │   ◄─ backtrack → []
// │
// ├─ pick 2 (i=1) → SKIPPED duplicate
// │
// ├─ pick 3 (i=2) → [3], remain=4
// │   ├─ pick 6 (i=3) → [3,6], remain=-2 ✘
// │   ├─ pick 7 (i=4) → [3,7], remain=-3 ✘
// │   ◄─ backtrack → []
// │
// ├─ pick 6 (i=3) → [6], remain=1
// │   ├─ pick 7 (i=4) → remain=-6 ✘
// │   ◄─ backtrack → []
// │
// ├─ pick 7 (i=4) → [7], remain=0 ✅ solution
// │
// ◄─ done

// 193. Subsets

// Problem:
// Given an integer array of unique elements, return all subsets.

// Input: [1,2,3]
// Output: [[],[1],[2],[1,2],[3],[1,3],[2,3],[1,2,3]]

// Optimal TC:

// let arr= [1,2,3]

// function allSubsets(arr){
//     let ans=[]
    
//     function backTrack(idx,path){

       
              
//         ans.push([...path])
        
        
//         for(let i=idx ;i<arr.length; i++){
                  
//                  path.push(arr[i])
                 
//                  backTrack(i+1,path)
//                  path.pop()
              
//         }

//     }
    
//      backTrack(0,[])
//     return ans
// }
// let res =allSubsets(arr)
// console.log(res)
// Start at idx=0, choose 1.
// Next, we only want to consider [2,3] → so recurse with idx=1.
// If we didn’t use idx, we’d go back to i=0 and pick 1 again → duplicates.

// In subset problems, at each step you have 2 choices:
// Include current element → path.push(arr[i]) and recurse.
// Exclude current element → just don’t take it, which happens automatically when the loop moves on to the next i.
// That’s why you don’t see an explicit exclude call — the for loop skipping over an element is effectively the exclusion.
// Start: path = []
// ↓
// Add [] to ans

// Loop i=0 → take 1
//     path = [1]
//     Add [1] to ans
//     Loop i=1 → take 2
//         path = [1,2]
//         Add [1,2]
//         Loop i=2 → take 3
//             path = [1,2,3]
//             Add [1,2,3]
//         Backtrack → remove 3
//     Backtrack → remove 2
//     Loop i=2 → take 3
//         path = [1,3]
//         Add [1,3]
//     Backtrack → remove 3
// Backtrack → remove 1

// Loop i=1 → take 2
//     path = [2]
//     Add [2]
//     Loop i=2 → take 3
//         path = [2,3]
//         Add [2,3]
//     Backtrack → remove 3
// Backtrack → remove 2

// Loop i=2 → take 3
//     path = [3]
//     Add [3]
// Backtrack → remove 3

// 194. Subsets II

// Problem:
// Like 193, but array may contain duplicates — return only unique subsets.
//basicaly we not want duplicate subset in ans
// Optimal TC:

// let arr= [1,2,2]

// function allSubsets(arr){
//     let ans=[]
    
//     function backTrack(idx,path){

       
              
//         ans.push([...path])
        
        
//         for(let i=idx ;i<arr.length; i++){
                  
                 
//                  if( i > idx && arr[i] ===arr[i-1]) continue;
//                  path.push(arr[i])
//                  backTrack(i+1,path)
//                  path.pop()
              
//         }

//     }
    
//      backTrack(0,[])
//     return ans
// }
// let res =allSubsets(arr)
// console.log(res)


// 195. Word Search

// Problem:
// Given an m×n board of letters and a word, return true if the word exists in the grid. The word can be constructed from
//  sequentially adjacent cells (horizontally or vertically).

// Optimal TC:

// 196. Palindrome Partitioning

// Problem:
// Given a string s, partition it into all possible palindrome partitions.

// Input: "aab"
// Output: [["a","a","b"],["aa","b"]]

// Optimal TC:

// 𝑂
// (
// 𝑛
// ⋅
// 2
// 𝑛
// )
// O(n⋅2
// n
// ) with palindrome memoization.

// 197. Restore IP Addresses

// Problem:
// Given a string of digits, return all possible valid IP address combinations.

// Input: "25525511135"
// Output: ["255.255.11.135","255.255.111.35"]

// Optimal TC:

// 𝑂
// (
// 1
// )
// O(1) branches bounded by 4 segments → practical constant factor, but worst-case 
// 𝑂
// (
// 3
// 4
// )
// O(3
// 4
// ).

// 198. N-Queens

// Problem:
// Place n queens on an n×n chessboard so that no two queens attack each other. Return all solutions.

// Optimal TC:

// Backtracking with column & diagonal constraints: 
// 𝑂
// (
// 𝑛
// !
// )
// O(n!).

// Hard (2)
// 199. N-Queens II

// Problem:
// Same as 198, but return only the count of distinct solutions.

// Optimal TC:

// Same as 198 but faster in practice since no board construction.

// 200. Sudoku Solver

// Problem:
// Write a program to solve a Sudoku puzzle by filling empty cells with digits 1–9 so that each row, column, and 3×3 box contains all digits exactly once.

// Optimal TC:

// Backtracking with constraint propagation: worst-case 
// 𝑂
// (
// 9
// 𝑚
// )
// O(9
// m
// ), m = number of empty cells.




//lengitude laptitude
