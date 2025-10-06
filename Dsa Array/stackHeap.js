//stack     //reaming 5     total 20          // heap  total 15 reaminng 7
  
 


// A stack is a linear data structure that stores elements in a particular order and follows the principle:
// LIFO – Last In, First Out
// This means the last element added to the stack will be the first one removed — like stacking plates: you put the newest plate on top and take from the top.


// Easy (8)

// 216. Valid Parentheses

// Question:
// Given a string containing only (, ), {, }, [ and ], determine if the input string is valid.
// A string is valid if:

// Open brackets are closed by the same type of brackets.
// Open brackets are closed in the correct order.

// Example:
// Input: "()[]{}" → Output: true
// Input: "(]" → Output: false

// Optimal Approach: Use a stack to push opening brackets and pop when matching closing bracket appears.
// TC: O(n), SC: O(n).

// let str="(){}[]"

// let stack=[]
// let isValid=false
// for(let i=0; i<str.length; i++){
//     let ch=str[i]
//     if(ch=="("  || ch== "{" || ch =="["){
//         stack.push(ch)
//     } else {
//         if (stack.length === 0) { // nothing to match with
//             isValid = false;
//             break;
//         }

//         let top = stack[stack.length - 1]; // last opening bracket

//           // check if current closing matches the top opening
//         if (
//             (ch === ")" && top === "(") ||
//             (ch === "}" && top === "{") ||
//             (ch === "]" && top === "[") ) 
//          {
//             stack.pop(); // m
//          }else{
//              isValid = false; // mismatch
//             break;
//          }
//     }

// }

// if (stack.length === 0) {
//     isValid = true;
// }

// console.log(isValid); // true


// A queue is a linear data structure that stores elements in a sequence and follows the rule:
// FIFO – First In, First Out
// This means the first element you add will be the first one removed — just like
//  people standing in a line at a ticket counter.

// Example

// Think of a queue in real life:
// enqueue(10) → [10]
// enqueue(20) → [10, 20]
// dequeue() → removes 10 → [20]
// enqueue(30) → [20, 30]
// Order: The element that came first leaves first.

// Memory Representation
// A queue can be implemented:
// Using an array → fixed size unless using circular queue technique.
// Using a linked list → dynamic size.

// Types of Queues
// Simple Queue → FIFO
// Circlar Queue → connects end to front to reuse space.
// Deque (Double-ended queue) → insertion/removal from both ends.
// Priority Queue → elements removed based on priority, not order.

// Real-World Examples
// Ticket booking lines
// Printer job scheduling
// Call center waiting lines
// CPU task scheduling

// 217. Implement Queue using Stacks

// Question:
// Implement a queue using two stacks (push, pop, peek, and empty).
// Example:
// MyQueue q = new MyQueue();
// q.push(1);
// q.push(2);
// q.peek(); // returns 1
// q.pop(); // returns 1
// Optimal Approach: Use two stacks:
// One for input, one for output.
// Amortized O(1) operations.
// TC: Push: O(1), Pop/Peek: O(1) amortized.


// let stackIn=[]
// let stackOut=[]

// function queue(){
     
//     this.push =(val)=>{stackIn.push(val)}
    
    
// }

// let MyQueue = new queue()
// MyQueue.push(1)
// MyQueue.push(2)
// MyQueue.push(3)
//  console.log(stackIn)

//  let top1 = stackIn.length-1 ; 
//  while( top1 >=0 ){
//     stackOut.push(stackIn[top1])
//     top1--
//  }
//  console.log(stackOut)

// 218. Implement Stack using Queues
// Question:
// Implement a stack using queues (push, pop, top, and empty).
// Optimal Approach:
// Use one queue: push normally, then rotate elements so top stays at front.
// TC: Push: O(n), Pop/Top: O(1).

// function StackUsingQueues() {
//     this.queue = [];

//     // Push element x onto stack
//     this.push = (x) => {
//         this.queue.push(x);
//         // Rotate all elements except the new one
//         for (let i = 0; i < this.queue.length - 1; i++) {
//             this.queue.push(this.queue.shift());
//         }
//     };

//     // Removes the element on top of the stack
//     this.pop = () => {
//         return this.queue.shift();
//     };

//     // Get the top element
//     this.top = () => {
//         return this.queue[0];
//     };

//     // Return whether the stack is empty
//     this.empty = () => {
//         return this.queue.length === 0;
//     };
// }

// // Example usage:
// let mystack = new StackUsingQueues();
// mystack.push(1); // stack: [1]
// mystack.push(2); // stack: [2,1]
// mystack.push(3); // stack: [3,2,1]

// console.log(mystack.top());   // 3
// console.log(mystack.pop());   // 3
// console.log(mystack.top());   // 2
// console.log(mystack.empty()); // false

// 🔎 Explanation

// After pushing 1: [1]

// Push 2: rotate → [2,1]

// Push 3: rotate → [3,2,1]

// Now the front of the queue always acts like the top of the stack.

// pop() → removes 3

// top() → peeks 2

// empty() → false until everything is popped

// In JavaScript, .shift() is an array method that:

// Removes the first element from an array (index 0).

// Returns that removed element.

// Shifts all remaining elements one position left (so index 1 becomes 0, 2 becomes 1, etc.).

// Changes the length of the array.











// 219. Min Stack

// Question:
// Design a stack that supports push, pop, top, and retrieving the minimum element in constant time.

// Optimal Approach: Use two stacks — main stack and min stack to track current minimum.
// TC: O(1) per operation.
// A Min Stack is a special kind of stack data structure that, in addition to the usual stack operations (push, pop, top, empty), can also return the minimum element in the stack in constant time (O(1)).

// 🔎 Normal Stack vs Min Stack

// Normal Stack → Can push, pop, and top.
// But if you want to find the minimum, you’d have to scan the whole stack → O(n).

// Min Stack → Keeps track of the minimum element at every state of the stack, so getMin() is always O(1).







// 220. Baseball Game

// Question:
// You’re keeping score in a baseball game with special rules:

// Integer: record that score.
// "+": record sum of previous two scores.
// "D": record double of previous score.
// "C": invalidate(remove) previous score.

// Example:

// Input: ["5","2","C","D","+"]
// Output: 30


// Optimal Approach: Use a stack to store valid scores.
// TC: O(n).

// Step 1 → "5"
// Record 5.
// Scores = [5]

// Step 2 → "2"
// Record 2.
// Scores = [5, 2]

// Step 3 → "C"
// Invalidate (remove) the previous score (2).
// Scores = [5]

