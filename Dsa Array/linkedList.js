//81, 86,90-95     remaining 8  total =25


// 71. Reverse Linked List (LeetCode #206)
// Given the head of a singly linked list, reverse the list and return the reversed list.
// For example:

// Input: 1 → 2 → 3 → 4 → 5 → NULL
// Output: 5 → 4 → 3 → 2 → 1 → NULL 


// Optimal Approach & Time Complexity:
// Use an iterative approach with three pointers—prev, curr, and next—and reverse the next pointer of each node as you traverse:
// curr.next = prev; prev = curr; curr = next;
// This runs in O(n) time and uses O(1) auxiliary space 


// function reversList(){
//      let prv=null
//      let curr=head 
//      let next= null

//      if(curr<= null){
//         next=curr.next
//         curr.next= prv
//         prv=curr

//      }
// }

// 3. Three-pointer technique

// We use:

// prev → the node that will become the new .next for the current node

// curr → the node we are currently reversing

// next → a temp variable to store the original .next before we overwrite it

// Initial setup:

// prev = null
// curr = head

// 4. Step-by-step

// Let’s reverse 1 → 2 → 3 → null:

// Before loop starts:

// prev = null
// curr = 1


// Iteration 1:

// next = curr.next    // next = 2
// curr.next = prev    // 1.next = null  (reverse pointer)
// prev = curr         // prev = 1
// curr = next         // curr = 2


// List looks like:
// 1 → null and curr points to 2

// Iteration 2:

// next = curr.next    // next = 3
// curr.next = prev    // 2.next = 1
// prev = curr         // prev = 2
// curr = next         // curr = 3


// Now list:
// 2 → 1 → null and curr points to 3

// Iteration 3:

// next = curr.next    // next = null
// curr.next = prev    // 3.next = 2
// prev = curr         // prev = 3
// curr = next         // curr = null (loop ends)


// Now:
// 3 → 2 → 1 → null
// prev is new head.

// 5. Pseudocode
// function reverseList(head) {
//     let prev = null;
//     let curr = head;

//     while (curr !== null) {
//         let next = curr.next; // store next
//         curr.next = prev;     // reverse pointer
//         prev = curr;          // move prev forward
//         curr = next;          // move curr forward
//     }

//     return prev; // new head
// }
// 72. Merge Two Sorted Lists (LeetCode #21)
// Problem Statement:
// You are given the heads of two sorted linked lists, list1 and list2. Merge them into a single sorted 
// list by splicing together the nodes of the two lists. Return the head of the merged linked list.
// For example:

// Input: list1 = [1, 2, 4], list2 = [1, 3, 4]

// Output: [1, 1, 2, 3, 4, 4] 

// Optimal Approach & Time Complexity:
// Use a dummy node and a current pointer. Iterate through both lists, always attaching the smaller node to the
//  merged list, until one list is exhausted. Then attach the remainder of the other list.
// This runs in O(n + m) time (n and m are the lengths of the two lists) and uses O(1) extra space 

// let list1 = arrayToList([1, 2, 4]);
// let list2 = arrayToList([1, 3, 4]);

// function mergeList(h1 ,h2){
  
//    if(h1== null || h2== null){
//       return h1==null ? h2 :h1
//    }

//    if(h1 <= h2){
//       mergeList(h1.next ,h2)
//       return h1
//    }else{
//        mergeList(h1 ,h2.next)
//       return h2
//    }
// }

// let  res=mergeList(list1[0] ,list2[0])
// 73. Remove Duplicates from Sorted List (LeetCode #83)
// Problem Statement:
// Given the head of a sorted linked list, delete all duplicates such that each element appears only once. Return 
// the resulting list. For example:

// Input: 1 → 1 → 2 → 3 → 3 → NULL  // Output: 1 → 2 → 3 → NULL 

// Optimal Approach & Time Complexity:
// Traverse the list with a pointer cur. Whenever cur.val == cur.next.val, skip the next node by adjusting the
//  pointer: cur.next = cur.next.next. Otherwise, move cur forward.
// This achieves O(n) time with O(1) space 

// function ListNode(val, next) {
//     this.val = (val === undefined ? 0 : val);
//     this.next = (next === undefined ? null : next);
// }

// function arrayToLinkedList(arr) {
//     let dummy = new ListNode(0);
//     let curr = dummy;
//     for (let val of arr) {
//         curr.next = new ListNode(val);
//         curr = curr.next;
//     }
//     return dummy.next;
// }
// let head = arrayToLinkedList([1, 1, 2, 3, 3]);

// let curr=head

// while(curr && curr.next){
//    if(curr.val === curr.next.val){
//       curr.next=curr.next.next          //skip duplicate
//    }else{
//       curr= curr.next
//    }
// }

