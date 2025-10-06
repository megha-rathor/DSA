//13, 14, 15,22,23,27,29    total remaining =18 total =40


// 1. Two Sum
// Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.
// You may assume that each input would have exactly one solution, and you may not use the same element twice.
// You can return the answer in any order.



//ans-1
// let arr=[2,7,11,15];            
// let target = 9

// for(let i=0; i<arr.length; i++){                //brute force approch //tc- O(n^2) //sc- O(1)
//     for(let j=i+1; j<arr.length; j++){
//         if(arr[i] + arr[j] ===target){
//             console.log(i,j)
//             break;
//         }
//     }
// }

//ans-2                                    //Hashing with Map  //tc-O(n)  sp-O(n)  this is optimise tc (due to the use of a hash map)
// let arr=[2,7,11,15];            
// let target = 9
// let map=new Map()                         //Creates an empty Map object.This map will store (value → index) pairs.
// for(let i=0; i<arr.length; i++){
//     let component=target-arr[i]
//     if(map.has(component)){
//         console.log(map.get(component) ,i)   // it get value of key so here component is key  and index is  value so  when we get component it return  index
//     }
//    map.set(arr[i],i)
// }

// Iteration 1: i = 0
// nums[0] = 2
// complement = 9 - 2 = 7
// map is empty → nothing found
// Store: map.set(2, 0) → { 2 → 0 }


// Iteration 2: i = 1
// nums[1] = 7
// complement = 9 - 7 = 2
// map.has(2) → ✅ true
// map.get(2) = 0
// Return [0, 1]



// 2. Best Time to Buy and Sell Stock
// You are given an array prices where prices[i] is the price of a given stock on the i-th day.
// You want to maximize your profit by choosing a single day to buy one stock and choosing a different day in the future to sell that stock.
// Return the maximum profit you can achieve from this transaction. If you cannot achieve any profit, return 0.


//ans-1
 //let price=[7,1,5,3,6,4,]                            //linear search //T.C.= O(n)   //S.C. = O(1)



 
// function findMaxProfit(price){
//     let maxPrice= 0                               //store maximum profit
//    let bestBuy=price[0]                              // stores minimum value seen so far (best day to buy)
     
//    for(let i=0; i<price.length; i++){

//    if(price[i]>bestBuy){                               

//     maxPrice= Math.max(maxPrice, price[i]-bestBuy)
//    }
//     bestBuy=Math.min(bestBuy,price[i])
//    }
    
//    console.log(maxPrice)
// }

// findMaxProfit(price)



// //ans-2
// let price=[7,1,5,3,6,4,]                            //linear search //T.C.= O(n)   //S.C. = O(1)
 
// function findMaxProfit(price){
//     let maxPrice= 0                               //store maximum profit
//    let bestBuy=price[0]                              // stores minimum value seen so far (best day to buy)
     
//    for(let i=0; i<price.length; i++){

//    if(price[i]>bestBuy){                             //if current price is grater then the stock we but then our profit is come so this condition
//      let profit =price[i]-bestBuy
//      if(profit>maxPrice){
//         maxPrice=profit
//      }
  
//    }
//     if(price[i]<bestBuy)                             //  to find best price to buy stock
//     bestBuy=price[i]
//    }
    
 
//    console.log(maxPrice)
// }

// findMaxProfit(price)

// 3. Contains Duplicate
// Given an integer array nums, return true if any value appears at least twice, and false if every element is distinct.



// function returnDuplicate(arr){
//     let hash={}
//     for(let i=0; i<arr.length; i++){
//         let current=arr[i]

//         if(hash[current] !== undefined) return true

//         hash[current]=i
//     }
//     return false
// }
// let res =returnDuplicate(arr)
// console.log(res)



// 5. Move Zeroes
// Given an integer array nums, move all 0's to the end of it while maintaining the relative order of the non-zero elements.
// You must do this in-place without making a copy of the array.


// let arr=[0, 1, 0, 3, 12]  

// let postion=0


// for(let i=0; i<arr.length; i++){              //T.C =  O(n) Time  // S.C = O(1) Space
//     if(arr[i] !==0){   
//         arr[postion]=arr[i]           
//         postion++                                
//     }