// Step 4 → "D"
// Double the previous score (5 × 2 = 10).
// Add 10.
// Scores = [5, 10]

// Step 5 → "+"
// Add the previous two scores (5 + 10 = 15).
// Record 15.

// Scores = [5, 10, 15]
// Final Sum 5 + 10 + 15 = 30


// let  arr=["5","2","C","D","+"]

// let stack=[]

// let sum=0;
// for(let i=0; i<arr.length; i++){

//     if(arr[i] == "C"){
        
//         sum -=stack.pop()
        
//     }else if(arr[i] =="D"){
//         let val=stack[stack.length-1] *2 
//         stack.push(val)
//         sum+=val;
//     }else if( arr[i] =="+"){
//         let  val =stack[stack.length-1] + stack[stack.length-2]
        
//          stack.push(val)
//          sum+=val
//     }else{
//         let val=parseInt(arr[i])
//         stack.push(val)    //we use parse int becausein array all values are string so for calculation we convert in number trough parsInt
//         sum+=val
//     }
// }
// console.log(stack)

// console.log(sum)

// 221. Next Greater Element I
// Question:
// Given two arrays nums1 and nums2, where nums1 is a subset of nums2, find the next greater element for each
//  element in nums1 in nums2.
// For every element of nums1, search in nums2 and find the first greater number to its right. If it doesn’t exist, return -1.
// nums1 = [4,1,2]
// nums2 = [1,3,4,2]
// Output: [-1, 3, -1]
// Optimal Approach: Monotonic decreasing stack + hash map.
// TC: O(n).



// function findNextGrater(){

//     let nums1 = [4,1,2]
//     let nums2 = [1,3,4,2]
//     let stack=[]
//     let map= new Map()
//     for(let i=nums2.length-1; i>=0; i--){
   
//     let num=nums2[i]
//     // Pop smaller or equal elements from stack
//     while(stack.length >0 && stack[stack.length-1] <= num){  
//          stack.pop()
//     }
//       // If stack is empty, no greater element
//     if(stack.length ===0){
//         map.set(num ,-1)
//     }else{
//          map.set(num ,stack[stack.length-1])
//     }
//      // Push current number onto stack
//     stack.push(num)
  
      
//     }
//    return nums1.map(num=>map.get(num))
// }

// let res=findNextGrater()
// console.log(res)

// Step 1: Process nums2 with stack (right → left)

// We will build a map that stores next greater element for each number in nums2.
// Stack will maintain elements in monotonic decreasing order.

// i = 3 → num = 2

// Stack = []

// Nothing greater → map.set(2, -1)

// Push 2 → stack = [2]

// i = 2 → num = 4

// Stack = [2]

// Top = 2 (≤ 4) → pop

// Stack empty → map.set(4, -1)

// Push 4 → stack = [4]

// i = 1 → num = 3

// Stack = [4]

// Top = 4 (> 3) → keep

// map.set(3, 4)

// Push 3 → stack = [4, 3]

// i = 0 → num = 1

// Stack = [4, 3]

// Top = 3 (> 1) → keep

// map.set(1, 3)

// Push 1 → stack = [4, 3, 1]

// Step 2: Built Map
// map = {
//   2 → -1,
//   4 → -1,
//   3 → 4,
//   1 → 3
// }

// Step 3: Build result for nums1 = [4,1,2]

// For 4 → map.get(4) = -1

// For 1 → map.get(1) = 3

// For 2 → map.get(2) = -1

// 👉 Final Answer = [-1, 3, -1]


// 222. Backspace String Compare

// Question:
// Given two strings s and t, return true if they are equal after applying backspace #.

// Optimal Approach: Two-pointer from end or stack simulation.
// TC: O(n), SC: O(1) (two-pointer).

// Problem restated in simple words:
// We are given two strings s and t.vEach string may contain: normal characters (like a, b, c, …)

// backspace symbol #, which means delete the character just before it (if any).
// After applying all the backspaces, we need to check:👉 Do both strings become the same final string?
// Important clarifications & edge cases

// Multiple '#' in a row can delete multiple preceding characters, possibly emptying the text.
// '#' at the very beginning has no effect (nothing to delete).
// The two strings are processed separately; backspaces don’t “cross over” between s and t.
// Any characters other than '#' are treated as normal characters (digits, punctuation, etc.).
// Output is a single boolean (true/false).


// Example 1:

// s = "ab#c"
// t = "ad#c"

// For s:
// "ab#c" → 'b' is deleted because of # → "ac".
// For t:

// "ad#c" → 'd' is deleted because of # → "ac".

// ✅ Both become "ac" → return true.

//ans1 Two-pointer from end





// ans-2stack simulation approch . TC= O(n + m) (n = length of s, m = length of t)
// let s = "ab#c"
// let t = "ad#c"

// function buildStack(str) {
//     let stack = []
//     for (let ch of str) {
//         if (ch === "#") {
//             stack.pop()
//         } else {
//             stack.push(ch)
//         }
//     }
//     return stack
// }

// let stack1 = buildStack(s)
// let stack2 = buildStack(t)

// let isEqual = stack1.join("") === stack2.join("")
// console.log(isEqual) // true





// 223. Remove All Adjacent Duplicates In String

// Question:
// Given a string s, repeatedly remove adjacent duplicates until none remain.

// Example:
// Input: "abbaca" → Output: "ca"

// Here "bb" is an adjacent duplicate.
// After removing "bb", string becomes "aaca".
// Now "aa" is also an adjacent duplicate.

// Optimal Approach: Stack to push characters and pop if same as top.
// TC: O(n).

// let str="abbaca"
// let stack=[]

// for(let i=0; i<str.length; i++){
//     if(str[i] == stack[stack.length-1]){
//         stack.pop()
//     }else{
//        stack.push(str[i])
//     }

    
// }
// console.log(stack.join(""));

// Medium (10)
// 224. Daily Temperatures
// Given daily temperatures, return an array where each position shows days to wait until a warmer temperature.
//  If none, 0.
// input temperatures = [73, 74, 75, 71, 69, 72, 76, 73]  out=[1, 1, 4, 2, 1, 1, 0, 0]
// Optimal Approach: Monotonic decreasing stack storing indices.
// TC: O(n).
// A monotonic decreasing stack means:
// It’s a stack where the values (or the values they represent) are always in decreasing order from bottom to 
// top. In the Daily Temperatures problem, instead of storing actual temperatures, we store indices of days.
// While iterating through the array:
// If the current temperature is greater than the temperature at the index stored on top of the stack → we pop 
// (because we just found a warmer day for that index).
// Otherwise, we push the current index to maintain the decreasing order.
// "Monotonic" = always ordered (here, decreasing).
// "Stack storing indices" = we store day indices, not the actual values, because we need to calculate distance (currentIndex - prevIndex).