// let res=head
// let output = "";
// while (res) {
//     output +=res.val + (res.next ? " → " : "");
//    res = res.next;
// }
// console.log(output);



// 74. Linked List Cycle (LeetCode #141)
// Problem Statement:
// Determine whether a given singly linked list has a cycle. Return true if there is a cycle, otherwise return false 
// Optimal Approach & Complexity:
// Use Floyd’s Tortoise and Hare two-pointer technique:
// Move slow by one step, fast by two steps;
// If they ever meet, a cycle exists; otherwise, when fast reaches the end, there’s no cycle.
// Time: O(n), Space: O(1) 



// function ListNode(val, next){
//     this.val = (val === undefined ? 0 : val);
//     this.next = (next === undefined ? null : next);
// }
// function arrayToLinkedList(arr){
//        let dummy = new ListNode(0);
//      let curr = dummy;
//      for (let val of arr) {
//         curr.next = new ListNode(val);
//         curr = curr.next;
//     }
//     //dummy(0) → N1(1) → N2(1) → N3(2) → N4(3) → N5(3) → null so in this we not add 0 in our list so we return dummy .next 
//     //so  it return 1 → 1 → 2 → 3 → 3 → null
//     return dummy.next;
//     }

// function createCycle(head ,pos){
//            if (pos < 0) return head; // if pos = -1 → no cycle
//            let cycleNode =null; // will store the node where cycle starts
//            let curr=head;
//            let index=0;
          
//         // Traverse until the last node
//          while (curr.next) {

//             if(index === pos){
//                cycleNode=  curr; // remember the cycle start node\
//             }
//             curr= curr.next
//            index++
//          } // At this point, curr is the last node
//            curr.next = cycleNode; // point last node's next to cycle start node
//            return head
// }
// let head = arrayToLinkedList([1, 1, 2, 3, 3]);
// head = createCycle(head, 1);


// function findCycle(head){
//    let slow=head;
//    let fast=head;

//   while(fast !== null && fast.next != null){
//    slow=slow.next
//    fast=fast.next.next

//    if(slow == fast) return  true
//   }

//   return false
// }
// let res =findCycle(head)
// console.log(res)


// 75. Intersection of Two Linked Lists (LeetCode #160)
// Problem Statement:
// Given heads of two singly linked lists, return the node at which the two lists intersect, or null if they don’t 
//*  leetcode and in interview it give us 
// कभी ऐसे two inputs देना जो phle se merge होते हैं (ताकि तुम्हारा code intersection node return करे)
//  jese nich usen common list ko dono linked list mai merge kr diya to humne check sirf dono linked lsit pr hi kiya after attec common to both list
//कभी ऐसे inputs देना जो अलग-अलग हैं (ताकि तुम्हारा code null return करे)। iske liye humne do alge list li or unme commen merge nhi kiya to vo kabhi intersecyt nhi kreghe

// Optimal Approach & Complexity:
// The two-pointer crossover idea (logic, no code)
// Put pointer pA at head of A, pointer pB at head of B.
// Move both one step at a time.
// When pA reaches the end of A (i.e., null), jump it to head of B.
// When pB reaches the end of B, jump it to head of A.
// Keep walking.
// If the lists intersect, pA and pB will arrive at the same node at the same time—the intersection.
// If they don’t intersect, they will both arrive at null at the same time.

// Two-pointer crossover method: Traverse both lists with two pointers; upon reaching the end of one list, 
// switch to the head of the other list. If there's an intersection, the pointers meet there; otherwise,
// they'll both reach null together.

// Time: O(m + n), Space: O(1) 
//In JavaScript (and in general), intersection in a linked list means two list variables point to the exact same node object in memory — not just having the same value.

// function ListNode(val ,next){
//     this.val = (val === undefined ? 0: val);
//     this.next =(next === undefined? null: next);
// }

// function arrayToLinkedList(arr){
//      let dummy= new ListNode(0)
//      let curr= dummy;

//      for(let val of arr ){
//          curr.next= new ListNode(val)
//          curr= curr.next
//      }
//      return dummy.next
// }

// // Create first list
// let headA = arrayToLinkedList([4, 1]);
// let headB = arrayToLinkedList([5, 0, 1]);

// // Create common intersection part
// let common = arrayToLinkedList([8, 4, 5]);

// // Attach common part to both lists
// let currA = headA;
// while (currA.next) currA = currA.next;
// currA.next = common;

// let currB = headB;
// while (currB.next) currB = currB.next;
// currB.next = common;
// //* hum jb kisei tisri link list ko phle vali dono list ami jote hai to vo dono list mai tisri link list ke 
// // nodes common hote haii or same location ko show krte hai or ager hum tisri link list ko na jode to do list 
// // ke node kabhi samenhi ho sakte chae unki value same ho jaye

