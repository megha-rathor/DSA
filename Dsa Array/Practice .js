// 1️⃣ Find the pair of elements with a given sum (Two Sum Problem)

// Problem:
// Given an array of integers arr[] and an integer target, find two distinct elements in the array whose sum equals the target.
// You need to return their indices (or values).

// Example:
// Input: arr = [2, 7, 11, 15], target = 9
// Output: [0, 1] (because 2 + 7 = 9)

// Concept:
// Use a hashmap to store visited numbers and check if (target - arr[i]) exists.
// 👉 Time complexity: O(n)

// let arr = [2, 7, 11, 15]
// let target = 9

// let map= new Map()

// for(let i=0; i<arr.length ; i++){
//     let current=target - arr[i]
//    if(map.has(current)){
//       console.log(map.get(current), i)
//    }
//     map.set(arr[i],i)
// }





// 2️⃣ Find all subarrays with a given sum

// Problem:
// Given an array of integers and a value k, find all continuous subarrays whose sum equals k.

// Example:
// Input: arr = [1, 2, 3, -2, 5], k = 5
// Output: [[2, 3], [5]]

// Concept:
// Use a prefix sum + hashmap approach to track cumulative sums.
// 👉 Time complexity: O(n)

let arr= [1, 2, 3, -2, 5]
let k = 5
let map =new Map()
let prefix=[ ]
prefix[0]=arr[0]

for(let i=1; i<arr.length; i++){
    prefix[i]=arr[i-1] +arr[i]
    if(prefix[i] == k){
      map.get(ar)
    }
    map.set(prefix[i] ,i)
   
}





// 3️⃣ Find the maximum subarray sum (Kadane’s Algorithm)

// Problem:
// Given an integer array arr[], find the contiguous subarray (containing at least one number) which has the largest sum.

// Example:
// Input: arr = [-2, 1, -3, 4, -1, 2, 1, -5, 4]
// Output: 6 (Subarray [4, -1, 2, 1])

// Concept:
// Keep track of current sum and maximum sum while traversing the array.
// 👉 Time complexity: O(n)

// 4️⃣ Find the minimum subarray sum

// Problem:
// Similar to Kadane’s algorithm, but find the smallest possible sum of any contiguous subarray.

// Example:
// Input: arr = [3, -4, 2, -3, -1, 7, -5]
// Output: -6 (Subarray [-4, 2, -3, -1])

// Concept:
// Same logic as Kadane’s, but track minimum instead of maximum.
// 👉 Time complexity: O(n)

// 5️⃣ Find the length of the longest subarray with a given sum

// Problem:
// Given an array of integers and a number k, find the length of the longest contiguous subarray whose elements sum to k.

// Example:
// Input: arr = [10, 5, 2, 7, 1, 9], k = 15
// Output: 4 (Subarray [5, 2, 7, 1])

// Concept:
// Use a hashmap to store prefix sums and their earliest index.
// 👉 Time complexity: O(n)

// 6️⃣ Find the longest consecutive sequence

// Problem:
// Given an unsorted array of integers, find the length of the longest sequence of consecutive numbers.

// Example:
// Input: arr = [100, 4, 200, 1, 3, 2]
// Output: 4 (Sequence: [1, 2, 3, 4])

// Concept:
// Use a hash set to check presence of consecutive numbers.
// 👉 Time complexity: O(n)

// 7️⃣ Count the number of pairs with a given difference

// Problem:
// Given an integer array arr[] and an integer k, find the number of unique pairs (i, j) such that |arr[i] - arr[j]| = k.

// Example:
// Input: arr = [1, 5, 3, 4, 2], k = 2
// Output: 3 (Pairs: (1,3), (5,3), (4,2))

// Concept:
// Use a hash set to quickly check if num + k or num - k exists.
// 👉 Time complexity: O(n)

// 8️⃣ Find the majority element (appears more than n/2 times)

// Problem:
// Given an array arr[], find the element that appears more than n/2 times.
// If no such element exists, return -1.

// Example:
// Input: arr = [2, 2, 1, 1, 1, 2, 2]
// Output: 2

// Concept:
// Use Moore’s Voting Algorithm — count candidate elements efficiently.
// 👉 Time complexity: O(n), Space: O(1)

// 9️⃣ Find the equilibrium index (where left sum = right sum)

// Problem:
// Find an index i in the array such that the sum of elements to the left of i equals the sum of elements to the right of i.

// Example:
// Input: arr = [-7, 1, 5, 2, -4, 3, 0]
// Output: 3 (Left sum = Right sum = 6)

// Concept:
// Use prefix sum and total sum logic to find equilibrium efficiently.
// 👉 Time complexity: O(n)

// 🔟 Sort array of 0s, 1s, and 2s (Dutch National Flag Problem)

// Problem:
// Given an array consisting only of 0s, 1s, and 2s, sort it in a single traversal without using any sorting function.

// Example:
// Input: arr = [0, 2, 1, 2, 0]
// Output: [0, 0, 1, 2, 2]

// Concept:
// Use three pointers (low, mid, high) and rearrange elements in one pass.
// 👉 Time complexity: O(n)