// let  temp = [73, 74, 75, 71, 69, 72, 76, 73]
// let stack=[]
// let res = new Array( temp.length).fill(0)

// for(let i=0; i<temp.length; i++){
     
//     //   console.log(stack.length)
//      while(stack.length !==0 && temp[i]>temp[stack[stack.length-1]]){
       
//         let prevIndex =stack.pop()
//         res[prevIndex] = i - prevIndex  // distance here we  minus current index ele to prvIndex ele so  next warmwer day is come  for the prv index elem 
//     }
//        stack.push(i)
    

// }

// console.log(res)




// 225. Next Greater Element II    //apnacolege L-73

// Question: Like Next Greater Element I, but nums is circular.
// Question Understanding
// You are given an array nums (say length = n).
// For each element, you need to find the next greater element — but the array is circular.
// Circular means after the last element, it continues again from the start.
// If no greater element exists, return -1.

// Optimal Approach: Double traversal using modulo index, monotonic stack.
// TC: O(n).


// let nums = [1, 2, 3,4,3]

// let n=nums.length
// let stack=[]
// let ans=[]

// for(let i=2*n-1;  i>=0; i--){
    
//      while(stack.length !==0 && nums[stack[stack.length-1]]<=nums[i%n]){
//          stack.pop()
//      }
//      ans[i%n]=stack.length ===0 ? -1 : nums[stack[stack.length-1]]
//       stack.push(i%n)
// }
// console.log(ans)
//here we use i%n because we run our for loop two double legnth of our nums we do this because we have two find 
// next greter element in  circuler array so our last elem of arr is connected to first so instent of cycle we let 
// [1, 2, 3,4,3][1, 2, 3,4,3]because it work like cycle so nnow our legnth is 2*n-1=9 so we run the loop in all
//elem   but  we have fix indexin ans theat in input so we use i%n  for ex
// we have index 1 elemin 1 index is 3 but our loop when run 2*n-1 so in any some point index is 5,6,7,8etc but
//  it not in our orignal array so we use i%n so if i=5 and n is leghnth of orignal arr =4 so 5%4 =1 so its 
// index 1 and index 1 is in our orignal aary and if we see the elem of index 6 is same as ele of index 1 so 
// this is logic and we not need to cretae copy like [1, 2, 3,4,3][1, 2, 3,4,3] for perform cycle we only took 
// double  legnth and i%n




// 226. Validate Stack Sequences

// Question:
// Given two integer sequences pushed and popped, check if they could represent a valid push/pop sequence.
// Optimal Approach: Simulate with stack.
// TC: O(n).
// We are given two sequences:
// pushed: the order in which numbers are pushed into a stack.
// popped: the order in which numbers are popped from the stack.
// We need to check if the given popped sequence could actually happen when performing push and pop operations
//  on the stack, starting with the pushed order.


// let pushed = [1, 2, 3, 4, 5]  
//  let popped = [4, 5, 3, 2, 1]
// let stack=[]
// let  isValid=false
//     let j=0
//  for(let i of pushed){
 
//      stack.push(i)
//      while(stack.length>0 && stack[stack.length-1] == popped[j]){
//         stack.pop()
//         j++
//      }

    
//  }
//   if(stack.length === 0){
//         isValid=true
//      }
// console.log(isValid ,stack)
// //in this if in end stack is empty meanse the order is corect
// You’re saying:

// 👉 “In a stack, if I push everything, the pop order is just the reverse. But here, popped = [4, 5, 3, 2, 1]. That’s not exactly reverse of pushed = [1, 2, 3, 4, 5]. So how is it possible?”

// Let’s carefully walk through it.

// 1. If we push all, then pop all

// Yes ✅ you are correct:

// pushed = [1, 2, 3, 4, 5]


// If we push everything first, then pop everything:

// popped = [5, 4, 3, 2, 1]   (exact reverse)

// 2. But! We don’t need to push everything first

// In this problem, you are allowed to:

// Push some numbers.

// Then pop immediately (before pushing all others).

// Then push more, then pop again.

// This is the key difference!



// 227. Decode String

// Question:
// Given an encoded string like "3[a2[c]]", decode it to "accaccacc".
// Optimal Approach: Stack for characters and numbers.
// TC: O(n).

// You are given a string that is encoded using a special pattern:

// A number followed by square brackets → means repeat the substring inside the brackets that many times.
// Example:

// "3[a]" means "a" repeated 3 times → "aaa".
// "2[ab]" means "ab" repeated 2 times → "abab".
// The tricky part is that the encoding can be nested:
// "3[a2[c]]"
// Inside the brackets: "2[c]" means "cc".
// Then "a" + "cc" = "acc".
// Finally repeat 3 times → "accaccacc".

// Things to notice in the question:

// Nested patterns → You must decode inside brackets first, then outside.

// Numbers can have multiple digits → "12[a]" means 12 times "a".

// Order matters → The decoded string should follow the order of the input.



// 228. Remove K Digits
// Question:
// Given a number as string num and integer k, remove k digits to get smallest possible number.

// Optimal Approach: Monotonic increasing stack.
// What is a Monotonic Stack?

// A monotonic stack is just a normal stack (LIFO), but with one extra rule:
// 👉 It keeps its elements in a specific order (either always increasing or always decreasing).

// Monotonic Increasing Stack → The elements inside are kept in increasing order (bottom to top).
// Monotonic Decreasing Stack → The elements inside are kept in decreasing order (bottom to top).
// TC: O(n).


// let num = "1432219";
//  let k = 3
//  let stack=[]
//  let ans=[]
//   let j=0
//  for(let i=0; i<num.length; i++){
    
//     while(stack.length !==0 && stack[stack.length-1]>num[i] && j<k){
//           console.log(j)
//         stack.pop()
//         j++
//     }
//     stack.push(num[i])
//  }

// console.log(stack)



// function removeKdigits(num, k) {
//   if (k >= num.length) return "0"; // remove all digits -> 0

//   let stack = [];
//   let removed = 0;

//   for (let i = 0; i < num.length; i++) {
//     const ch = num[i];

//     // while we can remove and the top of stack is bigger than current digit,
//     // pop to make the number smaller (monotonic increasing property)
//     while (
//       stack.length > 0 &&
//       Number(stack[stack.length - 1]) > Number(ch) &&
//       removed < k
//     ) {
//       stack.pop();
//       removed++;
//     }