// // let headA= arrayToLinkedList([4 , 1 , 8 ])
// // let headB= arrayToLinkedList([5 , 0 ,8])    //ये दिखने में same लगते हैं, लेकिन हर node अलग memory में है → no intersection ❌
// function findIntersection( headA,  headB){
    
//    if (!headA|| !headB  ) return null  // Edge case: if either is empty
 
//    let  pA=headA
//    let pB=headB
 
//     // Loop until they meet (either at intersection or at null)
//    while(pA !== pB){
//       pA=(pA === null)? headB : pA.next

//       pB=(pB === null)? headA : pB.next
//    }

//     return pA; // This will be either the intersection node or null
// }

// let res = findIntersection( headA,  headB)
// console.log(res)






// 76. Remove Linked List Elements (LeetCode #203)
// Problem Statement:
// Remove all nodes from a linked list that have a specific value val, and return the new head 
// Optimal Approach & Complexity:
// Use a dummy head before the actual head to simplify edge cases (like removing the original head). Traverse 

//the list, skip nodes matching val:
// Time: O(n), Space: O(1) 

 
// function ListNode(val ,next){
//     this.val=(val===undefined?  0:val);
//     this.next=(next === undefined ? null:next);
// }
// function arrayToLinkedList(arr){
//    let dummy=new ListNode(0)
 
//    let curr=dummy
//    for(let val of arr ){
//       curr.next=new ListNode(val)
//       curr=curr.next
//    }

//      return dummy.next // हम dummy.next क्यों return करते हैं?क्योंकि dummy का पहला node fake node है (value 0 सिर्फ placeholder)। असली list का पहला node dummy.next से शुरू होता है।
// } 

// let head = arrayToLinkedList([1,2,3,4,5])
// let val =4

// function  removeEle(head ,val){
     
//      let dummy = new ListNode(0);
// // क्यों dummy node चाहिए?  अगर list की शुरुआत वाला node ही delete करना हो, तो बिना dummy node के handle करना थोड़ा
// //  messy हो जाता है। Dummy node use करके हम हमेशा safe रहते हैं।
//     dummy.next = head;
//     let cur =dummy

//     while( cur.next !=null){          //here loop is only run  when curr. next is exist when cur. next is null meanse cur is in last node so his nexyt is null and loop is rn all elememnt because null is come after last elm
//         if(cur.next.val == val){
//             cur.next=cur.next.next   //skip(remove) node if node vale is same to given val
//         }else{
//             cur=cur.next     //if not then check next
//         }
        
//     }
//     return dummy.next
// }
// let res= removeEle(head ,val)
// console.log(res)      // thti sis return new haed
   
// function printList(head) {
//     let arr = [];
//     while (head !== null) {
//         arr.push(head.val);
//         head = head.next;
//     }
//     console.log(arr.join(" -> "));
// }

// printList(res); // Output: 1 -> 2 -> 3 -> 5

// 77. Palindrome Linked List (LeetCode #234)
// Problem Statement: Check if a singly linked list is a palindrome.

// Optimal Approach & Complexity:
// Find the middle using slow/fast pointers. Reverse the second half. Compare the first half and reversed second
//  half node-by-node.

// Optionally, restore the reversed half.

// Time: O(n), Space: O(1).


// 78. Middle of the Linked List (LeetCode #876)
// Problem Statement:
// Return the middle node of the linked list. If two middle nodes exist (even length), return the second one.

// Optimal Approach & Complexity:
// Use the slow/fast pointer method: slow moves one step; fast moves two. When fast reaches the end, slow is at the middle.

// Time: O(n), Space: O(1).

// 79. Convert Binary Number in a Linked List to Integer (LeetCode #1290)
// Problem Statement:
// Given a singly linked list where each node is a binary digit (0 or 1), interpret it as a binary number and return its decimal integer value.

// Optimal Approach & Complexity:
// Traverse the list, and progressively update the result via bit manipulation:

// res = res * 2 + node.val
// Time: O(n), Space: O(1).

//Binary representation: 101 (binary)
//Decimal में: 1×2² + 0×2¹ + 1×2⁰ = 4 + 0 + 1 = 5

// function Listnode(val,next){
//     this.val=(val=== undefined?0:val);
//     this.next=(next === undefined ? null:next)

// }
// function arrToList(arr){
//       let dummy=new Listnode(0)
//       let cur=dummy
//       for(let val of arr){
//          cur.next =new Listnode(val)
//           cur=cur.next
//       }

//       return dummy.next
// }

// let head= arrToList([1,0,1])

// function binaryTodec(head){
//     let cur=head
    
//      let ans=0
//      while(cur !== null){ // if we  use while(cur.next !== null)loop तब तक चलेगा जब तक current node का अगला node null नहीं हो जाता।// लेकिन इसका मतलब ये भी है कि तुम last node के value को process ही नहीं कर रहे।   
//         ans= ans*2 + cur.val
//           cur=cur.next
         
