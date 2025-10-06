
//total 35



// Trees & Binary Trees — Full Explanations (35 Questions)
// Easy (12)
// 96. Maximum Depth of Binary Tree
// Question:
// Given the root of a binary tree, return its maximum depth.
// (Max depth = number of nodes along the longest path from root to a leaf.)
// ex=>Input: root = [3,9,20,null,null,15,7]
// Output: 3
// Approach:
// DFS recursion: maxDepth = 1 + max(left, right).
// BFS: level-order traversal.
// TC: O(n) (visit every node)
// SC: O(h) (h = height, recursion stack or queue)

//Step 1: Define TreeNode class
// Tree Node definition (same as LeetCode)
// class TreeNode {
//     constructor(val, left = null, right = null) {
//         this.val = val;
//         this.left = left;
//         this.right = right;
//     }
// }
// // Step 2: Convert array → binary tree
// // We will build tree level by level (BFS) using a queue:

// let arr= [3,9,20,null,null,15,7]
// function buildTree(arr) {
//     if (!arr.length || arr[0] === null) return null;

//     let root = new TreeNode(arr[0]);
//     let queue = [root];
//     let i = 1;

//     while (i < arr.length) {
//         let current = queue.shift();

//         // Left child
//         if (arr[i] !== null) {
//             current.left = new TreeNode(arr[i]);
//             queue.push(current.left);
//         }
//         i++;

//         // Right child
//         if (i < arr.length && arr[i] !== null) {
//             current.right = new TreeNode(arr[i]);
//             queue.push(current.right);
//         }
//         i++;
//     }

//     return root;
// }
// let root = buildTree(arr)
// console.log(root)

// //logic
// function findHeigth(root){
    
    
//         if(root == null) return 0;
      
//         let leftht=findHeigth(root.left)
        
//         let rightht=findHeigth(root.right)
//         return Math.max(leftht ,rightht) +1
    
// }

// let res=findHeigth(root)
// console.log(res)

 


// 97. Same Tree

// Question:
// Check if two binary trees are identical (structure + values).
// Identical means:
// The structure (shape) of the trees must be the same.
// The node values must also be the same.
// Approach:
// Recursively check: If both null → true If one null → false Compare values & left/right subtrees.
// TC: O(n)
// SC: O(h)


//  class TreeNode {
//     constructor(val, left = null, right = null) {
//         this.val = val;
//         this.left = left;
//         this.right = right;
//     }
// }

// let arr1= [1,2,3]
// let arr2= [1,2,3]
// function buildTree(arr) {
//     if (!arr.length || arr[0] === null) return null;

//     let root = new TreeNode(arr[0]);
//     let queue = [root];
//     let i = 1;

//     while (i < arr.length) {
//         let current = queue.shift();

//         // Left child
//         if (arr[i] !== null) {
//             current.left = new TreeNode(arr[i]);
//             queue.push(current.left);
//         }
//         i++;

//         // Right child
//         if (i < arr.length && arr[i] !== null) {
//             current.right = new TreeNode(arr[i]);
//             queue.push(current.right);
//         }
//         i++;
//     }

//     return root;
// }
// let root1 = buildTree(arr1)
// let root2 = buildTree(arr2)
// console.log(root1 , root2  )

// function compareTrre(root1 ,root2){
    
//     if(root1 === null && root2 === null) return false
//   if(root1.val == root2.val)  return true
 
//     return isSameTree(root1.left, root2.left) && isSameTree(root1.right, root2.right);
// }
// let res =compareTrre(root1 ,root2)
// console.log(res)

// 98. Invert Binary Tree

// Question:
// Invert a binary tree (mirror it).
//input 
//     4
//    / \
//   2   7
//  / \ / \
// 1  3 6  9
//out
//     4
//    / \
//   7   2
//  / \ / \
// 9  6 3  1

// Approach:
// Recursive DFS: swap left and right child at each node.
// Or BFS iterative with queue.
// TC: O(n)
// SC: O(h)
//  class TreeNode {
//     constructor(val, left = null, right = null) {
//         this.val = val;
//         this.left = left;
//         this.right = right;
//     }
// }
// let arr= [4,2,7,1,3,6,9]
// function buildTree(arr) {
//     if (!arr.length || arr[0] === null) return null;

//     let root = new TreeNode(arr[0]);
//     let queue = [root];
//     let i = 1;

//     while (i < arr.length) {
//         let current = queue.shift();