//     stack.push(ch);
//   }

//   // If we still haven't removed k digits, remove from the end
//   while (removed < k) {
//     stack.pop();
//     removed++;
//   }

//   // Build result and remove leading zeros
//   let result = stack.join('').replace(/^0+/, '');

//   // If empty after trimming zeros, return "0"
//   return result === '' ? '0' : result;
// }

// // Example tests
// console.log(removeKdigits("1432219", 3)); // "1219"
// console.log(removeKdigits("10200", 1));   // "200"
// console.log(removeKdigits("10", 2));      // "0"
// console.log(removeKdigits("112", 1));     // "11"
// console.log(removeKdigits("100200", 1));  // "200"






// 229. Asteroid Collision

// Question:
// Given a list of asteroids, each moving left or right, return their state after collisions.
// You are given an array asteroids of integers representing asteroids moving in space.
// Each asteroid’s absolute value represents its size.
// The sign represents its direction:
// Positive (+) → moving right
// Negative (-) → moving left
// All asteroids move at the same speed.
// When two asteroids moving in opposite directions collide: The smaller one explodes.
// If both are the same size → both explode.
// Asteroids moving in the same direction never collide.
// Return the state of asteroids after all collisions.
// // Optimal Approach: Stack simulation.
// TC: O(n).


// let asteroids = [5, 10, -5]
// let stack =[]

// for (let i=0; i<asteroids.length; i++){
//      let destroyed = false;
//     let curr=asteroids[i]
//     while(stack.length !==0 && ( stack[stack.length-1]>0 && asteroids[i]<0)){
//         // Collision only happens when the top of stack is moving right (positive) and the current asteroid is moving left (negative).
//        if(Math.abs(stack[top]) < Math.abs(curr)) {
//          stack.pop();
//          continue;     //if top is destroyed it continue and check next top
//        } else if (Math.abs(stack[top]) === Math.abs(curr)) {
//             stack.pop();
//             destroyed = true; // both destroyed
//             break;
//        } else {  //Math.abs(stack[top]) > Math.abs(curr))
//              destroyed = true; // current destroyed
//              break;
//        }

//     }
//     if(!destroyed){
//          stack.push(curr)   

//     }

    
// }

// console.log(stack)



// 230. Online Stock Span

// Question:
// Design a class that returns the stock price span for each day.

// Optimal Approach: Monotonic stack of price-span pairs.
// TC: O(1) amortized per query.
// सवाल क्या है?

// यह सवाल स्टॉक (share market price) से जुड़ा है।

// तुम्हें रोज़ाना एक-एक करके स्टॉक का दाम दिया जाएगा।

// हर दिन तुम्हें यह बताना है कि आज के दाम का span क्या है।

// 🔹 Span का मतलब क्या है?

// किसी भी दिन का span =
// 👉 आज से पीछे की तरफ लगातार कितने दिन ऐसे थे जिनका दाम आज के दाम से कम या बराबर था।

// गिनती हमेशा आज से शुरू होगी (तो कम से कम 1 दिन तो होगा ही)।

// फिर पीछे जाओ — कल, परसों, उसके पहले…

// जैसे ही तुम्हें कोई ऐसा दिन मिलता है जब दाम आज से ज्यादा हो, वहीं रुक जाना है।

// 🔹 Example (उदाहरण)

// मान लो दाम इस तरह आते हैं:
// [100, 80, 60, 70, 60, 75, 85]

// अब span निकालते हैं:

// Day 1 → Price = 100 → Span = 1 (पहला दिन है, बस आज ही)

// Day 2 → Price = 80 → Span = 1 (कल का 100, आज से बड़ा है → रुक जाओ)

// Day 3 → Price = 60 → Span = 1 (कल का 80 बड़ा है → रुक जाओ)

// Day 4 → Price = 70 → Span = 2 (70 ≥ 60, लेकिन 80 > 70 → रुक जाओ)

// Day 5 → Price = 60 → Span = 1 (कल का 70 बड़ा है → रुक जाओ)

// Day 6 → Price = 75 → Span = 4 (75 ≥ 60, ≥ 70, ≥ 60, लेकिन 80 > 75 → रुक जाओ)

// Day 7 → Price = 85 → Span = 6 (85 ≥ 75, ≥ 60, ≥ 70, ≥ 60, ≥ 80, लेकिन 100 > 85 → रुक जाओ)

// 👉 Final spans = [1, 1, 1, 2, 1, 4, 6]

// 🔹 असल में करना क्या है?

// तुम्हें एक class बनानी है, जैसे StockSpanner.

// इसमें एक function होगा next(price).

// हर बार जब तुम्हें नया दाम मिलेगा (price),
// → तुम आज का span calculate करोगे और return करोगे।

// मतलब input एक बार में पूरा array नहीं मिलेगा।
// बल्कि तुमको रोज़-रोज़ एक price दिया जाएगा और तुम्हें उसी समय उसका span निकालकर देना है।

// let stack=[]

// let ans=[]
// class stockSpan{
      
//      next=(price)=>{
          
//          let span = 1   // हर बार reset
//         while(stack.length !==0 && stack[stack.length-1][0] <= price){
         
//              span+=stack[stack.length-1][1]
//               stack.pop()
//           }

//           stack.push([price, span])
//         ans.push(span)
//      }
// }

// let res= new stockSpan
// res.next(100)
// res.next(80)
// res.next(60)
// res.next(70)
// res.next(60)
// res.next(75)
// res.next(85)
// console.log(ans)
// हम stack में हमेशा (price, span) की जोड़ी रखते हैं।

// जब नया price आता है → stack के पीछे से check करते हैं।

// अगर top price छोटा या बराबर है → तो उसका पूरा span current में जोड़ देते हैं।

// Pop करके आगे बढ़ते हैं।



// // 231. Score of Parentheses
// // Question: Given a balanced parentheses string, compute its score:
// // () = 1
// // AB = A + B
// // (A) = 2 * A
// // Optimal Approach: Stack or depth counting.
// // TC: O(n).
// // तुम्हें एक balanced parentheses string दी जाती है (सिर्फ '(' और ')' से बनी, और ठीक तरह से बंद/खुली)।
// // इस string का score निकालना है—नीचे दिए गए नियमों से:
// // () की value 1 होती है.
// // Concatenation (जोड़ना): अगर कोई balanced strings A और B साथ में हैं (यानी AB), तो score A + B होगा।
// // Example: ()() = () + () ⇒ 1 + 1
// // Nesting (अंदर लपेटना): अगर कोई balanced string A को एक pair से घेरा है, यानी (A), तो score 2 × A होगा।
// // Example: (()) = 2 × () ⇒ 2 × 1
// // संक्षेप में: साइड-बाय-साइड रखेंगे ⇒ जोड़ (sum)
// // अंदर लपेटेंगे ⇒ दो गुना (double)