//      }
   
//      console.log(ans)
// }
// binaryTodec(head)


// 80. Delete Node in a Linked List (LeetCode #237)
// Problem Statement:
// Given access to a node (not the head) in a linked list, delete that node. You don't have direct access to the head.

// इस problem में condition ये है कि तुम्हारे पास linked list का head नहीं है, सिर्फ एक node का reference है, और तुम्हें वही node delete करनी है।
// सामान्य case में delete करने के लिए तुम्हें previous node चाहिए, ताकि उसका next बदल सको, लेकिन यहाँ previous node तक पहुँच ही नहीं है।
// Optimal Approach & Complexity:
// Copy the value from the next node into the current node (node.val = node.next.val) and bypass it (node.next = node.next.next).

// Time: O(1), Space: O(1).
//logic
// तुम उस node का value next node के value से replace कर दो।
// फिर उस node का next pointer next node के next से set कर दो।
// Effectively, next node हट जाएगा, लेकिन दिखेगा ऐसा जैसे current node delete हुआ हो।



// function Listnode(val, next) {
//     this.val = (val === undefined ? 0 : val);
//     this.next = (next === undefined ? null : next);
// }

// function arrToList(arr) {
//     let dummy = new Listnode(0);
//     let cur = dummy;
//     for (let val of arr) {
//         cur.next = new Listnode(val);
//         cur = cur.next;
//     }
//     return dummy.next;
// }

// let head = arrToList([4, 5, 7, 8, 3, 1, 9]);

// // मान लो हमें node 3 delete करना है
// // पहले उस node का reference लो (4 → 5 → 7 → 8 → 3 → ...)
// let node = head.next.next.next.next; // यह 3 वाले node को point कर रहा है

// // Delete logic (LeetCode #237)
// node.val = node.next.val;    // 3 की जगह 1 डाल दो
// node.next = node.next.next;  // 1 वाले node को skip कर दो

// console.log(JSON.stringify(head)); 
// // Output: 4 → 5 → 7 → 8 → 1 → 9


// 81. Add Two Numbers (LeetCode #2)
// Problem Statement:
// You're given two non-empty linked lists representing two non-negative integers. Digits are stored in
//  reverse order, with each node containing a single digit. Add the two numbers and return the sum as a
//  linked list. You may assume there are no leading zeros except for the number 0 itself.
// Example:

// Input: l1 = [2,4,3], l2 = [5,6,4]

// Output: [7,0,8] (since 342 + 465 = 807) 

// Optimal Approach & Complexity:
// Iterate through both lists, adding corresponding digits along with a carry. Append the sum modulo
//  10 to a new list, and carry over the rest. If one list ends sooner, keep processing the other plus the carry. Finally, if a carry remains, add an extra node.

// Time: O(max(m, n))
// Space: O(max(m, n)) (for the result list)

// 82. Remove Nth Node From End of List (LeetCode #19)
// Problem Statement:
// Given the head of a linked list, remove the nth node from the end of the list and return its head.
// Example:

// Input: head = [1,2,3,4,5], n = 2

// Output: [1,2,3,5] 
// Optimal Approach & Complexity:
// Use the two-pointer technique with a dummy node. Advance the first pointer n+1 steps ahead of the second.
//  Then move both pointers until the first reaches the end. The second pointer will be just before the node
//  to be removed—adjust its next to skip that node.

// Time: O(L), where L is the length of the list
// Space: O(1) 

// function Listnode(val, next) {
//     this.val = (val === undefined ? 0 : val);
//     this.next = (next === undefined ? null : next);
// }

// function arrToList(arr) {
//     let dummy = new Listnode(0);
//     let cur = dummy;
//     for (let val of arr) {
//         cur.next = new Listnode(val);
//         cur = cur.next;
//     }
//     return dummy.next;
// }

// let head = arrToList([1,2,3,4,5]);
// let n=2
// function removeNode(head,n){
//         let dummy = new Listnode(0);
//           dummy.next= head;
//     let first =dummy
//     let second =dummy
 

//         // Step 1: Move first pointer n+1 steps ahead
//     for (let i = 0; i <= n; i++) {
//         first = first.next;
//     }

//         // Step 2: Move both pointers until first reaches the end
//     while (first !== null) {
//         first = first.next;
//         second = second.next;
//     }

   
          
//             second.next=second.next.next
//               console.log(second)
         
//     return dummy.next

// }
//  function printList(head) {
//      console.log(head)
//     let arr = [];
//     while (head !== null) {
//         arr.push(head.val);
//         head = head.next;
//     }
//     console.log(arr.join(" -> "));
// }
// let res=removeNode(head,n)
// printList(res); 