// }
// while(postion<arr.length){
//     arr[postion]=0
//     postion++
// }
// console.log(arr)

 //this loop place all non zero from satrt and when postion value is lees hten array legnth then while llopp place all remaining  postion to zero  so question conditon met



// 6. Plus One
// You are given a large integer represented as an integer array digits, where each digits[i] is the i-th digit of the integer.
// The digits are ordered from most significant to least significant.
// Increment the large integer by one and return the resulting array of digits.
//Large Integer Represented as an Integer Array" Mean -
//Large Integer=123     as an Integer Array- digits = [1, 2, 3]
// Most Significant Digit means the digit at the start of the number (left side).
// For 123, it's 1.
// Least Significant Digit means the digit at the end of the number (right side).
// For 123, it's 3.

 //"Increment by One" Mean?You have to add 1 to the number formed by the array.

//Input: [1, 2, 3]     Means: 123 Add 1 → 124   Output: [1, 2, 4]

//but we have some case like = Input: [9, 9, 9]  Output:[1, 0, 0, 0] , Input: [1, 2, 9]  Output:[1, 3, 0] so ans base on the all type cases

//let arr =[9, 9, 9]



// function findPlusOne(arr){                             
//    for (let i = arr.length - 1; i >= 0; i--) {
//     if (arr[i] < 9) {       
// //if this conditonn not run means our all digit is grster then 9 meanse we change all digits to 0 so this condition never run and we not able to return arr 
// //then second llop run theat incre array size and add first digit 1  and second loop run only this type of conditon[9,9,9]
//         arr[i] = arr[i] + 1;
//         return arr
//     } else {      
//         arr[i] = 0;
//     }
// }

//  let result =[]
//   result[0]=1
//   for(let i=1; i<=arr.length; i++){     //here we run loop the legnt of arry so we have one extar space and we start loop from 1 meance o index we already fill
//       result[i]=0
//   }
  
//   return result       //this condition only run when our aboou return not execute
// }

// let res=findPlusOne(arr )
// console.log(res)

// Time: O(n) — we may loop all digits once
// Space: O(n) — only if all digits are 9 otherwise if all aren not 9 then O(1)


// 7. Remove Duplicates from Sorted Array
// Given a sorted array nums, remove the duplicates in-place such that each element appears only once and return the new length.
// Do not allocate extra space; modify the input array in-place.

// let nums=[1,2,3,3,4,5,6,7]

// function removeDuplicates(nums) {
//   if (nums.length === 0) return 0;

//   let i = 0; // Points to last unique element

//   for (let j = 1; j < nums.length; j++) {
//     if (nums[j] !== nums[i]) {
//       i++;
//       nums[i] = nums[j]; // Overwrite duplicate
//     }
//   }

//   return i + 1; // Because i is index-based
// }
// let res=  removeDuplicates(nums)
// console.log(res)

// 8. Rotate Array
// Given an array, rotate the array to the right by k steps, where k is non-negative.
// Modify the array in-place.
//  Key Conditions:
// k is a non-negative integer (can be 0).
// You must modify the original array (not return a new one).
// You cannot use extra space for another array (optimize space).
// Input: nums = [1, 2, 3, 4, 5, 6, 7], k = 3
// Output:      [5, 6, 7, 1, 2, 3, 4]
//Each element moves k places right. The rightmost elements come to the start.
//  k is NOT an element or an index.
//  k simply represents how many steps to rotate the array to the right.

// let nums = [1, 2, 3, 4, 5, 6, 7]
// let k=4


// function rotateArr(nums, k){
    
