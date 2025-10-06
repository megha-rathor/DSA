//Q1  find terget  from even sorted array with O(logn) runtime complaxity and retrun target index



// function findTarget(arr, target){

//  let sta=0;
//  let end=arr.length-1 

//  while(sta<=end){
//     let mid=Math.floor(sta +(end-sta)/2)
//     if(arr[mid]===target){
//         return mid
//     }else if(arr[mid]<target){
//         sta=mid+1
//     }else{
//         end=mid-1
//     }
    
//  }
//  return -1
// }
// let arr =[2,3,4,5,6,7,8,9]  
// let target= 3;
// let res=findTarget(arr, target)
// console.log(res)



//Q3 find target in  roteted soarted array  with O(logn) runtime complaxity





// let tar=1
// let arr=[4,5,6,0,1,2,3]
// function findTarget(arr, tar){

//     let sta =0;
//     let end=arr.length-1
//     while(sta<=end){
//         let mid =Math.floor(sta + (end - sta) / 2);
//         if(arr[mid]===tar){
//           return mid;
//         } 
//         if(arr[sta]<=arr[mid]){   // meanse left side is sorted because if start is grater then mid meanse is not soart becase it accending roteded sorted arry 
//                                     // ** but in somec ase both side is sorted like this question but we still aplly same logic 
//            if(tar<arr[mid] && tar>=arr[sta]){
//               end=mid-1
//            }else{
//               sta=mid+1
//            }
//         }else{                        // if left is not sorted this part will run
//             if(tar>arr[mid] && tar<=arr[end]){
//                 sta=mid+1
//             }else{
//                 end=mid-1
//             }
//         }
        
//     }
  
//    return -1 
// }

// let res=findTarget(arr, tar)
// console.log(res)

//Q4 find peak index in mountain  array  with O(logn) runtime complaxity


// function findMountainArray(arr){
//     let sta=1
//     let end =arr.length-2

//     while(sta<=end){
//         let mid=Math.floor(sta +(end-sta)/2)
//         if(arr[mid-1]<arr[mid] && arr[mid]>arr[mid+1]){
//             return mid
//         }
//         if(arr[mid-1]<arr[mid]){
//              sta=mid+1
//         }else{
//             end=mid-1
//         }
//     }
//    return -1
// }  
// let arr=[0,3,8,9,5,2]
// let res=findMountainArray(arr)
// console.log(res)





// Q5 find single element in sorted  array  with O(logn) runtime complaxity

// let arr=[1,1,2,2,3,4,4,8,8]

// function findSingalElement(arr){
//    let sta=0;
//    let end=arr.length-1;
//     if(arr.length === 1) return arr[0]  //if one elem in array it return single array
//    while(sta<=end){
//        let mid= Math.floor(sta+ (end -sta)/2)

//        if(mid==0 && arr[mid] !=arr[1]) return arr[mid] //if first index is single ele
//        if(mid==arr.length-1 && arr[mid] !=arr[mid-1]) return arr[mid] //if last index is sinfgle el 

//        if(arr[mid-1] != arr[mid] && arr[mid] !=arr[mid+1]){
//           return arr[mid]
//        }
//        if(mid%2==0){
//            if(arr[mid-1]== arr[mid]){
//                 end=mid -1      
//            }else{
//               sta=mid+1
//            }
//         }else{
//              if(arr[mid-1]== arr[mid]){
//                 sta=mid +1      
//            }else{
//               end=mid-1
//            }

//         }
//    }

// }
// let res=findSingalElement(arr)
// console.log(res)



// Q6 

// let arr=[2,1,3,4]

// function bookAllocation(arr){
//    let m=2
//   let sta=0;
//   let end = arr.reduce((a, b) => a + b, 0);
//   let ans=-1
//   const isValid=(mid,m,arr)=>{
//     let maxAllowedPage=mid
//     let student=1
//     let pages=0
//     for(let i=0; i<arr.length; i++){
//         if(pages+arr[i]<=maxAllowedPage){
//             pages+=arr[i]
//         }else{
//             student++;
//             pages=arr[i]
//         }
//     }
//     if(student>m){
//         return false;
//     }else{
//         return true
//     }
//   }
   