// 83. Swap Nodes in Pairs (LeetCode #24)
// Problem Statement:
// Given a linked list, swap every two adjacent nodes and return its head. You cannot modify node values—only pointers.

// Input: head = [1,2,3,4]
// Output: [2,1,4,3] 

// Optimal Approach & Complexity:
// Use a dummy node followed by iterative pointer manipulation. Let prev point just before the pair to swap,
//  first and second as the two nodes. Adjust pointers to swap them, then move prev two nodes ahead. Repeat
//  until done.

// Time: O(n) // Space: O(1) 


// function Listnode(val, next) {
//     this.val = (val === undefined ? 0 : val);
//     this.next = (next === undefined ? null : next);
// }

// function arrToList(arr) {
//     let dummy = new Listnode(0);
//     let cur = dummy;
//     for (let val of arr) {
//         cur.next = new Listnode(val);
//         cur = cur.next;
//     }
//     return dummy.next;
// }

// let head = arrToList([1,2,3,4,5]);


// function swapNodes(head){
     
//     let dummy=new Listnode(0)
//     dummy.next=head
//     let prv=dummy
   

//     while(prv.next !== null && prv.next.next !== null) { //because we ned two variable for swap so we check firsr and first next is not null
           
//         let first=prv.next
//         let second=first.next
//         let nextpair=second.next
//          console.log(first)
//              console.log(second)
//                  console.log( nextpair)
//         //swap

//            prv.next   = second
//                console.log(prv.next)
//            second.next = first              //here because second is our 2 so  we use second.next
//            console.log(second)
//                console.log( second.next)
//                 console.log(  first.next)
//                 console.log(prv,first,second)
//                 console.log(first.next)
//            first.next  = nextpair
//                console.log(  first.next)
            
// console.log(  first)
//            prv =first
//            console.log(  prv)
   

//     }  
//      return dummy.next

// }
//  function printList(head) {
//      console.log(head)
//     let arr = [];
//     while (head !== null) {
//         arr.push(head.val);
//         head = head.next;
//     }
//     console.log(arr.join(" -> "));
// }
// let res=swapNodes(head)
//  printList(res)
// console.log(res)

// 84. Reverse Linked List II (LeetCode #92)
// Problem Statement:
// Given the head of a linked list and two integers left ≤ right, reverse the nodes from position left to right
//  (1-indexed), and return the modified list.
// Example:

// Input: head = [1,2,3,4,5], left = 2, right = 4     reverse from position 2 to position 4

// Output: [1,4,3,2,5] 
// LeetCode
// Medium

// Optimal Approach & Complexity:
// Use pointers to identify the node just before the left position. Reverse the sublist from left to right
//  in-place by adjusting next pointers, then reconnect the reversed subsection with both ends of the list.

// Time: O(n)

// Space: O(1) 
// AlgoMonster



// function Listnode(val, next) {
//     this.val = (val === undefined ? 0 : val);
//     this.next = (next === undefined ? null : next);
// }

// function arrToList(arr) {
//     let dummy = new Listnode(0);
//     let cur = dummy;
//     for (let val of arr) {
//         cur.next = new Listnode(val);
//         cur = cur.next;
//     }
//     return dummy.next;
// }

// let head = arrToList([1,2,3,4,5,6,7,8]);

// // Reverse sublist from position left to right (1-indexed)
// function reverseBetween(head, left, right) {
//     if (!head || left === right) return head; // No change needed

//     // Step 1: Dummy node to simplify edge cases
//     let dummy = new Listnode(0);
//     dummy.next = head;

//     // Step 2: Move prev to the node just before 'left'
//     let prev = dummy;
//     for (let i = 1; i < left; i++) {
//         prev = prev.next;
//     }

//     // Step 3: Reverse sublist using head-insertion technique
//     let curr = prev.next; // First node in the sublist
//     for (let i = 0; i < right - left; i++) {

//         let temp = curr.next;     // Node to be moved forward
//         console.log(temp)
//           console.log(temp.next)
//         curr.next = temp.next;    // Remove 'temp' from its position
//           console.log(curr.next)
//         temp.next = prev.next;    // Insert 'temp' after 'prev'
//            console.log(temp,temp.next)
//         prev.next = temp;         // Update 'prev.next' to point to 'temp'
//          console.log(temp,prev.next)
//     }

//     // Step 4: Return new head
//     return dummy.next;
// }



// // Helper function: print linked list
// function printList(head) {
//     let arr = [];
//     while (head) {
//         arr.push(head.val);
//         head = head.next;
//     }
//     console.log(arr.join(" -> "));
// }

// let newHead = reverseBetween(head, 2, 6);
// printList(newHead); // Output: 1 -> 4 -> 3 -> 2 -> 5
// Medium-Level Problems (85–92)



