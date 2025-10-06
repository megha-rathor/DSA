// let a=10;
// let b=20;
// [a,b]=[b,a]
// console.log(a,b)


// let arr=[2,3,4,5,6,7]
// let n=arr.length-1
// let i=0


// function fifo(arr ,i){
//     if(i>n){
//         return;
//     }
//     console.log(arr[i])
//     fifo(arr ,i+1)
// }

// fifo(arr ,i)



// let arr=[]

// for(let i=0 ; i<100 ; i++){
//   let num=Math.floor(Math.random()*100)+1
//   arr.push(num)
// }

// arr.sort((a,b)=>b-a)
// console.log(arr)
// let totalSum=0
// let newArr=[]
// for(let i=0; i<30; i++){
//    totalSum+=arr[i]
//    newArr.push(arr[i])
// }
// console.log(totalSum)
// let sum=Math.floor(totalSum/3)
// console.log(sum)

// function divideItems(newArr,sum, totalSum){
//       let ans=[]
//       let used=Array(newArr.length).fill(false)
       
//   function backtrack(start ,currSum ,path,groupIndex){
//     if (ans.length === 3) return;
//      if(currSum == sum && path.length === 10){
//       ans.push([...path])
//          if (ans.length === 3) return true;

//       // continue building next group from start
//       return backtrack(0, 0, [], ans.length);
//      }
//     if (currSum > sum &&  path.length > 10) return;
//    for(let i=start; i<newArr.length; i++){
//        if (used[i]) continue; 

//       used[i] = true;
//        path.push(newArr[i])
//         if (backtrack(i + 1, currSum + newArr[i], path, groupIndex)) return true;
//        path.pop()
//        used[i]=false
//    }
//    return false

//   }
//    backtrack(0,0,[],0)
//    return ans
// }
// let res=divideItems(newArr,sum, totalSum ,)
// console.log(res)

// let bil=50
// let coins=[1,2,5,10]
// let sum=0

// function paybill(bil ,coins){
//     let ans=[]
   
//     function backtracking(start,sum,path,count){
//       let quantity=Array(path.length).fill(true)
//      if(sum===bil){
//         ans.push([...path])
//         return 
//      }
//      if(sum>bil)return
//      for(let i=start; i<coins.length; i++){
//         if(quantity[arr[i]]) count++
//         path.push(coins[i])
//         backtracking(i+1 ,sum+coins[i],path)
//         path.pop(coins[i])
//      }
//     }
//     backtracking(0,0,[],0)
   
//     return ans
// }
// let res= paybill(bil ,coins)
// console.log(res)