//     let n=nums.length
//     k = k % n; // In case k > n  means if k=10 and n=7 here k>n so in this con K%n=3 so this conditon give 3 so our value is 3
//     function reverseArr(sta,end){
//       while(sta<end){
//         let temp=nums[sta]
//         nums[sta]=nums[end]  
//         nums[end]=temp
//         sta++
//         end--
//       }
//     }
//        reverseArr(0,n-1)     //revers full array
//        reverseArr(0,k-1)      //we have to revers 3 elem or rigth and palce them in front os after all array revrse now if 
//        // we sort firest 3/k ele then we full fillQ condition
//         reverseArr(k,n-1)  //revres remianing ele so our arry in sorted form we do this because need onlt roteat 3 ele from rigth
//         //  but not other but we revers all so noe we do them same as they are before

   
// }
//  rotateArr(nums, k)
//   console.log(nums)



// 9. Single Number
// Given a non-empty array of integers nums, every element appears twice except for one.
// Find that single one.
 // You must implement a solution with a linear runtime and use only constant extra space.

 //let arr = [1, 2, 3, 3, 2, 1, 4];


// let hash = {};

// // First pass: build frequency map
// for (let i = 0; i < arr.length; i++) {
//     let current = arr[i];
//     hash[current] = (hash[current] || 0) + 1;   //in this because in first cas our first ele ocurence is undfined so  when hash[current] is undefind  then use 0
// }                                                 //If the key already exists → update its value

// // Second pass: find the element that appears once
// for (let i = 0; i < arr.length; i++) {
//     if (hash[arr[i]] === 1) {
//         console.log(arr[i]); // Output: 4
//         break;
//     }
// }




// 10. Intersection of Two Arrays II
// Given two integer arrays nums1 and nums2, return an array of their intersection.
// Each element in the result should appear as many times as it shows in both arrays.
// You may return the result in any order.

// Input:
// nums1 = [10, 20, 20, 30, 40]
// nums2 = [20, 20, 30, 50]
// Output:
// [20, 20, 30]

// nums1 = [10, 20, 20, 30, 40]
// nums2 = [20, 20, 30, 50]
// let arr=[]
// let index = 0;
// let hash={}

// for(let i=0; i<nums1.length; i++){
//    let current=nums1[i]
//    hash[current]=(hash[current] ||0)+1
// }
// console.log(hash)
// for(let j=0; j<nums2.length; j++){
//    let num = nums2[j];
//    if(hash[num] >0){
//     arr[index]=num            //we use this type of indexing in place of this arr[j]=nums2[j] because  this can lead to undefined holes if an element doesn’t match. so we use this type of index
//     index++
//     hash[num] -=1
//    }
// }
// console.log(arr)



// 11. Valid Anagram
// Given two strings s and t, return true if t is an anagram of s, and false otherwise.

// 12. Group Anagrams
// Given an array of strings strs, group the anagrams together.
// You can return the answer in any order.
// An Anagram is a word formed by rearranging the letters of a different word.

// 13. Top K Frequent Elements (If something occurs frequently, it means it happens again and again.)
// Given an integer array nums and an integer k, return the k most frequent elements.
// You may return the answer in any order.

//You are given: An array of integers: nums A number k  we have to return k( return number of element that is frequent) most frequent elements
// nums = [1, 1, 1, 2, 2, 3]
// k = 2    out=[1, 2]

// let arr=[1, 1, 1, 2, 2, 3,4,4]
// let k=3
// let freqArr=[]
// let index=0
// let hash ={}

// for(let i=0; i<arr.length; i++){
//   let current=arr[i]
//   hash[current]=(hash[current] ||0)+1
// }
// console.log(hash)

// for(let key in hash){                              //convert obj to arry
//   freqArr[index]=[parseInt(key), hash[key]]
//   index++
// }
// console.log(freqArr)

  // for (let i = 0; i < freqArr.length - 1; i++) {
  //   for (let j = 0; j < freqArr.length - i - 1; j++) {
  //     if (freqArr[j][1] < freqArr[j + 1][1]) {
  //       let temp = freqArr[j];
  //       freqArr[j] = freqArr[j + 1];
  //       freqArr[j + 1] = temp;
  //     }
  //   }
  // }

  // // Step 4: Collect top k
  // const result = [];
  // for (let i = 0; i < k; i++) {
  //   result.push(freqArr[i][0]);
  // }






// 14. Product of Array Except Self
// Given an integer array nums, return an array answer such that answer[i] is equal to the product of all the
//  elements of nums except nums[i].
// The solution must run in O(n) time and without using division.