// let str="()(())"
// let sum=0;
// let stack=[]
// for(let i=0 ; i<str.length; i++){
    

//      let ch=str[i]
//      if(ch === "("){
//        stack.push(ch)
//      }
//      if(ch==")"){
          
//      }
     
// }


// 232. Minimum Add to Make Parentheses Valid

// Question:
// Return minimum number of parentheses to add to make string valid.
// Optimal Approach: Count balance and unmatched closings.
// TC: O(n).

// 233. Remove Invalid Parentheses

// Question:
// Remove minimum parentheses to make string valid and return all results.

// Optimal Approach: BFS or DFS pruning.
// TC: BFS worst case: O(2ⁿ), optimized with pruning.

// Hard (2)
// 234. Largest Rectangle in Histogram

// Question:
// Given an array of bar heights, find the area of largest rectangle in histogram.

// Optimal Approach: Monotonic increasing stack of indices.
// TC: O(n).

// 235. Maximal Rectangle

// Question:
// Given a binary matrix, find the largest rectangle of 1’s.

// Optimal Approach: Treat each row as histogram and apply Largest Rectangle in Histogram algorithm.
// TC: O(m × n).





// Easy (5)
// 201. Kth Largest Element in a Stream

// Question: You are continuously given a stream of integers. You need to always return the kth largest
//  element after each insertion.
// Approach: Maintain a min-heap of size k. Insert numbers, if heap size > k, pop the smallest. The root 
// of the heap is the kth largest.

// Optimal TC:  Insert: O(log k)Query: O(1)

// Heap हमेशा binary tree (array से represent) होता है जहाँ:

// Parent index = Math.floor((i-1)/2)

// Left child = 2*i + 1

// Right child = 2*i + 2

// और Min-Heap rule: Parent हमेशा अपने children से छोटा होता है।
// class MinHeap {
//     constructor() {
//         this.heap = [];
//     }

//     // swap utility
//     swap(i, j) {
//         [this.heap[i], this.heap[j]] = [this.heap[j], this.heap[i]];
//     }

//     // push element
//     push(val) {
//         this.heap.push(val);
//         this.bubbleUp();
//     }

//     // pop smallest element
//     pop() {
        // if (this.heap.length === 1) return this.heap.pop();
        // let root = this.heap[0];
        // this.heap[0] = this.heap.pop();
        // this.bubbleDown();
        // return root;
//     }

//     // move last element up
//     bubbleUp() {
        // let i = this.heap.length - 1;
        // while (i > 0) {
        //     let parent = Math.floor((i - 1) / 2);
        //     if (this.heap[parent] > this.heap[i]) {
        //         this.swap(parent, i);
        //         i = parent;
        //     } else break;
        // }
//     }

//     // move root down
    // bubbleDown() {
    //     let i = 0;
    //     let n = this.heap.length;
    //     while (true) {
    //         let left = 2 * i + 1, right = 2 * i + 2, smallest = i;

    //         if (left < n && this.heap[left] < this.heap[smallest]) smallest = left;
    //         if (right < n && this.heap[right] < this.heap[smallest]) smallest = right;

    //         if (smallest !== i) {
    //             this.swap(i, smallest);
    //             i = smallest;
    //         } else break;
    //     }
    // }

//     top() {
//         return this.heap[0];
//     }

//     size() {
//         return this.heap.length;
//     }
// }


// class KthLargest {
//     constructor(k, nums) {
//         this.k = k;
//         this.minHeap = new MinHeap();

//         for (let num of nums) {
//             this.add(num);
//         }
//     }

//     add(val) {
//         this.minHeap.push(val);
//         if (this.minHeap.size() > this.k) {
//             this.minHeap.pop(); // remove smallest if size > k
//         }
//         return this.minHeap.top(); // kth largest
//     }
// }
// // // Example dry run
// let kth = new KthLargest(3, []); 
// console.log(kth.add(4));  // step1
// console.log(kth.add(5));  // step2
// console.log(kth.add(8));  // step3
// console.log(kth.add(2));  // step4
// console.log(kth.add(10)); // step5
// console.log(kth.add(9));  // step6
// console.log(kth.add(4));  // step7
// {****************
// // 1. LeetCode / Interview coding platform

// // LeetCode, GeeksforGeeks जैसी जगहों पर अगर C++ / Java use करोगे, तो वहाँ built-in priority queue / heap होता है।

// // C++ → priority_queue

// // Java → PriorityQueue

// // Python → heapq

// // 🚀 लेकिन JavaScript में direct min-heap / max-heap built-in नहीं है।
// // 👉 इसलिए JS में या तो खुद से class लिखना पड़ेगा (जैसे तुमने लिखा), या फिर किसी library का use करना पड़ेगा।

// // 2. Library use करना (Shortcut for JS)

// // अगर तुम real-world project में हो (LeetCode नहीं), तो npm से install कर सकते हो:

// // npm install heap-js


// // Example:

// // import { MinHeap } from 'heap-js';

// // const heap = new MinHeap();

// // heap.push(5);
// // heap.push(3);
// // heap.push(8);

// // console.log(heap.pop()); // 3 (smallest)
// }



// 202. Last Stone Weight

// Question: You are given stones with weights. Each time, smash the two heaviest stones: if equal → both destroyed, 
// if not → insert the difference back. Return the weight of the last stone (or 0 if none).

// हर बार तुम्हें सबसे भारी दो stones निकालने हैं।
// अगर उनका weight बराबर है → दोनों टूट जाएँगे (destroy)।
// अगर उनका weight अलग है → heavier stone टूटकर छोटा हो जाएगा (difference बच जाएगा), और वो difference वाला stone वापस डालना है।
// ये process तब तक चलती रहेगी जब तक 0 या 1 stone बचा हो।
// 👉 Output: अगर कोई stone बचा तो उसका weight return करो, नहीं तो 0 return करो।

// Approach: Use a max-heap to always get the 2 heaviest stones.
// Optimal TC: O(n log n) (each heap operation O(log n) for n stones).



// let stones=[2, 7, 4, 1, 8, 1]

// class MaxHeap{
//   constructor(){
//     this.heap=[]
//   }

//   // Helper: swap two indices
//   swap(i, j) {
//     [this.heap[i], this.heap[j]] = [this.heap[j], this.heap[i]];
//   }