//         // Left child
//         if (arr[i] !== null) {
//             current.left = new TreeNode(arr[i]);
//             queue.push(current.left);
//         }
//         i++;

//         // Right child
//         if (i < arr.length && arr[i] !== null) {
//             current.right = new TreeNode(arr[i]);
//             queue.push(current.right);
//         }
//         i++;
//     }

//     return root;
// }
// let root = buildTree(arr)
// console.log(root)

// function invertTree(root){
     
//     if(root === null) return null

//     //swap left and rigth 
//     let temp=root.left
//     root.left=root.right
//     root.right=temp
   
//     invertTree(root.left) 
//      invertTree(root.right)

//      return root
// }
// let res=invertTree(root)
// console.log(res)




// 99. Symmetric Tree  LeetCode 101.

// Question:
// Check if tree is symmetric (mirror of itself).
// What the question is asking:
// Imagine folding the tree in the middle (like a mirror).
// The left subtree of the root must be a mirror of the right subtree.
// This means:
// left.left == right.right
// left.right == right.left
//         1
//       /   \
//      2     2
//     / \   / \
//    3  4  4   3   ✅ symmetric
//     1
//   /   \
//  2     2
//   \     \
//    3     3   ❌ not symmetric

// Approach:
// Recursive check: left.left == right.right and left.right == right.left.
// Or BFS with queue pairs.
// TC: O(n)
// SC: O(h)

//  class TreeNode {
//     constructor(val, left = null, right = null) {
//         this.val = val;
//         this.left = left;
//         this.right = right;
//     }
// }
// let arr= [1,2,2,3,4,4,3]
// function buildTree(arr) {
//     if (!arr.length || arr[0] === null) return null;

//     let root = new TreeNode(arr[0]);
//     let queue = [root];
//     let i = 1;

//     while (i < arr.length) {
//         let current = queue.shift();

//         // Left child
//         if (arr[i] !== null) {
//             current.left = new TreeNode(arr[i]);
//             queue.push(current.left);
//         }
//         i++;

//         // Right child
//         if (i < arr.length && arr[i] !== null) {
//             current.right = new TreeNode(arr[i]);
//             queue.push(current.right);
//         }
//         i++;
//     }

//     return root;
// }
// let root = buildTree(arr)
// console.log(root)


// function isSymmetric(root){
//      if (!root) return true;

//     function isMirror(t1, t2) {
//         if (!t1 && !t2) return true;  // both null
//         if (!t1 || !t2) return false; // one null
//         if (t1.val !== t2.val) return false;

//         // check mirror: left vs right AND right vs left
//         return isMirror(t1.left, t2.right) && isMirror(t1.right, t2.left);
//     }

//     return isMirror(root.left, root.right);
// }

// let res = isSymmetric(root)

// console.log(res)









// 100. Path Sum

// Question:
// Given a target sum, check if there is a root-to-leaf path equal to sum.

// Approach:
// DFS recursion: subtract value, check leaves.
//         5
//        / \
//       4   8
//      /   / \
//     11  13  4
//    /  \      \
//   7    2      1
// target s=22
// TC: O(n)
// SC: O(h)

//  class TreeNode {
//     constructor(val, left = null, right = null) {
//         this.val = val;
//         this.left = left;
//         this.right = right;
//     }
// }

// function buildTree(arr) {
//     if (!arr.length || arr[0] === null) return null;

//     let root = new TreeNode(arr[0]);
//     let queue = [root];
//     let i = 1;

//     while (i < arr.length) {
//         let current = queue.shift();

//         // Left child
//         if (arr[i] !== null) {
//             current.left = new TreeNode(arr[i]);
//             queue.push(current.left);
//         }
//         i++;

//         // Right child
//         if (i < arr.length && arr[i] !== null) {
//             current.right = new TreeNode(arr[i]);
//             queue.push(current.right);
//         }
//         i++;
//     }

//     return root;
// }
// let arr= [5,4,8,11,13,4,7,2,1]
// let root = buildTree(arr)
// console.log(root)



// let target=21
// function  targetSum(root ,target){
    

//     if(!root) return  false

//     if(!root.left  && !root.right){
//         if(target === root.val  ) return true
//     }

//     let newtarget= target - root.val
//     return targetSum(root.left,newtarget) || targetSum(root.rigth ,newtarget)

// }
// let res=targetSum(root ,target)
// console.log(res)
// 101. Minimum Depth of Binary Tree