//Input: nums = [1, 2, 3, 4]  Output: answer = [24, 12, 8, 6]
// Explanation: 
// answer[0] = 2×3×4 = 24
// answer[1] = 1×3×4 = 12
// answer[2] = 1×2×4 = 8
// answer[3] = 1×2×3 = 6

//  let nums = [1, 2, 3, 4]
//  let ans=[]
 






// 15. Find All Numbers Disappeared in an Array
// Given an array nums of n integers where nums[i] is in the range [1, n],
// some elements appear twice and others appear once.
// Return all the integers in the range [1, n] that do not appear in nums.

// let nums = [4, 3, 2, 7, 8, 2, 3, 1]


// 16. 3Sum    //apnacollege video no=39


// Given an integer array nums, return all unique triplets [nums[i], nums[j], nums[k]] such that their sum is 0.
// The solution must avoid duplicate triplets and use a two-pointer approach after sorting.
// Time Complexity: O(n^2)


// let arr=[-1,0,1,2,-1,-4]
// let newArr=[]
// let n=arr.length-1
// arr.sort((a, b) => a - b);     //sort array so it help to handle duplicate

// for(let i=0; i<=n; i++){

//   if(arr[i]==arr[i-1]) continue;          //let i =0 and pre ele is also 0 so for not duplicate happend we continuee in this condition we skip current o because we use prev one

//    let j=i+1                             
//    let k=n
//    while(j<k){                    //j<k because three ele is must unique
//     sum=arr[i]+ arr[j]+arr[k]
//     if(sum<0){                        //if sum <0 mense ele is mines  so we need increas  ele  but k s already in last place so we  can not  increse k thats why we increse j
//        j++
//     }else if(sum>0){                ////if sum >0 mense ele is bigger then 0  so we need decrese  ele  but j is already in first place  after i so we  can not  decreas j thats why we decrese k because k in last so we can decrease it for get 0
//        k--
//     }else{
//         newArr.push([arr[i], arr[j],arr[k]])    //if sum is 0 then push in reslt
//         j++                                      //then for finding next increas j and decrese k because this both are used
//         k--
//         while(j<k && arr[j]===arr[j-1]){         // this loop is used for when crurent j and prev is same meanse duplicate if we use previos then we skip current through inceasing j
//            j++
//         }
//     }
//    }
// }

// console.log(newArr)

// 17. Container With Most Water
// Given an array of non-negative integers representing heights, find two lines that together with the x-axis
// form a container, such that the container contains the most water.
// Use two pointers to solve in linear time.
// Time Complexity: O(n)
// in this question we have to find containeer that store maximum water and container is creat trough left and right heights on x axis so we have to find 
//this two left and right hight  because  water stor blw them

// let arr=[1,8,6,2,5,4,8,3,7]

// let sta=0
// let end=arr.length-1
// let result=[]
// let maxWater=0
// while(sta<end){
//   let width=end-sta
//   let height=Math.min(arr[sta],arr[end])
//   let currContainer=width *height
//     if (currContainer > maxWater) {
//     maxWater = currContainer;
//     result = [arr[sta], arr[end]]; // Store the heights (you can also store [sta, end] for indices)
//   }
//    arr[sta]<arr[end]? sta++ : end--
   
// }
// console.log(maxWater)
// console.log(result)

// 18. Next Permutation
// Rearrange the numbers into the next lexicographically greater permutation of numbers.
// If not possible,(i.e., it's already the highest permutation ) rearrange to the lowest possible order (i.e., sorted in ascending order).
// Time Complexity: O(n)

// let arr =[1,2,3,6,5,4]
// let pivot=-1
// n=arr.length
// for(let i=n-2 ; i>=0; i--){
//   if(arr[i]<arr[i+1]){
//     pivot=i                             
//     break;
//   }
// }
// for(let i=n-1;  i>pivot; i--){         
//    //we know pivot is 3 and 3 is already creat permutation so we need to fine next grater 
//    //permution so we compare pivot from rigth to left  the the first no who is grater then pivot 
//    //  we swap this no to pivot 
//  if(arr[pivot]<arr[i]){
//     [arr[pivot],arr[i]]=[arr[i] ,arr[pivot]]
//     break;
//  }
// }
// let i=pivot+1
// let j=n-1
// while(i<=j){
//   [arr[i],arr[j]]=[arr[j],arr[i]]
//   i++
//   j--
// }
// console.log(arr)