// 85. Partition List (LeetCode #86)
// Problem: Given the head of a linked list and a value x, rearrange the list so that all nodes with values less
//  than x come before nodes with values greater than or equal to x. Preserve the original relative order within
//  each partition.
// Optimal Approach: Use two dummy-headed lists—one for nodes < x, one for nodes ≥ x—and stitch them together.
// Time Complexity: O(n) — one pass through the list
// Space Complexity: O(1) (aside from output) 
//input [1, 4, 3, 2, 5, 2] output: [1, 2, 2, 4, 3, 5]
// यह सवाल Partition List (LeetCode #86) का है। Target: लिंक्ड लिस्ट को ऐसे rearrange करना कि
// पहले सभी nodes जिनका val < x हो,
// उसके बाद सभी nodes जिनका val >= x हो,
// और दोनों पार्ट में original relative order (stability) बनी रहे। हमें stable partition चाहिए (यानी हर पार्ट के अंदर order वैसा ही रहे जैसा input में था)।
// अगर आप एक ही लिस्ट में nodes को आगे-पीछे करेंगे, तो order टूट सकता है या code जटिल हो जाएगा।
// इसलिए हम दो अलग लिस्ट बनाते हैं:
// less-list: < x वाले nodes
// more-list: >= x वाले nodes
//अंत में less-list के tail को more-list के head से जोड़ देते हैं।



// function Listnode(val, next) {
//     this.val = (val === undefined ? 0 : val);
//     this.next = (next === undefined ? null : next);
// }

// function arrToList(arr) {
//     let dummy = new Listnode(0);
//     let cur = dummy;
//     for (let val of arr) {
//         cur.next = new Listnode(val);
//         cur = cur.next;
//     }
//     return dummy.next;
// }

// let head = arrToList([1, 4, 3, 2, 5, 2]);
//  x = 3
//  function partition(head, x) {
//    let lessHead = new Listnode(0);
// let moreHead = new Listnode(0);
// let lessTail =lessHead
// let  moreTail = moreHead
// let curr=head

// while(curr !==null){
//     if(curr.val<x){
      
//         lessTail.next=curr
//          lessTail = lessTail.next;
       
       
        
//     }else{
//         moreTail.next=curr
//          moreTail = moreTail.next;
        
//     }
//     curr=curr.next
// }

//  // Avoid cycle
//  moreTail.next = null;
//     // Merge
//  lessTail.next = moreHead.next;
//      return lessHead.next;
//  }
// function printList(head) {
//     let arr = [];
//     while (head) {
//         arr.push(head.val);
//         head = head.next;
//     }
//     console.log(arr.join(" -> "));
// }
// let res=partition(head,x)
// printList(res)


// 86. Copy List with Random Pointer (LeetCode #138)
// Problem: A linked list where each node has an extra random pointer (which can point to any node or null).
//  Make a deep copy of the list—no pointers in the new list should reference nodes in the original list.
// Optimal Approach: Interleave cloned nodes within the original list, link random pointers via adjacency,
//  then separate the two lists.
// Time Complexity: O(n)
// Space Complexity: O(1) extra (in-place cloning) 
// AlgoMonster
// Medium
// GeeksforGeeks

// 87. Linked List Cycle II (LeetCode #142)
// Problem: Given the head of a linked list, detect if a cycle exists; if so, return the node where the cycle
//  begins, else return null.
// Optimal Approach: Use Floyd’s Tortoise and Hare: find intersection, then reset one pointer to head; advance 
// both one step at a time to find the cycle start.
// Time Complexity: O(n)
// Space Complexity: O(1) 

// Floyd's Tortoise and Hare
// ये एक two-pointer technique है:
// Slow Pointer (Tortoise) → हर बार 1 step चलता है।
// Fast Pointer (Hare) → हर बार 2 steps चलता है।

// Step 1: Detect Cycle
// Slow और Fast को head पर set करो।
// दोनों को चलते रहो (slow +1 step, fast +2 steps)।
// अगर fast कभी null या fast.next null हो गया → cycle नहीं है।
// अगर slow और fast कभी मिल गए → cycle है (यह meeting point cycle के अंदर है)।

// Step 2: Find Cycle Start
// जब slow और fast मिल जाएं:
// Fast या slow में से किसी एक को head पर reset कर दो।
// अब दोनों को एक-एक step चलते रहो।
// जब दोनों फिर से मिलेंगे → वही node cycle का starting point है।


// function Listnode(val, next) {
//     this.val = (val === undefined ? 0 : val);
//     this.next = (next === undefined ? null : next);
// }

// function arrToList(arr) {
//     let dummy = new Listnode(0);
//     let cur = dummy;
//     for (let val of arr) {
//         cur.next = new Listnode(val);
//         cur = cur.next;
//     }
//     return dummy.next;
// }