//   // Insert value into heap
//   push(val) {
//     this.heap.push(val);
//     this.bubbleUp(this.heap.length - 1);
//   }

//   // Maintain max-heap property after insert
//   bubbleUp(index) {
//     while (index > 0) {
//       let parent = Math.floor((index - 1) / 2);
//       if (this.heap[parent] < this.heap[index]) {
//         this.swap(parent, index);
//         index = parent;
//       } else {
//         break;
//       }
//     }
//   }

//   // Remove max element (root)
//   pop() {
//     if (this.heap.length === 0) return null;
//     if (this.heap.length === 1) return this.heap.pop();

//     let max = this.heap[0];
//     this.heap[0] = this.heap.pop();
//     this.bubbleDown(0);
//     return max;
//   }

//   // Maintain heap after removal
//   bubbleDown(index) {
  
//     while (true) {
//       let left = 2 * index + 1, right = 2 * index + 2;
//       let largest = index;

//       if (left < this.heap.length && this.heap[left] > this.heap[largest])  largest = left;
//       if (right < this.heap.length && this.heap[right] > this.heap[largest])   largest = right;


//       if (largest !== index) {
//         this.swap(index, largest);
//         index = largest;
//       } else  break;
//     }
//   }

//      length() {
//         return this.heap.length;
//     }
// }

// function returnWeight(stones){

//       let heap =new MaxHeap()

//         // Push all stones into heap
//      for (let stone of stones) {
//         heap.push(stone);
//        }
        

//      while(heap.length() >1){
//           let stone1 = heap.pop(); // heaviest
//            let stone2 = heap.pop(); // second heaviest
// //the condition if (stone1 !== stone2) fails,so we don’t push anything back into the heap.That means both stones are destroyed ✅
//           if(stone1 != stone2){
//            heap.push(stone1 - stone2)
    
//            }
//      }
       
     
//        // If one stone left, return it, else return 0
//         return heap.length() === 1 ? heap.pop() : 0;

// }


// console.log(returnWeight(stones))

// 203. Relative Ranks      //506
// Question: Given athletes’ scores, assign ranks. Top 3 get medals: “Gold Medal”, “Silver Medal”, “Bronze Medal”, rest get ranks as numbers.
// Approach: Use a max-heap or sorting. Push scores into heap with indices, pop to assign ranks.
// Optimal TC:
// Sorting: O(n log n)
// Heap: O(n log n)
// You are given an integer array score of size n, where score[i] is the score of the ith athlete in a competition. All the scores are 
// guaranteed to be unique.The athletes are placed based on their scores, where the 1st place athlete has the highest score, the 2nd 
// place athlete has the 2nd highest score, and so on. The placement of each athlete determines their rank:
// The 1st place athlete's rank is "Gold Medal".
// The 2nd place athlete's rank is "Silver Medal".
// The 3rd place athlete's rank is "Bronze Medal".
// For the 4th place to the nth place athlete, their rank is their placement number (i.e., the xth place athlete's rank is "x").
// Return an array answer of size n where answer[i] is the rank of the ith athlete.

 

// let scores = [10, 3, 8, 9, 4];
// let n = scores.length;
// let pairs = [];
// let ans = [];

// // Step 1: Store [score, index]
// for (let i = 0; i < n; i++) {
//     pairs.push([scores[i], i]);
// }

// // Step 2: Manual Merge Sort (Descending by score)
// function mergeSort(arr) {
//     if (arr.length <= 1) return arr;

//     let mid = Math.floor(arr.length / 2);
//     let left = mergeSort(arr.slice(0, mid));
//     let right = mergeSort(arr.slice(mid));

//     return merge(left, right);
// }

// function merge(left, right) {
//     let result = [];
//     let i = 0, j = 0;

//     while (i < left.length && j < right.length) {
//         if (left[i][0] >= right[j][0]) {   // descending order
//             result.push(left[i]);
//             i++;
//         } else {
//             result.push(right[j]);
//             j++;
//         }
//     }

//     // add remaining
//     while (i < left.length) {
//         result.push(left[i]);
//         i++;
//     }
//     while (j < right.length) {
//         result.push(right[j]);
//         j++;
//     }

//     return result;
// }

// pairs = mergeSort(pairs);  // O(n log n)

// // Step 3: Assign ranks
// for (let i = 0; i < n; i++) {
//     let idx = pairs[i][1];
//     if (i === 0) ans[idx] = "Gold Medal";
//     else if (i === 1) ans[idx] = "Silver Medal";
//     else if (i === 2) ans[idx] = "Bronze Medal";
//     else ans[idx] = (i + 1).toString();
// }

// console.log(pairs, ans);

// 204. K Closest Points to Origin  #973

// Question: Given points in 2D (x, y), return k points closest to origin (0,0). Distance = x² + y².
// You may return the answer in any order. The answer is guaranteed to be unique (except for the order that it is in).
// Input: points = [[1,3],[-2,2]], k = 1
// Output: [[-2,2]]
// Explanation:
// The distance between (1, 3) and the origin is sqrt(10).
// The distance between (-2, 2) and the origin is sqrt(8).
// Since sqrt(8) < sqrt(10), (-2, 2) is closer to the origin.
// We only want the closest k = 1 points from the origin, so the answer is just [[-2,2]].
// Approach: Use a max-heap of size k to store closest points. If size > k, remove farthest.

// Optimal TC: O(n log k)

// let points = [[1,3],[-2,2]]  //10,8
// let k = 1

// class MaxHeap{

//   constructor(){
//     this.heap=[]
//   }

//     swap(i, j) {
//     [this.heap[i], this.heap[j]] = [this.heap[j], this.heap[i]];
//   }
//   push(val ,dis){
//      this.heap.push([val ,dis])
//      this.bubbleUp(this.heap.length - 1);

//   }

//   bubbleUp(idx){ 
//       while(idx>0){
//         let parent= Math.floor((idx-1)/2)           // this maintain higher element in first
//         if(this.heap[parent][1]<this.heap[idx][1]){
//           this.swap(parent, idx);
//          idx = parent;
//         }else break;
//       }
//   }
//   pop(){
//       if (this.heap.length === 1) return this.heap.pop();
//     let max =this.heap[0];                  //in 0 index highest element with the help of bubleup
//     console.log(max)
//     this.heap[0]= this.heap.pop()             //then we  pop up last ele and stor that in 0 indx
//     console.log(this.heap[0])
//     this.bubbleDown(0);
//     console.log(max)
//      return max;                             //its pop  highest elem
//   }
 
