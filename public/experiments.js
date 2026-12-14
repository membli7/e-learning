export const designs={"7I": "1jbicj1qkLFEV_ZXwO8Kmlw7KzGhZD2ri", "8I": "1RpqZRmeMywbc1Tya0_x-tNJBs75Gy0-v", "9I": "18QAC1qZzTWQv4vso-y1c5qaY9YxeSaUp", "10B": "146apd-v5RRjkag1oqn214pPStKsSIanK", "10C": "1R293rOfFoxio7GqwY-mVAolmLDnnHnQ2", "10G": "18-lTCJ258Gno5vyBKnwXV7gd00CxPZtW", "10P": "1vBYR4lx-zLtdjAe3n9FCJv7D0wiLhAGc", "11B": "1JqMHCxYA2nCucmO7YEDKawQ7xr_ub1Cc", "11C": "1Xp7ws5c4_FEE84KdHw9YFEuaz1S_8xaz", "11G": "1vWVsPhCo-L0RIDc8IQek9f8TNXqc8XgU", "11P": "1RVLrkaBcX1ZgbSjJ3d21CaCW1A84ZDSQ", "12B": "1YNHD3E0kZ55o_B2HBtcWQPKttHBA6-W1", "12C": "1GcLr251w5DqDlHQXTtdFy3HPdS6jWf1q", "12G": "1sZigVO4-SD6cxio9wXcbAkPuL5u14GG0", "12P": "19s1ooB6CzN5RB9hAz85T0HemYdCx3sf9"}
export const university={
 A:"https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-fall-2011/",
 N:"https://ocw.mit.edu/courses/18-335j-introduction-to-numerical-methods-spring-2019/",
 S:"https://ocw.mit.edu/courses/6-0002-introduction-to-computational-thinking-and-data-science-fall-2016/"
}
export const experiments=[]
function computation(id,ref,title,x,y,method,min,max,initial,run){
 experiments.push({id,refs:[ref],subject:"Computation",title,x,y,method,min,max,initial,run,model:method})
}
const size='Array length'
computation('binary','A','Binary search',size,'Comparisons','Search the sorted integers 0 through n − 1 for n. Halve the remaining interval after each comparison. Double n repeatedly and compare the cost with linear search.',1,1000000,64,n=>{
 let lo=0,hi=n-1,count=0
 while(lo<=hi){const mid=Math.floor((lo+hi)/2);count++;if(mid<n)lo=mid+1;else hi=mid-1}
 return count
})
computation('linear','A','Linear search',size,'Comparisons','Scan the sorted integers 0 through n − 1 for n. Try lengths 16, 32, 64 and 128. What fraction of the array must be searched?',1,1000000,64,n=>{
 let count=0
 for(let i=0;i<n;i++){count++;if(i===n)break}
 return count
})
computation('insertion','A','Insertion sort',size,'Key comparisons','Insert each key into the sorted prefix of a descending array. Double its length. Test whether the cost grows like n² by comparing count divided by n².',2,4000,100,n=>{
 const a=Array.from({length:n},(_,i)=>n-i)
 let c=0
 for(let i=1;i<n;i++){let j=i,v=a[i];while(j>0){c++;if(a[j-1]<=v)break;a[j]=a[j-1];j--}a[j]=v}
 return c
})
computation('merge','A','Merge sort',size,'Key comparisons','Recursively split a descending list and merge sorted halves. Use powers of two. Compare against insertion sort on the same input.',2,32768,128,n=>{
 let count=0
 function sort(a){
 if(a.length<2)return a
 const m=a.length>>1,l=sort(a.slice(0,m)),r=sort(a.slice(m)),out=[]
 let i=0,j=0
 while(i<l.length&&j<r.length){count++;out.push(l[i]<r[j]?l[i++]:r[j++])}
 return out.concat(l.slice(i),r.slice(j))
 }
 sort(Array.from({length:n},(_,i)=>n-i));return count
})
computation('pi','S','Monte Carlo estimate of π','Random points','Estimated π','Sample uniform points in a unit square. Multiply the fraction inside a quarter circle of radius one by four. Repeat each size five times and compare the spread.',10,1000000,1000,n=>{
 let hits=0;for(let i=0;i<n;i++)if(Math.random()**2+Math.random()**2<=1)hits++
 return 4*hits/n
})
computation('walk','S','Random walk','Steps per walk','RMS displacement','Start 200 walkers at zero. Each step moves left or right with equal probability. Compare root mean square distance with √n across repeats.',1,10000,100,n=>{
 let s=0;for(let i=0;i<200;i++){let d=0;for(let j=0;j<n;j++)d+=Math.random()<.5?-1:1;s+=d*d}return Math.sqrt(s/200)
})
computation('trap','N','Numerical integration','Subintervals','Absolute error','Approximate the integral of x² from 0 to 1 by trapezoids of equal width. Compare with 1/3. Does doubling n reduce the error by a factor of four?',1,100000,10,n=>{
 let s=.5;for(let i=1;i<n;i++)s+=(i/n)**2;return Math.abs(s/n-1/3)
})
computation('euler','N','Euler integration','Time steps','Absolute error','For y′ = y, y(0) = 1, step to t = 1 with y ← y + y/n. Compare against e. How does the error change as the step size falls?',1,100000,20,n=>{
 let y=1;for(let i=0;i<n;i++)y+=y/n;return Math.abs(y-Math.E)
})
computation('newton','N','Newton iteration','Iterations','Absolute error','Start at x = 10 and solve x² = 2 by replacing x with (x + 2/x)/2. Compare with √2. Locate the floating-point precision limit.',1,16,3,n=>{
 let x=10;for(let i=0;i<n;i++)x=(x+2/x)/2;return Math.abs(x-Math.SQRT2)
})
computation('roundoff','N','Floating-point cancellation','Exponent k','Absolute error','Approximate the slope of sin(x) at x = 1 by forward differences with h = 10⁻ᵏ. Compare with cos(1). Explain why the smallest h may give a poor answer.',1,18,4,k=>{
 const h=10**-k;return Math.abs((Math.sin(1+h)-Math.sin(1))/h-Math.cos(1))
})
computation('jacobi','N','Jacobi linear solver','Iterations','Maximum residual','Solve 4x + y = 9 and x + 3y = 8 from (0, 0). Update both unknowns from the previous pair. Track the largest absolute equation mismatch.',1,32,2,n=>{
 let x=0,y=0;for(let i=0;i<n;i++) [x,y]=[(9-y)/4,(8-x)/3];return Math.max(Math.abs(4*x+y-9),Math.abs(x+3*y-8))
})
computation('bisection','N','Bisection search','Iterations','Absolute error','Bracket √2 between 1 and 2. Keep the half containing the root. Compare the midpoint with √2 after each iteration and contrast with Newton iteration.',1,52,6,n=>{
 let a=1,b=2;for(let i=0;i<n;i++){let m=(a+b)/2;if(m*m>2)b=m;else a=m}return Math.abs((a+b)/2-Math.SQRT2)
})