// 19. Search in Rotated Sorted Array
// Given a rotated sorted array and a target, return its index if found; else return -1.
// You must modify binary search to handle rotation.
// Time Complexity: O(log n)


// let arr=[5,6,7,1,2,3,4]
// let target=3

// let sta=0;
// let end=arr.length-1
// while(sta<=end){
//    let mid=Math.floor(sta + (end-sta)/2)
//    if(arr[mid]===target){
//      console.log(mid)
//    }
//    if(arr[sta]<arr[mid]){
//        if(target<arr[mid] && target>=arr[sta]){
//           end=mid-1
//        }else{
//           sta=mid+1
//        }
//    }else{
//       if(target>arr[mid] && target<=arr[end]){
//           sta=mid+1
//       }else{
//          end=mid-1
//       }
//    }
// }




// 20. Find First and Last Position of Element in Sorted Array
// Given an array of integers sorted in non-decreasing order, find the starting and ending position of a target value.
// Use binary search twice to find boundaries.
// Time Complexity: O(log n)


// arr = [5, 7, 7, 8, 8, 10]
// let tar =8

// let sta=0;
// let end=arr.length-1

// console.log(arr)
// //for starting position
// while(sta<=end){
//   let mid=Math.floor(sta+(end-sta)/2)
//     console.log(mid)
//     if(arr[mid]== tar){
//       if(mid ==0 || arr[mid-1] !== tar){
//         console.log("hguu",mid)
//         break;
//       }else{
//         end =mid-1
//       }
//     }else if(arr[mid]>tar){
//       end=mid-1
//     }else{
//       sta=mid+1
//     }

// }

























// let sta=0
// let end=arr.length-1
// while(sta<=end){

//   let mid=Math.floor(sta + (end-sta)/2)
  
//   if(arr[mid]===tar){
//      if(mid===0 || arr[mid-1]!==tar){
//       console.log(mid)
//       break;
//      }else{
//       end=mid-1
//      }
//   }else if(arr[mid]>tar){
//      end=mid-1
//   }else{
//      sta=mid+1
//   }

// }
//  sta=0
//  end=arr.length-1
// while(sta<=end){

//   let mid=Math.floor(sta + (end-sta)/2)
  
//   if(arr[mid]===tar){
//      if(mid===end || arr[mid+1]!==tar){
//       console.log(mid)
//       break;
//      }else{
//       sta=mid+1
//      }
//   } else if(arr[mid]>tar){
//      end=mid-1
//   }else{
//      sta=mid+1
//   }

// }




// 21. Combination Sum
// Given an array of candidate numbers and a target, return all unique combinations where
// the candidate numbers sum to target. The same number may be used unlimited times.
// Time Complexity: O(2^n) using backtracking

// let arr= [2, 3, 6, 7]
// target = 7
// //ans=1
// function returnCombination(arr,target){
    
//   let  ans=[] 
  
//   function backtrack(start ,total,path){

//     if(total == target){
//        return ans.push([...path])
//     }
    
//     if(total > target) return             

//     for(let i=start; i<arr.length; i++){
      
//       path.push(arr[i])
//       backtrack(i ,total+arr[i],path)
//       path.pop()
//     }

//   }
//      backtrack(0 ,0,[])
//      return ans
   
// }

// let result=returnCombination(arr,target)
// console.log(result)

//ans-2
// // Combination Sum — manual array indexing, no push/pop/spread/slice/etc.
// function combinationSum(arr, target) {
//   var ans = [];          // will hold the result arrays
//   var ansLen = 0;        // current length of ans

//   // manual copy of path[0..len-1] → new array
//   function copyPath(path, len) {
//     var temp = new Array(len);
//     for (var i = 0; i < len; i++) temp[i] = path[i];
//     return temp;
//   }