//     // Maintain heap after removal
//   bubbleDown(index) {
  
//     while (true) {
//       let left = 2 * index + 1, right = 2 * index + 2;
//       let largest = index;

//       if (left < this.heap.length && this.heap[left][1] > this.heap[largest][1])  largest = left;
//       if (right < this.heap.length && this.heap[right][1] > this.heap[largest][1])   largest = right;
//        console.log(largest,left, right ,this.heap.length)

//       if (largest !== index) {
//         this.swap(index, largest);
//         index = largest;
//       } else  break;
//     }
//   }
//   length(){
//     return this.heap.length
//   }
  
// }


// function findClosetPoints(points, k){
//     let heap= new MaxHeap()
   
   
//     for(let point of points){
//       let distance=point[0]*point[0] + point[1]*point[1]
//       heap.push(point ,distance)

//        if (heap.length() > k) {
//              heap.pop(); // remove fasthest
//      }

//     }
   
//     return heap.heap[0][1]    



// }

// let res=findClosetPoints(points, k)

//   console.log(res)




// 205. Meeting Rooms   #252

// Question: Given intervals of meeting times [start, end], check if a person can attend all meetings (i.e., no overlap).
// Approach: Sort intervals by start time, check overlap.
// 👉 The task is to check:
// Can one person attend all of these meetings?
// That means, do any two meetings overlap?

// If there’s an overlap → the person cannot attend all meetings.
//If no overlaps → the person can attend all meetings.// Optimal TC: O(n log n)


// let Intervals = [[7,10],[8,4]]
// let overlap=false

// function mergeSort(arr) {
//     if (arr.length <= 1) return arr;

//     let mid = Math.floor(arr.length / 2);
//     let left = mergeSort(arr.slice(0, mid));
//     let right = mergeSort(arr.slice(mid));
//     //  console.log(left, right ,mid)
//     return merge(left, right);
// }

// function merge(left, right) {
//     let result = [];
//     let i = 0, j = 0;

//     while (i < left.length && j < right.length) {
//         if (left[i][0] <= right[j][0]) {   // descending order
//             result.push(left[i]);
//             i++;
//         } else {
//             result.push(right[j]);
//             j++;
//         }
//     }

//     // add remaining
//     while (i < left.length) {
//         result.push(left[i]);
//         i++;
//     }
//     while (j < right.length) {
//         result.push(right[j]);
//         j++;
//     }

//     return result;
// }

// let ans= mergeSort(Intervals)
// console.log(ans)

// for(let i=0; i<ans.length-1; i++){
//     console.log(ans[i][1],ans[i+1][1])

//     if(ans[i][1]>ans[i+1][1]){
        
//         overlap=true
//        break; 
//     }
// }
// console.log(overlap)





// Medium (8)
// 206. Top K Frequent Elements  #347

// Question: Given an array, return the k most frequent elements.
// Approach: Count with hashmap → push into min-heap by frequency → keep top k.
// Optimal TC: O(n log k)

// class Minheap{
//       constructor(){
//         this.heap=[]
//       }

//       push(val){
//         this.heap.push(val)
//          this.bubbleup( this.heap.length - 1);
//       }
//       //     // swap utility
//     swap(i, j) {
//         [this.heap[i], this.heap[j]] = [this.heap[j], this.heap[i]];
//     }
//       bubbleup(idx){
               
//         while (idx > 0) {     //in thi smsalest element come in 0 index  because in heap parent is samest
//             let parent = Math.floor((idx - 1) / 2);      
//             if (this.heap[parent][1] > this.heap[idx][1]) {
//                 this.swap(parent, idx);
//                 idx = parent;
//             } else break;
//         }
//       }
//       pop(){
//         if (this.heap.length === 1) return this.heap.pop();
//         let root = this.heap[0];
//         this.heap[0] = this.heap.pop();
//         this.bubbleDown();
//         return root;
//       }
//        bubbleDown() {
//         let i = 0;
//         let n = this.heap.length;
//         while (true) {
//             let left = 2 * i + 1, right = 2 * i + 2, smallest = i;

//             if (left < n && this.heap[left] < this.heap[smallest]) smallest = left;
//             if (right < n && this.heap[right] < this.heap[smallest]) smallest = right;

//             if (smallest !== i) {
//                 this.swap(i, smallest);
//                 i = smallest;
//             } else break;
//         }
//     }

//       length(){
//         return  this.heap.length
//       }
// }


// let arr =[1,1,1,2,2,3] ;
// let k = 2
// let hashMap= new Map()
// for(let i=0; i<arr.length; i++){ 

//     hashMap.set(arr[i],  (hashMap.get(arr[i]) || 0) + 1)
    
// }
// console.log(hashMap)




// function findFreqEle(hashMap){
     
//     let heap=new Minheap()
      
//     for (let [num, freq] of hashMap) {
//         heap.push([num, freq]);   // push [element, frequency]
         

//         if(heap.length()>k){
//             heap.pop()                 // remove smallest frequenc
//         }
//     }
//      console.log(heap)
// }
//  findFreqEle(hashMap )







// 207. Kth Largest Element in an Array   #215

// Question: Given an array, find kth largest element.

// Approach: Min-heap of size k: O(n log k)  QuickSelect: O(n) average
// Optimal TC: O(n) (QuickSelect).

// same as 201 but Key Difference

// 207 (Array): One-shot problem. Input is all numbers at once.

// 201 (Stream): Ongoing problem. Input is arriving continuously. Must maintain result after every insertion.

// 👉 So, they are related, but not the same.

// If you solve 207, you only answer once.

// If you solve 201, you must be ready to answer after every update.



// 208. Find K Closest Elements    #658
// Question: Given sorted array and integer x, return k closest elements to x.
// Approach: Use binary search + two pointers. Or max-heap of size k.
// Optimal TC: O(log n + k)
// You need to return the k elements from arr that are closest to x.
// Rules:
// "Closest" means the absolute difference |arr[i] - x| is the smallest.
// If two numbers are equally close, pick the smaller number.
// The result must be sorted in ascending order.
// arr = [1,2,3,4,5], k = 4, x = 3
// Output: [1,2,3,4]

// let arr = [1,2,3,4,5];
// let k = 4;
// let x = 3;

// class MaxHeap{

//   constructor(){
//     this.heap=[]
//   }

//     swap(i, j) {
//     [this.heap[i], this.heap[j]] = [this.heap[j], this.heap[i]];
//   }
//   push(val ,dis){
//      this.heap.push([val ,dis])
//     this.bubbleUp(this.heap.length - 1);

//   }