//   while(sta<=end){
//      let mid= Math.floor(sta + (end-sta)/2)
//     if(isValid(mid,m,arr)){ 
//         ans=mid
//         end =mid-1    //we go left because if mid is valid it poosible ther is minmu  page alocation is possible in left but if we go right is max then mid but we want min no of max pages
//     }else{
//         sta =mid+1     
//     }
     
//   }
//   return ans;
// }
// let res= bookAllocation(arr)
// console.log(res)


//Q:7

// let arr=[40,30,10,20]
// function painterPartitionArray(arr){
//     let painter=2;
//     let ans=-1
//     let sta=0;
//     let end= Math.max(...arr); 


//     const isValid=(mid,painter,arr)=>{
//         let totalPainter=1;
//         let time=0
//         for(let i=0; i<arr.length; i++){
//             if(time + arr[i] <=mid){
//                time+=arr[i]
//             }else{
//                 totalPainter++
//                  time=arr[i]
//             }
//         }
//         if(painter<=totalPainter){
//             return false
//         }else{
//             return true
//         }
//     }
//     while(sta<=end){
//         let mid=Math.floor(sta + (end-sta)/2)
//         if(isValid(mid,painter,arr)){
//             ans=mid
//              end=mid-1
//         }else{
//              sta =mid+1
//         }
//      }
//      return ans
// }
// let res =painterPartitionArray(arr)
// console.log(res)



//Q9 sort array with  0s,1s,2s means all 0 place together, all 1 place together, all 2 place together in accending order 
// let arr=[2,0,2,1,1,0]

// let end=arr.length-1;   //high
// let sta=0       //mid 
// let low=0
// while(sta<=end){

//     if(arr[sta]===0){
//          [arr[low],arr[sta]] =[arr[sta],arr[low]]
//          low++                                      //we know o is placed in starting so we place o in low postion and then increse low because htis postion fill and also increase sta because this is sort we go to next
//          sta++
//     }else if(arr[sta]===1){
//         sta++                                           // because one place in mid so palce we increase sta and not chang 1 place it automatic come in center
//     }else{     //(arr[sta]===2)
//         [arr[end] ,arr[sta]]=[arr[sta], arr[end]]
//         end--                                           //because we fill end so we decrese end by 1

//     }
    
// }

// console.log(arr)


//Q10 Merzed 2 sorted array 

// let arr = [1, 2, 3, 0, 0, 0];  // length = 6, m = 3 (valid elements), extra space at end
// let arr1 = [2, 5, 6];          // length = 3, n = 3 (valid elements)

// let m=3
// let n=arr1.length
// let idx=m+n-1
// let i=m-1
// let j=n-1
// while(i>=0 && j>=0){
    
//     if(arr1[j]>arr[i]){
//         arr[idx]=arr1[j]
       
//         j--
//     }else {
//          arr[idx]=arr[i]
//          i--
//     }
//     idx--

   
// }
//  while(j>=0){     //this conditio for when i<0 but j stil>=0
//         arr[idx]=arr1[j]
//         idx--
//         j--
// }
// console.log(arr)

//12 find  count of prime no blw 0 to n.

// let n=50

// function findCountOfPrime(n){
// let count= 0

// const isPrime = new Array(n + 1).fill(true);
 
// //new Array(n + 1) creates an array of size n + 1 .fill(true) sets all values to true
// //we use n+1 because we sytart from 2 so our 0And 1 is not count because they not come in prime if we not write n+1 and write n-1 then our last two no is not  check   qnd its undfined 

// for(i=2; i<n; i++){
//     if(isPrime[i]){
//         count++                       //int htis all is true because we fille ture after that jcondition check and it flase non prime no
//         for(let j=i*2; j<n; j=j+i){
//             isPrime[j]=false
//         }
//     }
   
// } 
// console.log(count)
// }
// findCountOfPrime(n)