//   function backtrack(start, total, path, pathLen) {
//     if (total === target) {           // store a copy in ans
//       ans[ansLen] = copyPath(path, pathLen);
//       ansLen = ansLen + 1;
//       return;
//     }
//     if (total > target) return;       // prune branch

//     for (var i = start; i < arr.length; i++) {
//       path[pathLen] = arr[i];                      // “push”
//       backtrack(i, total + arr[i], path, pathLen + 1);
//       // no pop needed; next loop iteration overwrites path[pathLen]
//     }
//   }

//   backtrack(0, 0, [], 0);
//   return ans;
// }

// // Example:
// var res = combinationSum([2, 3, 6, 7], 7);
// console.log(res);  // [ [ 2, 2, 3 ], [ 7 ] ]

// 22. Jump Game
// Given an array where each element represents max jump length, determine if you can reach the last index.
// Use a greedy approach to track the farthest reachable index.
// Time Complexity: O(n)

// let jump=[1,2,3,4,5]


// 23. Merge Intervals
// Given a collection of intervals, merge all overlapping intervals.
// First sort by start time, then merge overlapping ones in one pass.
// Time Complexity: O(n log n)
// You are given a list of intervals, and each interval has a start and an end value.
// Your job is to merge all overlapping intervals — i.e., if any two intervals overlap (even partially), you 
// combine them into one single interval.


// let intervals=[[1, 3], [2, 6], [8, 10], [15, 18]]








// 24. Spiral Matrix
// Given an m x n matrix, return all elements in spiral order.
// Simulate the process layer by layer.
// Time Complexity: O(m * n)
//Your task is to return all elements in spiral order, which means you have to "walk around" the matrix in 
// layers — starting from the top-left, moving right → down → left → up, and then inward to the next layer,
//  repeating until all elements are collected.




// let matrix=[
//  [1, 2, 3],
//  [4, 5, 6],
//  [7, 8, 9]
// ]

// let m=matrix.length
// let n=matrix[0].length
// let staR=0;
// let staC=0;;
// let endR=m-1;
// let endC=n-1;

// while(staR<=endR && staC<= endC){   // this loop is use for to not pritn duplicte here with less we use equal because it help in odd m and n 
  
//   for(let i=staC; i<=endC; i++){         //print top 
//        console.log(matrix[staR][i])
//   }
  
//   for(let i=staR+1; i<=endR; i++){         //print right
    
//      console.log(matrix[i][endC])
//   }   
  
//   for(let i=endC-1; i>=staC; i--){        //print bottom
//     if(staR == endR) break
//      console.log(matrix[endR][i])
//   }   
  
//   for(let i=endR-1; i>staR; i--){           //print left
//     if(staC==endC) break
//     console.log(matrix[i][staC])
//   }
//   staR ++; staC ++; endR--; endC--;
// }                 



// 25. Set Matrix Zeroes
// If an element is 0, set its entire row and column to 0. Must do this in-place(i.e., without using extra space like another matrix).
// Use the first row and column to mark zeroing positions.
// Time Complexity: O(m * n), Space: O(1)

let matrix=
[
  [1, 2, 3],
  [4, 0, 6],
  [7, 8, 9]
]
// [
//   [1, 0, 1],
//   [1, 1, 1],
//   [0, 1, 1]
// ]

// let m=matrix.length
// let n=matrix[0].length
// let rowZero=false
// let colZero=false

// for(let i=0 ; i<n; i++){           //this loop run only  first row to find any 0 is in first row
//    if(matrix[0][i] === 0)  rowZero= true
// }