//   bubbleUp(idx){ 
//       while(idx>0){
//         let parent= Math.floor((idx-1)/2)           // this maintain higher element in first
//         if(this.heap[parent][1]<this.heap[idx][1] || (this.heap[parent][1] === this.heap[idx][1] &&  this.heap[parent][0] < this.heap[idx][0])  ){
//           this.swap(parent, idx);
//          idx = parent;
         
//         }else break;
//       }
//   }
//   pop(){
//       if (this.heap.length === 1) return this.heap.pop();
//     let max =this.heap[0];                  //in 0 index highest element with the help of bubleup
//     console.log(max)
//     this.heap[0]= this.heap.pop()             //then we  pop up last ele and stor that in 0 indx
//     console.log(this.heap[0])
//     this.bubbleDown(0);
//     console.log(max)
//      return max;                             //its pop  highest elem
//   }
 
//     // Maintain heap after removal
//   bubbleDown(index) {
  
//     while (true) {
//       let left = 2 * index + 1, right = 2 * index + 2;
//       let largest = index;

//       if (left < this.heap.length && (this.heap[left][1] > this.heap[largest][1] || (this.heap[left][1] === this.heap[largest][1] && this.heap[left][0] > this.heap[largest][0])))  largest = left;
//       if (right < this.heap.length &&   (this.heap[right][1] > this.heap[largest][1] || (this.heap[right][1] === this.heap[largest][1] && this.heap[right][0] > this.heap[largest][0])))   largest = right;
//        console.log(largest,left, right ,this.heap.length)

//       if (largest !== index) {
//         this.swap(index, largest);
//         index = largest;
//       } else  break;
//     }
//   }
//   length(){
//     return this.heap.length
//   }
  
// }


// function findClosetEle(arr,k,x){

//     let heap=new MaxHeap()

//     for(let ele of arr){
         
//         let dis=Math.abs(ele-x)  //Math.abs(n) returns the absolute (always positive) value of n.
//           console.log(ele,dis)
//         heap.push(ele,dis)

//         if(heap.length()>k){
//             heap.pop()
//         }
//     }
//     console.log(heap)
//     let res = heap.heap.map(([val]) => val);
//   res.sort((a, b) => a - b);

//   return res;
// }


// let ans=findClosetEle(arr ,k ,x)
// console.log(ans)




// 209. Reorganize String    767

// Question: Given a string, rearrange characters so that no two adjacent are the same. If not possible, return “”.
// Approach: Use a max-heap by frequency → always place 2 most frequent chars alternatively.
// Optimal TC: O(n log a) (where a = alphabet size).



// 210. Task Scheduler   621

// Question: Given tasks with cooldown period n, return minimum intervals to finish all tasks.
// Approach: Use max-heap to arrange tasks with most frequency + idle slots.
// Optimal TC: O(n log a)













// 211. Meeting Rooms II

// Question: Given intervals, find minimum number of rooms needed.

// Approach: Sort start times & end times → use min-heap to track end times.

// Optimal TC: O(n log n)

// 212. Merge k Sorted Lists

// Question: Merge k sorted linked lists into one sorted list.

// Approach: Use min-heap to always pick the smallest head among k lists.

// Optimal TC: O(n log k) (n = total nodes).

// 213. Find Median from Data Stream

// Question: Continuously insert numbers and return median at any time.

// Approach: Maintain two heaps: max-heap for left half, min-heap for right half. Balance sizes. Median is root(s).

// Optimal TC: Insert: O(log n), Find median: O(1).

// Hard (2)
// 214. Sliding Window Maximum

// Question: Given an array, find max for each sliding window of size k.

// Approach: Use deque (monotonic queue) or max-heap.

// Optimal TC: O(n) with deque.

// 215. Merge k Sorted Lists (Hard variant)

// Question: Same as 212, but optimized for big inputs.

// Approach: Divide & conquer merging OR min-heap.

// Optimal TC: O(n log k)



// 1. Min-Heap

// Property: Every parent ≤ children.

// So the root is the smallest element.

// Example (for [0,1,2,3,4,5]):

//       0
//      / \
//     1   2
//    / \  / \
//   3  4 5  ...


// 👉 If we keep popping (remove root one by one), we will get ascending order:
// 0, 1, 2, 3, 4, 5 ...

// ✅ That’s why a min-heap is used for extracting smallest elements.

// 🔹 2. Max-Heap

// Property: Every parent ≥ children.

// So the root is the largest element.

// Example (for [9,8,7,6,5,4]):

//       9
//      / \
//     8   7
//    / \  / \
//   6  5 4  ...


// 👉 If we keep popping (remove root one by one), we will get descending order:
// 9, 8, 7, 6, 5, 4 ...

// ✅ That’s why a max-heap is used for extracting largest elements.

// 🔹 Back to your case:

// Array = [1,2,3,4,5,6,7,8,9,0]

// If you build a min-heap and take out 3 elements → 0, 1, 2

// If you build a max-heap and take out 3 elements → 9, 8, 7

// ⚠️ Important Note

// You said:

// "in heap first element is always small because it’s root"

// That is true only for Min-Heap ✅.
// For Max-Heap, the root is the largest element.

// 1. Sorting vs Heap — both give O(n log n)

// Sorting: You sort the whole array of size n → O(n log n).

// Heap: You push all n elements into a heap and pop them → also O(n log n).

// So for relative ranks (LeetCode 506), sorting is simpler and equally fast. That’s why most people solve it with sorting.

// 2. When to prefer Heap over Sorting?

// Heap shines when you don’t need the full sorted order, only the top k elements.

// ✅ Use Heap if:

// You only need k largest / k smallest (not all).

// Example: Kth Largest Element in a Stream (LC 703), Top K Frequent Elements (LC 347).

// Then complexity becomes O(n log k), which is much better than O(n log n) when k << n.

// ✅ Use Sorting if:

// You need a full ranking (like relative ranks, sorting students, leaderboard).

// Sorting is simpler and avoids heap boilerplate.

// 3. What to say in an Interview (MNC)?

// If asked this question:

// Start with:
// 👉 “Both heap and sorting work in O(n log n). Since we need the entire ranking, sorting is simpler and optimal here.”

// Then add:
// 👉 “If the problem only asked for top K athletes, heap would be better, reducing complexity to O(n log k).”

// This shows:

// You know trade-offs.

// You understand heap is not always better.

// You can optimize depending on problem needs.

// ✅ Final Rule for Heap Interview Problems:

// Need all ranks → Sorting.

// Need only top k → Min/Max Heap.

// Dynamic / streaming input → Heap (priority queue).























