// function createCycle(head ,pos){
//            if (pos < 0) return head; // if pos = -1 → no cycle
//            let cycleNode =null; // will store the node where cycle starts
//            let curr=head;
//            let index=0;
          
//         // Traverse until the last node
//          while (curr.next) {

//             if(index === pos){
//                cycleNode=  curr; // remember the cycle start node\
//             }
//             curr= curr.next
//            index++
//          } // At this point, curr is the last node
//            curr.next = cycleNode; // point last node's next to cycle start node
//            return head
// }
// let head = arrToList([1, 1, 2, 3, 3]);
// head = createCycle(head, 1)


// function findCycle(head){
//     let slow=head
//     let fast=head
//     let isCycle=false

//     while(fast !== null && fast.next !== null){
//         slow=slow.next
//         fast=fast.next.next

//         if( slow == fast){   
//           isCycle=true 
//           break;  
//         }
//     }
//         if(!isCycle){
//             return null
//         }
//         slow=head
//      while(slow!== fast){
//                slow= slow.next
//                fast=fast.next
//     }
//   return slow  
    
// }
// let res=findCycle(head)
// console.log(res);

// 88. Reorder List (LeetCode #143)
// Problem: Reorder the list: given L0 → L1 → … → Ln, restructure it to L0 → Ln → L1 → Ln-1 → ….
// Optimal Approach: Use slow/fast pointers to find the midpoint, reverse the second half, then merge the two
//  halves alternately.
// Time Complexity: O(n) // Space Complexity: O(1) 

// Indexes:  1 2 3 4 5      here 3 is middle trough low/fast pointers to find the midpoint so from middle we devide 2 half
//First half:  1, 2 ,3
//Second half:  4, 5    
// अगर हम second half को reverse कर दें, तो indexes इस तरह हो जाएंगे:
// Original Second Half:  4, 5   Reverse Second Half: 5, 4, 
// Merge Process का Mathematical Pattern

// हम merge इस तरह करते हैं:
// First half से एक element लो → फिर second half से एक element लो → repeat
// Step-by-step:

// Start with L0 (index 0)
// Take L5 (index n) → जो reverse second half का first है
// Take L1 (index 1)
// Take L4 (index n-1)
// Take L2 (index 2)
// Take L3 (index n-2)
// ये automatically ये sequence बनाता है: 0, n, 1, n-1, 2, n-2, ... jesa q mai amnga hai L0 → Ln → L1 → Ln-1 → L2 → Ln-2 → …



// function Listnode(val, next) {
//     this.val = (val === undefined ? 0 : val);
//     this.next = (next === undefined ? null : next);
// }

// function arrToList(arr) {
//     let dummy = new Listnode(0);
//     let cur = dummy;
//     for (let val of arr) {
//         cur.next = new Listnode(val);
//         cur = cur.next;
//     }
//     return dummy.next;
// }

// let head = arrToList([1,2,3,4, 5]);

// function reorderList(head){
//     let slow=head
//     let fast=head

//     while(fast !== null && fast.next !== null){

//         slow=slow.next
//         fast=fast.next.next
//     }
     
//     console.log(slow)

//       // Step 2: Reverse second half
//     let prev = null;
//     let curr = slow.next;
//     slow.next = null;
//     while (curr) {
//         let next = curr.next;
//         curr.next = prev;
//         prev = curr;
//         curr = next;
//     }
    
// //      1️⃣ Before slow.next = null
// // We have:
// // head → 1 → 2 → 3 → 4 → 5
// //                  ↑
// //                slow
// // If slow is at 3, then:
// // slow.next is node 4 (this is the start of the second half).
// // curr = slow.next means curr points to 4.
// // 2️⃣ After curr = slow.next
// // Still before we cut:
// // slow = 3
// // curr = 4
// // curr is now pointing to the first node of the second half.
// // We’ve saved that reference in curr — so even if we cut the list, curr will still point to the second half.
// // 3️⃣ After slow.next = null
// // We cut the link from 3 to 4:
// // 1 → 2 → 3 → null
// // 4 → 5
// // Now:First half ends at 3
// // curr is still pointing to 4 because we assigned it earlier
// // Cutting does not change what curr points to
// // 4️⃣ Reverse loop
// // We reverse starting from curr = 4:
// // prev = null
// // curr = 4
// // First iteration: 4 → null (prev = 4, curr = 5)
// // Second iteration: 5 → 4 (prev = 5, curr = null)
// // At the end:  prev → 5 → 4 → null
// // Now prev is the head of the reversed second half.
//     // Step 3: Merge halves
//     let first = head;
//     let second = prev;
//     while (second) {
//         let temp1 = first.next;
//         let temp2 = second.next;

//         first.next = second;
//         second.next = temp1;

//         first = temp1;
//         second = temp2;
//     }
//    return head
// }