// for(let j=0; j<m; j++){            //this loop run only  first col to find any 0 is in first col
//   if(matrix[j][0] === 0) colZero=true
// }
// //step=3
// for(let i=1; i<m; i++){
//   for(let j=1; j<n; j++){
//       if(matrix[i][j] === 0){
//         matrix[i][0]=0 // Mark this row for zeroing
//         matrix[0][j] = 0;  // Mark this column for zeroing
//       }
//   }
// }
// // We don’t immediately set the row and column to 0. Instead, we mark the first cell of that row and column
// //  as 0 to remember later. This is preparation — not applying yet.
// // Step 4
// for(let i=1; i<m; i++){
//   for(let j=1; j<n; j++){
//      if( matrix[i][0]=== 0 ||  matrix[0][j] ===0){
//        matrix[i][j]=0
//      }
//   }
// }
//Now we check those marked cells (matrix[i][0] and matrix[0][j]) to decide if the cell should be set to zero.
// Step 1 में ही सीधे ज़ीरो क्यों नहीं कर सकते?
// अगर हम जैसे ही कोई 0 मिले, उसी समय पूरी row और column को zero कर दें, तो ये दो बड़ी समस्याएँ होंगी:
// ⚠️ 1. Matrix को पढ़ते समय ही modify (बदल) कर रहे होंगे
// जब आप matrix को line-by-line चेक कर रहे हैं, और उसी समय उसमें बदलाव भी कर रहे हैं, तो आपको गलत जानकारी मिल सकती है।
// उदाहरण के लिए: आपने किसी cell को 0 किया, और बाद में उस 0 को देखकर फिर से बाकी row/column को zero कर दिया — जबकि वो 0 आपने ही डाला था।

// ⚠️ 2. नए zero से extra rows/columns गलती से zero हो जाएँगी
// मान लीजिए matrix[1][1] = 0 मिला, आपने तुरंत row 1 और column 1 को zero कर दिया।
// अब जब आप matrix[2][1] तक पहुँचते हैं, तो वहाँ भी 0 मिलेगा — लेकिन वो 0 original नहीं था, आपने अभी थोड़ी देर पहले डाला था!
// इससे गलती से और rows/columns भी zero हो जाएँगे, जो नहीं होने चाहिए थे।

// 🛠️ इसलिए क्या किया गया? इस समस्या से बचने के लिए:
// Step 3 में हम सिर्फ याद रखते हैं कि कौन-कौन सी row और column को zero करना है (पहली row और पहली column में markers के रूप में)
//फिर Step 4 में markers के आधार पर matrix में सही-सही जगहों को zero करते हैं

// if(rowZero){                  //if any 0 in first row then condition true, for loop run and set 0 in  all index of first row
//   for(let i=0; i<n; i++){  
//     matrix[0][i]=0
//   }
// }

// if(colZero){                //if any 0 in first cole then condition true, for loop run and set 0 in  index of first col
//   for(let j=0; j<m; j++){
//     matrix[j][0]=0
//   }
// }
// console.log(matrix)




// 26. Sort Colors
// Given an array with 0s, 1s, and 2s, sort them in-place without using built-in sort.
// Use the Dutch National Flag algorithm.
// Time Complexity: O(n)

// let arr=[2,0,2,1,1,0]

// let sta=0;
// let end=arr.length-1;   //high
// let low=0
// while(sta<=end){
   
//    if(arr[sta] === 0){
//       [arr[low] ,arr[sta]]=[ arr[sta], arr[low]]
//       low++
//       sta++
//    }else if(arr[sta] === 1){
//       sta++
//    }else {
//      [arr[end],arr[sta]]=[ arr[sta], arr[end]]
//      end--
     
//    }
// }
// console.log(arr)



// 27. Minimum Window Substring
// Given two strings s and t, return the minimum window in s that contains all characters of t.
// Use sliding window with frequency maps to expand and contract the window.
// Time Complexity: O(n)




// 28. Subarray Sum Equals K
// Given an integer array and a target k, return the total number of subarrays whose sum equals to k.
// Use a prefix sum and hashmap to store counts of prefix sums.
// Time Complexity: O(n)

//prifx sum mai hum indexx 0 se sum krna start krte hai or 0 se end tk sum krte hai jese arr[1,2,3] to
//  prefixsum  prefix=[1,3,6] ab isse ye fayda hai ki manlo hmko index 1 se index 2 ka sum chahiye to
//  hum is formula se nikal sakte hai 
//let i=1 j=2,  sum(i to j)= prifx[j]-prifx[i-1]=prifx[2]-prifx[0]= 6-1 =5
// so we grt 5 and in orignal arr if we sum index i to j is also 5 so this way give same ans and we use 
// this prifx  for better timec in place of sum throgh loop because 
                                                                                                                                                                                                                                                                                                          