// Question:
// Find the shortest root-to-leaf path length.

// Approach:
// BFS: first leaf reached → min depth.
// DFS: careful with null children.

// TC: O(n)
// SC: O(h)
//  class TreeNode {
//     constructor(val, left = null, right = null) {
//         this.val = val;
//         this.left = left;
//         this.right = right;
//     }
// }

// function buildTree(arr) {
//     if (!arr.length || arr[0] === null) return null;

//     let root = new TreeNode(arr[0]);
//     let queue = [root];
//     let i = 1;

//     while (i < arr.length) {
//         let current = queue.shift();

//         // Left child
//         if (arr[i] !== null) {
//             current.left = new TreeNode(arr[i]);
//             queue.push(current.left);
//         }
//         i++;

//         // Right child
//         if (i < arr.length && arr[i] !== null) {
//             current.right = new TreeNode(arr[i]);
//             queue.push(current.right);
//         }
//         i++;
//     }

//     return root;
// }
// let arr= [3,9,20,null,null,15,7]
// let root = buildTree(arr)
// console.log(root)

// function findMinDepth(root){
    
//       if(root == null) return 0

//     let leftHT= findMinDepth(root.left)
//     let rightHt= findMinDepth(root.right)

//     return Math.min(leftHT ,rightHt) +1
// }
// let res=findMinDepth(root)

// console.log(res)

// 102. Balanced Binary Tree

// Question:
// Check if tree is height-balanced (height difference ≤ 1 at each node).
// We are given a binary tree (each node has at most 2 children).
// We need to check whether the tree is height-balanced.
// 👉 A binary tree is height-balanced if for every node:
// The height (depth) of its left subtree and right subtree differ by at most 1.
// So the balance condition must hold at every node, not just at the root.
// // Approach:
// DFS recursion returning height, if imbalance found return -1.

// TC: O(n)
// SC: O(h)
//         1     balanced tree
//        / \
//       2   3
//      / \
//     4   5
// Node 4 → left=0, right=0 → balanced
// Node 5 → left=0, right=0 → balanced
// Node 2 → left=1, right=1 → balanced
// Node 3 → left=0, right=0 → balanced
// Node 1 → left=2, right=1 → diff=1 → balanced ✅


//  class TreeNode {
//     constructor(val, left = null, right = null) {
//         this.val = val;
//         this.left = left;
//         this.right = right;
//     }
// }

// function buildTree(arr) {
//     if (!arr.length || arr[0] === null) return null;

//     let root = new TreeNode(arr[0]);
//     let queue = [root];
//     let i = 1;

//     while (i < arr.length) {
//         let current = queue.shift();

//         // Left child
//         if (arr[i] !== null) {
//             current.left = new TreeNode(arr[i]);
//             queue.push(current.left);
//         }
//         i++;

//         // Right child
//         if (i < arr.length && arr[i] !== null) {
//             current.right = new TreeNode(arr[i]);
//             queue.push(current.right);
//         }
//         i++;
//     }

//     return root;
// }
// let arr= [1,2,3,4,5]
// let root = buildTree(arr)
// console.log(root)
// function isBalancetree(root) {
//   // helper function to return height OR -1 if unbalanced
//   function check(node) {
//     if (node == null) return 0; // base: empty tree height = 0

//     let leftht = check(node.left);
//     if (leftht === -1) return -1; // left subtree unbalanced

//     let rightht = check(node.right);
//     if (rightht === -1) return -1; // right subtree unbalanced

//     if (Math.abs(leftht - rightht) > 1) return -1; // current node unbalanced

//     return 1 + Math.max(leftht, rightht); // return height if balanced
//   }

//   return check(root) !== -1; // final: true if balanced, false otherwise
// }

// let res=isBalancetree(root)


// 103. Convert Sorted Array to BST

// Question:
// Convert sorted array to height-balanced BST.
// Approach:
// Binary search approach: pick mid as root, recurse for left & right.
// TC: O(n)
// SC: O(log n) recursion

// 104. Binary Tree Paths

// Question:
// Return all root-to-leaf paths as strings.

// Approach:
// DFS recursion appending path → leaf.

// TC: O(n)
// SC: O(h)

// 105. Sum of Left Leaves

// Question:
// Return sum of all left leaves.

// Approach:
// DFS: if node.left is leaf → add value.

// TC: O(n)
// SC: O(h)

// 106. Find Mode in Binary Search Tree