// let res= reorderList(head)
// console.log(res)

// function printList(head) {
//     let arr = [];
//     while (head) {
//         arr.push(head.val);
//         head = head.next;
//     }
//     console.log(arr.join(" -> "));
// }


// printList(res)



// 89. Sort List (LeetCode #148)
// Problem: Sort a singly linked list in ascending order and return the sorted list.
// Optimal Approach: Merge sort tailored for linked lists—divide via midpoint, recursively sort, then merge.
// Time Complexity: O(n log n)
// Space Complexity: O(log n) due to recursion stack (or O(1) with iterative approach) 


// function sortList(head) {
//     if (!head || !head.next) return head;

//     // Step 1: Find mid
//     let slow = head, fast = head, prev = null;
//     while (fast && fast.next) {
//         prev = slow;
//         slow = slow.next;
//         fast = fast.next.next;
//     }
//     prev.next = null; // cut list into [head ... prev] and [slow ... end]

//  in merge sort Middle को left में रखना possible है, लेकिन:
// Odd length में halves imbalance हो सकते हैं
// Edge cases बढ़ जाते हैं
// Pointer handling complex हो जाता है
// इसलिए standard practice ये है कि middle हमेशा right half में रखा जाता है —
// chahe list even हो या odd — ताकि code simple और recursion predictable रहे।

//     let left = sortList(head);
//     let right = sortList(slow);

//     // Step 3: Merge sorted halves
//     return merge(left, right);
// }

// function merge(l1, l2) {
//     let dummy = new Listnode(0), tail = dummy;
//     while (l1 && l2) {
//         if (l1.val < l2.val) {
//             tail.next = l1;
//             l1 = l1.next;
//         } else {
//             tail.next = l2;
//             l2 = l2.next;
//         }
//         tail = tail.next;
//     }
//     tail.next = l1 || l2;    //this is when one of from l1 and l2 is null and other hjave node then this line add remaining node in tail
//     return dummy.next;
// }



// 90. Insertion Sort List (LeetCode #147)
// Problem: Sort a linked list using insertion sort and return the sorted list.
// Optimal Approach: Build a sorted sublist by inserting each node from the original list into its correct position.
// Time Complexity: O(n²) in the worst case
// Space Complexity: O(1) 


// 91. Add Two Numbers II (LeetCode #445)
// Problem: Like "Add Two Numbers," but input lists represent numbers in forward order (most significant digit
//  first). You must add them and return the sum as a linked list in forward order.
// Optimal Approach (Summary): Reverse both lists, apply the classic addition (with carry), then reverse the 
// result; or use stacks to process digits from the end.
// Time Complexity: O(n + m)
// Space Complexity: O(max(n, m)) due to auxiliary data structures (like stacks).
// Most Significant Digit (MSD)
// Definition: किसी भी संख्या में, सबसे बाएँ वाला digit जो सबसे ज़्यादा value रखता है, उसे Most Significant Digit कहते हैं।
// Number: 7243
// Digits: 7   2   4   3
//          ^           ^
//         MSD        LSD (Least Significant Digit)
// Reverse order में हम LSD पहले और MSD बाद में रखते हैं।
// input   L1: 7 → 2 → 4 → 3   // represents 7243    L2: 5 → 6 → 4       // represents 564
//7243 + 564 = 7807   Output: 7 → 8 → 0 → 7


//92. (Mistakenly labeled "Add Two Numbers II" as duplicate)
// Given your original list item “92. Add Two Numbers II”, it's already covered as #91 above.





// Hard-Level Problems (93–95)
// 93. Merge k Sorted Lists (LeetCode #23)
// Problem: Given an array of k sorted linked lists, merge them into one sorted list and return its head.
// Optimal Approach: Use a min-heap of size k to always select the smallest current node across lists; alternatively, apply divide-and-conquer merging via pairwise merges.
// Time Complexity: O(N log k), where N is the total number of nodes.
// Space Complexity: O(k) for the priority queue 

// 94. Reverse Nodes in k-Group (LeetCode #25)   //shradha mam
// Problem: Given a linked list, reverse the nodes of the list k at a time and return its modified list.
//  Nodes not in multiples of k remain as is.
// Optimal Approach: Iterate the list in chunks of size k; reverse each chunk in-place using pointer manipulation, then link the segments.
// Time Complexity: O(n)
// Space Complexity: O(1)

// 95. LRU Cache (LeetCode #146)
// Problem: Design and implement an LRU (Least Recently Used) cache with get(key) and put(key, value) operations, both in O(1) time.
// Optimal Approach: Use a doubly-linked list to track usage order plus a hashmap from keys to nodes to allow O(1) access, insertion, and removal.
// Time Complexity: O(1) for both operations
// Space Complexity: O(capacity)