// let arr =[1,2,3,4] 

// let k=3
// let count=0
// let  prefixSum=0
// let hash={}
// hash[0]=1

// for(let i=0; i<arr.length; i++){
//    prefixSum +=arr[i] 
  
//    let remaining=prefixSum-k
//    if(hash[remaining] !== undefined){
//     count +=hash[remaining]
//    }

//    if(hash[prefixSum] !== undefined){
//        hash[prefixSum] +=1
   
//    }else{
//       hash[prefixSum]=1
//    }
// }
// console.log(count ,hash)


// 29. Longest Substring Without Repeating Characters
// Given a string, find the length of the longest substring without repeating characters.
// Use a sliding window and a hash set to track seen characters.
// Time Complexity: O(n)

// 30. Sliding Window Maximum
// Given an array and an integer k, return the max of every contiguous subarray of size k.
// Use a deque to keep track of potential max elements in the window.
// Time Complexity: O(n)






















// 31. Find Peak Element
// A peak is an element that is greater than its neighbors. Return index of any one peak.
// Use binary search to reduce search space based on neighbor comparisons.
// Time Complexity: O(log n)



// 32. Search a 2D Matrix
// Given an m x n matrix where each row is sorted and the first integer of each row is greater than the last of previous,
// determine if a target exists in the matrix.
// Treat the matrix as a sorted 1D array and apply binary search.
// Time Complexity: O(log (m * n))

// 33. Kth Largest Element in an Array
// Find the kth largest element in an unsorted array.
// Use Quickselect for average O(n), or min-heap for O(n log k).
// Time Complexity: O(n) (Quickselect average case), O(n log k) (Heap)

// 34. Majority Element II
// Given an integer array, find all elements that appear more than ⌊n/3⌋ times.
// Use modified Boyer-Moore voting algorithm.
// Time Complexity: O(n)

// 35. Product of Array Except Self
// Given an array nums, return an array answer such that answer[i] is equal to the product of all elements except nums[i].
// Do not use division. Solve in O(n) time and O(1) extra space.
// Time Complexity: O(n)

//  Hard (1–5)
// 1. Trapping Rain Water
// Problem: Given n non-negative integers representing an elevation map where the width of each bar is 1, compute how much water it can trap after raining.
// Input: height = [0,1,0,2,1,0,1,3,2,1,2,1]
// Output: 6

// Optimal TC: O(n) using two-pointer approach.
// SC: O(1)

// 2. First Missing Positive
// Problem: Given an unsorted integer array, find the smallest missing positive integer.
// Input: [3,4,-1,1]
// Output: 2

// Optimal TC: O(n)
// SC: O(1)
// 👉 Use cyclic sort or index marking trick.

// 3. Median of Two Sorted Arrays
// Problem: Given two sorted arrays nums1 and nums2 of size m and n respectively, return the median of the two sorted arrays.
// Input: nums1 = [1, 3], nums2 = [2]
// Output: 2.0

// Optimal TC: O(log(min(m, n)))
// 👉 Use binary search on partitions.

// 4. Largest Rectangle in Histogram
// Problem: Given an array of integers representing the histogram’s bar height, return the area of the largest rectangle.
// Input: [2,1,5,6,2,3]
// Output: 10

// Optimal TC: O(n) using monotonic stack
// SC: O(n)

// 5. Maximal Rectangle
// Problem: Given a 2D binary matrix filled with 0's and 1's, find the largest rectangle containing only 1's.
// Input:

// arduino
// Copy
// Edit
// [
//   ["1","0","1","0","0"],
//   ["1","0","1","1","1"],
//   ["1","1","1","1","1"],
//   ["1","0","0","1","0"]
// ]
// Output: 6

// Optimal TC: O(rows × cols) using histogram + stack per row
// SC: O(cols)