// Question:
// Find most frequent element(s) in BST.

// Approach:
// Inorder traversal → sorted values → track frequency.

// TC: O(n)
// SC: O(1) extra (except result)

// 107. Diameter of Binary Tree

// Question:
// Length of longest path between any two nodes.

// Approach:
// DFS: diameter = max(leftHeight + rightHeight).

// TC: O(n)
// SC: O(h)

// Medium (18)
// 108. Binary Tree Inorder Traversal

// Question:
// Return inorder traversal (left → root → right).

// Approach:
// Recursive DFS or iterative with stack.

// TC: O(n)
// SC: O(h)

// 109. Binary Tree Level Order Traversal

// Question:
// Return level-order (BFS) traversal.

// Approach:
// Queue BFS, push children.

// TC: O(n)
// SC: O(n) queue

// 110. Construct Binary Tree from Preorder & Inorder

// Question:
// Given preorder & inorder arrays, build tree.

// Approach:
// Preorder root → split inorder into left & right. Recurse.

// TC: O(n)
// SC: O(h)

// 111. Populating Next Right Pointers in Each Node

// Question:
// Each node has next pointer. Connect nodes at same level.

// Approach:
// BFS level-order or recursive linking.

// TC: O(n)
// SC: O(1) if perfect tree, else O(n)

// 112. Flatten Binary Tree to Linked List

// Question:
// Flatten tree to linked list (in preorder).

// Approach:
// Recursive: flatten left & right, adjust pointers.
// Morris traversal approach.

// TC: O(n)
// SC: O(h)

// 113. Path Sum II

// Question:
// Return all root-to-leaf paths with sum = target.

// Approach:
// DFS with backtracking, track current path.

// TC: O(n)
// SC: O(h)

// 114. Sum Root to Leaf Numbers

// Question:
// Each path forms a number, return sum of all numbers.

// Approach:
// DFS pass current number * 10 + val.

// TC: O(n)
// SC: O(h)

// 115. Binary Tree Right Side View

// Question:
// Return nodes visible from right side.

// Approach:
// BFS: last node at each level.
// DFS: track max depth visited.

// TC: O(n)
// SC: O(h)

// 116. Count Complete Tree Nodes

// Question:
// Return number of nodes in a complete tree.

// Approach:
// Check left/right height: if equal → full tree → 2^h - 1.
// Else recurse.

// TC: O(log² n)
// SC: O(log n)

// 117. Lowest Common Ancestor (LCA)

// Question:
// Return LCA of two nodes in binary tree.

// Approach:
// DFS recursion: if p/q found return, else search left/right.

// TC: O(n)
// SC: O(h)

// 118. Binary Tree Zigzag Level Order Traversal

// Question:
// Return level order, alternating direction each level.

// Approach:
// BFS + flag for direction.

// TC: O(n)
// SC: O(n)

// 119. Validate Binary Search Tree

// Question:
// Check if tree is valid BST.

// Approach:
// Inorder traversal should be sorted.
// Or DFS with [min, max] bounds.

// TC: O(n)
// SC: O(h)

// 120. Recover Binary Search Tree

// Question:
// Two nodes swapped in BST, fix them.

// Approach:
// Inorder traversal, detect misplaced nodes, swap back.

// TC: O(n)
// SC: O(h)

// 121. Unique Binary Search Trees

// Question:
// Given n, count unique BSTs.

// Approach:
// Catalan number formula: Cn = (2n)! / (n+1)!n!
// DP approach also works.

// TC: O(n²) DP or O(n) with formula
// SC: O(n)

// 122. Kth Smallest in BST

// Question:
// Return k-th smallest element.

// Approach:
// Inorder traversal → kth element.

// TC: O(h + k)
// SC: O(h)

// 123. House Robber III

// Question:
// Each node has money. Robbing node → cannot rob children.
// Max amount you can rob.

// Approach:
// DFS returns [rob, notRob].

// TC: O(n)
// SC: O(h)

// 124. Binary Tree Maximum Path Sum

// Question:
// Return max path sum (any nodes, not necessarily root-leaf).

// Approach:
// DFS: max gain = node.val + max(leftGain, rightGain).
// Track global max.

// TC: O(n)
// SC: O(h)

// 125. Serialize & Deserialize Binary Tree

// Question:
// Design encode/decode of binary tree.

// Approach:
// BFS or DFS with null markers.

// TC: O(n)
// SC: O(n)